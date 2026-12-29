/**
 * Claude's `web_search` server tool on Amazon Bedrock, run by the Gateway.
 *
 * Bedrock does not run Anthropic's server tools. When the caller's member graph has a web search
 * provider, the Gateway offers the model a client tool of the same name, runs each call through
 * that member's WebSearch service, and calls Bedrock again with the results. The caller receives
 * the blocks the Anthropic API returns for the server tool (`server_tool_use`,
 * `web_search_tool_result`, and `usage.server_tool_use.web_search_requests`), so Claude clients
 * need no change.
 *
 * Follow-up requests are built from the client-visible content with `history`, the same function
 * that converts a resent conversation. A resent conversation therefore reaches Bedrock as the
 * same messages the loop sent, and keeps its prompt cache prefix.
 *
 * Each result's `encrypted_content` carries its URL, title, age and text with an HMAC under the
 * installation key, so `history` reads a resent result only when the Gateway wrote it.
 */
export * as ServerSearch from "./server-search.js"

import { Permission } from "@bymorning/core/permission"
import { WebSearch } from "@bymorning/core/websearch"
import type { Tokens } from "@bymorning/schema/usage"
import type { WebSearch as WebSearchSchema } from "@bymorning/schema/websearch"
import { Effect, Option, Redacted, Schema, Stream } from "effect"
import { type Headers, HttpClientError, type HttpClientResponse } from "effect/http"
import { createHmac, timingSafeEqual } from "node:crypto"
import type { Reply } from "../llm-gateway.js"
import { Bedrock } from "./bedrock.js"
import { type DeniedError, StreamError, type UnavailableError, UpstreamError } from "./failure.js"
import { adapters } from "./protocol.js"
import type { Search } from "./search.js"

type Json = Record<string, unknown>

const isRecord = (value: unknown): value is Json => typeof value === "object" && value !== null && !Array.isArray(value)

/** The tool name Claude clients use for web search. */
export const name = "web_search"

/** Bedrock calls in one turn. At the cap the turn ends with `pause_turn`, which clients resend. */
export const callLimit = 5

/** Longest query the Gateway sends a provider; `WebSearch.Input` has no limit of its own. */
export const queryLimit = 400

/** Searches of one reply that run at the same time. */
export const parallelLimit = 3

/** Tool result text when a search finds nothing, as the `websearch` Tool reports it. */
export const noResults = "No search results found. Please try a different query."

/** The `web_search` server tool a caller sent. */
export interface Request {
  /** The server tool version, such as `web_search_20250305`. Every version runs as a basic search. */
  readonly type: string
  readonly maxUses: number | undefined
  readonly allowedDomains: ReadonlyArray<string> | undefined
  readonly blockedDomains: ReadonlyArray<string> | undefined
  /** Whether the caller set `user_location`, which providers do not take. */
  readonly userLocation: boolean
}

/** Error codes the Anthropic API uses in `web_search_tool_result_error`. */
export type ErrorCode =
  "invalid_tool_input" | "unavailable" | "max_uses_exceeded" | "too_many_requests" | "query_too_long"

/** One search, as the model and the caller see it. */
export type Outcome =
  | { readonly type: "results"; readonly results: ReadonlyArray<WebSearchSchema.Result> }
  | { readonly type: "error"; readonly code: ErrorCode }

/** Key that signs and verifies result content. */
export type Key = Redacted.Redacted<Uint8Array>

/** One turn's searches, bound to the caller's member WebSearch and permissions. */
export interface Searcher {
  readonly request: Request
  /** Run the model's tool inputs, at most `parallelLimit` at a time. Never fails: a failure is an `error` Outcome. */
  readonly run: (inputs: ReadonlyArray<unknown>) => Effect.Effect<ReadonlyArray<Outcome>>
  /** Provider searches run so far in this turn. */
  readonly count: () => number
}

const serverTool = (tool: unknown): tool is Json =>
  isRecord(tool) &&
  typeof tool.type === "string" &&
  /^web_search_\d{8}$/.test(tool.type) &&
  (tool.name === undefined || tool.name === name)

const strings = (value: unknown) =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : undefined

/** Read the `web_search` server tool from a Messages body; undefined when there is none. */
export const read = (body: Readonly<Json>): Request | undefined => {
  const tool = Array.isArray(body.tools) ? body.tools.find(serverTool) : undefined
  if (tool === undefined || typeof tool.type !== "string") return undefined
  return {
    type: tool.type,
    maxUses: typeof tool.max_uses === "number" && tool.max_uses > 0 ? Math.floor(tool.max_uses) : undefined,
    allowedDomains: strings(tool.allowed_domains),
    blockedDomains: strings(tool.blocked_domains),
    userLocation: tool.user_location !== undefined,
  }
}

/** The client tool sent to Bedrock in place of the server tool. */
export const tool = (cache?: unknown): Json => ({
  name,
  description:
    "Search the web for current information. Returns result pages with their URL, title and text. " +
    "Use it for anything after your knowledge cutoff or that changes often.",
  input_schema: {
    type: "object",
    properties: { query: { type: "string", description: "The search query" } },
    required: ["query"],
  },
  ...(cache === undefined ? {} : { cache_control: cache }),
})

const signedPrefix = "bymorning.v1."

/** The fields of one result the model reads, carried signed in `encrypted_content`. */
const Signed = Schema.Struct({
  url: Schema.String,
  title: Schema.String,
  age: Schema.optionalKey(Schema.String),
  text: Schema.String,
})
type Signed = typeof Signed.Type
const decodeSigned = Schema.decodeUnknownOption(Schema.fromJsonString(Signed))

const mac = (key: Key, payload: string) => createHmac("sha256", Redacted.value(key)).update(payload).digest()

/** One result as a self-contained value for `encrypted_content`: its fields and their HMAC. */
const sign = (key: Key, value: Signed) => {
  const payload = Buffer.from(JSON.stringify(value), "utf8").toString("base64url")
  return `${signedPrefix}${payload}.${mac(key, payload).toString("base64url")}`
}

/** The result fields of an `encrypted_content` value; undefined unless the Gateway signed it with `key`. */
const verify = (key: Key, value: unknown): Signed | undefined => {
  if (typeof value !== "string" || !value.startsWith(signedPrefix)) return undefined
  const parts = value.slice(signedPrefix.length).split(".")
  if (parts.length !== 2) return undefined
  const [payload, signature] = parts as [string, string]
  const expected = mac(key, payload)
  const actual = Buffer.from(signature, "base64url")
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return undefined
  return Option.getOrUndefined(decodeSigned(Buffer.from(payload, "base64url").toString("utf8")))
}

/** An ISO timestamp for a provider's publication time; undefined when it is not a valid date. */
const age = (published: number | undefined) => {
  if (published === undefined) return undefined
  const date = new Date(published)
  return Number.isFinite(date.getTime()) ? date.toISOString() : undefined
}

/** The `web_search_tool_result` block for one search, its results signed with `key`. */
export const resultBlock = (key: Key, id: string, outcome: Outcome): Json => ({
  type: "web_search_tool_result",
  tool_use_id: id,
  content:
    outcome.type === "error"
      ? { type: "web_search_tool_result_error", error_code: outcome.code }
      : outcome.results.map((result) => {
          const title = result.title ?? result.url
          const published = age(result.time.published)
          return {
            type: "web_search_result",
            url: result.url,
            title,
            encrypted_content: sign(key, {
              url: result.url,
              title,
              ...(published === undefined ? {} : { age: published }),
              text: result.content ?? "",
            }),
            ...(published === undefined ? {} : { page_age: published }),
          }
        }),
})

const errorCodes: ReadonlySet<string> = new Set<ErrorCode>([
  "invalid_tool_input",
  "unavailable",
  "max_uses_exceeded",
  "too_many_requests",
  "query_too_long",
])

/**
 * The text the model reads for one `web_search_tool_result` block, in the `websearch` Tool's format,
 * from the signed fields only. Undefined when a result was not signed with `key`.
 */
const resultText = (key: Key, content: unknown): { readonly text: string; readonly error: boolean } | undefined => {
  if (isRecord(content)) {
    // The code is the caller's to send, so only a known code reaches the model.
    const code =
      typeof content.error_code === "string" && errorCodes.has(content.error_code) ? content.error_code : "unavailable"
    return { text: `Web search failed: ${code}`, error: true }
  }
  if (!Array.isArray(content)) return undefined
  const results: Signed[] = []
  for (const result of content) {
    const signed = isRecord(result) ? verify(key, result.encrypted_content) : undefined
    if (signed === undefined) return undefined
    results.push(signed)
  }
  if (results.length === 0) return { text: noResults, error: false }
  const text = results
    .map((result) => {
      const title = result.title.length > 0 ? result.title : result.url
      const published = result.age === undefined ? "" : `\nPublished: ${result.age}`
      return `## [${title}](${result.url})${published}${result.text ? `\n\n${result.text}` : ""}`
    })
    .join("\n\n")
  return { text, error: false }
}

const cacheOf = (block: Json) => (block.cache_control === undefined ? {} : { cache_control: block.cache_control })

const isServerUse = (block: unknown): block is Json =>
  isRecord(block) && block.type === "server_tool_use" && block.name === name
const isResult = (block: unknown): block is Json => isRecord(block) && block.type === "web_search_tool_result"

/** Whether messages carry web search blocks, which only the `invoke` transport converts. */
export const resent = (messages: ReadonlyArray<unknown>) =>
  messages.some(
    (message) =>
      isRecord(message) &&
      Array.isArray(message.content) &&
      message.content.some((block) => isServerUse(block) || isResult(block)),
  )

/**
 * Convert caller history for Bedrock: each web search `server_tool_use` becomes a `tool_use`, and
 * each `web_search_tool_result` becomes a `tool_result` in the user message that follows, splitting
 * the assistant message there. Results at the end of an assistant message start the next user
 * message. Other messages and blocks are unchanged. Undefined when a result was not signed with
 * `key`, or there are results and no key to verify them.
 */
export const history = (messages: ReadonlyArray<unknown>, key: Key | undefined): ReadonlyArray<unknown> | undefined => {
  const output: unknown[] = []
  let pending: Json[] = []
  const flush = () => {
    if (pending.length > 0) output.push({ role: "user", content: pending })
    pending = []
  }
  for (const message of messages) {
    // Trailing results open the next user message, also one written as a string.
    if (isRecord(message) && message.role === "user" && typeof message.content === "string" && pending.length > 0) {
      output.push({ ...message, content: [...pending, { type: "text", text: message.content }] })
      pending = []
      continue
    }
    if (!isRecord(message) || !Array.isArray(message.content)) {
      flush()
      output.push(message)
      continue
    }
    if (message.role === "user") {
      if (pending.length === 0) output.push(message)
      else {
        output.push({ ...message, content: [...pending, ...message.content] })
        pending = []
      }
      continue
    }
    flush()
    let segment: unknown[] = []
    for (const block of message.content) {
      if (isServerUse(block)) {
        if (pending.length > 0) {
          output.push({ ...message, content: segment })
          flush()
          segment = []
        }
        segment.push({ type: "tool_use", id: block.id, name, input: block.input ?? {}, ...cacheOf(block) })
      } else if (isResult(block)) {
        const result = key === undefined ? undefined : resultText(key, block.content)
        if (result === undefined) return undefined
        pending.push({
          type: "tool_result",
          tool_use_id: block.tool_use_id,
          content: result.text,
          ...(result.error ? { is_error: true } : {}),
          ...cacheOf(block),
        })
      } else {
        if (pending.length > 0) {
          output.push({ ...message, content: segment })
          flush()
          segment = []
        }
        segment.push(block)
      }
    }
    if (segment.length > 0) output.push({ ...message, content: segment })
  }
  flush()
  return output
}

/** One caller body prepared for the loop: the client tool in place of the server tool. */
export interface Prepared {
  readonly body: Json
  readonly dropped: ReadonlyArray<string>
}

/** Replace the server tool with the client tool; history is converted with `history` first. */
export const prepare = (body: Readonly<Json>, request: Request): Prepared => {
  const tools = Array.isArray(body.tools)
    ? body.tools.map((entry) => (serverTool(entry) ? tool(entry.cache_control) : entry))
    : []
  return {
    body: { ...body, tools },
    dropped: request.userLocation ? [`tools.${name}.user_location`] : [],
  }
}

/** Whether `host` is `domain` or one of its subdomains; a domain entry may carry a path, which is ignored. */
const within = (host: string, domain: string) => {
  const bare = domain
    .replace(/^[a-z]+:\/\//i, "")
    .split("/")[0]!
    .toLowerCase()
  return bare.length > 0 && (host === bare || host.endsWith(`.${bare}`))
}

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.toLowerCase()
  } catch {
    return undefined
  }
}

const filter = (request: Request, results: ReadonlyArray<WebSearchSchema.Result>) =>
  results.filter((result) => {
    const host = hostOf(result.url)
    if (host === undefined) return false
    if (request.allowedDomains !== undefined && !request.allowedDomains.some((domain) => within(host, domain)))
      return false
    return !(request.blockedDomains ?? []).some((domain) => within(host, domain))
  })

const failure = (code: ErrorCode): Outcome => ({ type: "error", code })

const statusOf = (error: WebSearch.Error) =>
  Schema.is(WebSearch.RequestError)(error) && HttpClientError.isHttpClientError(error.cause)
    ? error.cause.response?.status
    : undefined

/**
 * A Searcher for this turn, or undefined when the member has web search off or has no provider.
 * Provider selection is the `websearch` Tool's: the member's default provider for each query.
 */
export const searcher = Effect.fn("ServerSearch.searcher")(function* (request: Request, member: Search.Member) {
  const available = yield* member.websearch.default().pipe(Effect.option)
  if (Option.isNone(available) || available.value === undefined) return undefined
  let used = 0
  let searched = 0
  const one = (input: unknown, admitted: boolean): Effect.Effect<Outcome> =>
    Effect.gen(function* () {
      const query = isRecord(input) && typeof input.query === "string" ? input.query.trim() : ""
      if (query.length === 0) return failure("invalid_tool_input")
      if (query.length > queryLimit) return failure("query_too_long")
      if (!admitted) return failure("max_uses_exceeded")
      // A Gateway caller has no prompt to answer, so only `allow` runs the search, as in the Tool Gateway.
      const permissions = (yield* member.config.get).permissions
      if (Permission.evaluate("websearch", query, permissions).effect !== "allow") return failure("unavailable")
      const provider = yield* member.websearch.default().pipe(Effect.option)
      if (Option.isNone(provider) || provider.value === undefined) return failure("unavailable")
      searched += 1
      return yield* member.websearch.query({ query, providerID: provider.value.id }).pipe(
        Effect.map((response): Outcome => ({ type: "results", results: filter(request, response.results) })),
        Effect.catch((error) => Effect.succeed(failure(statusOf(error) === 429 ? "too_many_requests" : "unavailable"))),
      )
    }).pipe(Effect.catchCause(() => Effect.succeed(failure("unavailable"))))
  return {
    request,
    run: (inputs) =>
      Effect.suspend(() => {
        // Admit in the model's order before running, so `max_uses` is deterministic.
        const admitted = inputs.map(() => {
          used += 1
          return request.maxUses === undefined || used <= request.maxUses
        })
        return Effect.forEach(inputs, (input, index) => one(input, admitted[index]!), { concurrency: parallelLimit })
      }),
    count: () => searched,
  } satisfies Searcher
})

/** Sum the token counts of each Bedrock call's usage, as the Anthropic API reports one turn's usage. */
const sum = (usages: ReadonlyArray<Json>, searches: number): Json => {
  const total: Json = {}
  for (const usage of usages)
    for (const [key, value] of Object.entries(usage))
      if (typeof value === "number") total[key] = (typeof total[key] === "number" ? (total[key] as number) : 0) + value
  return { ...total, server_tool_use: { web_search_requests: searches } }
}

/** The client-visible id of a search the model called. */
const serverID = (id: unknown) => `srvtoolu_${String(id).replace(/^toolu_/, "")}`

/** One admitted Bedrock call of the turn. */
export interface Attempt {
  /** The call's own request ID, which its Usage record carries. */
  readonly requestID: string
  /** Record the call's observed tokens and settle their cost. */
  readonly record: (observed: Tokens | undefined) => Effect.Effect<void, UnavailableError | DeniedError>
}

/** How one Bedrock call in the loop is made and accounted. */
export interface LoopInput {
  readonly searcher: Searcher
  readonly stream: boolean
  /** Signs the result blocks the loop returns. */
  readonly key: Key
  /** The prepared InvokeModel body of the first call. */
  readonly body: Json
  /** Reply headers for a reply status. */
  readonly headers: (status: number) => Headers.Headers
  /** Send one InvokeModel request for an admitted call. */
  readonly call: (
    body: Json,
    stream: boolean,
    requestID: string,
  ) => Effect.Effect<HttpClientResponse.HttpClientResponse, UpstreamError>
  /** Admit and account one call: `iteration` 0 is the caller's own invocation, each later one its own. */
  readonly admit: (iteration: number) => Effect.Effect<Attempt, DeniedError | UnavailableError>
}

const encoder = new TextEncoder()
const frame = (event: string, data: unknown) => encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)

/** Run the turn: Bedrock calls and searches until the model stops, a client tool is called, or the cap. */
export const loop = Effect.fn("ServerSearch.loop")(function* (input: LoopInput) {
  const adapter = adapters["anthropic-messages"]
  const messages = Array.isArray(input.body.messages) ? input.body.messages : []
  /** Client-visible content of the turn so far. */
  const visible: Json[] = []
  const usages: Json[] = []
  const body = (iteration: number): Effect.Effect<Json> => {
    if (iteration === 0) return Effect.succeed(input.body)
    // The loop signed every result it holds, so the turn so far always converts.
    const turn = history([{ role: "assistant", content: visible }], input.key)
    if (turn === undefined) return Effect.die(new Error("Gateway web search results failed verification"))
    return Effect.succeed({ ...input.body, messages: [...messages, ...turn] })
  }

  /** The search calls of one reply, converted to `server_tool_use`, and whether it also called a client tool. */
  const searches = (content: ReadonlyArray<Json>) => {
    const calls = content.filter((block) => block.type === "tool_use" && block.name === name)
    const client = content.some((block) => block.type === "tool_use" && block.name !== name)
    return { calls, client }
  }
  const visibleBlock = (block: Json): Json =>
    block.type === "tool_use" && block.name === name
      ? { type: "server_tool_use", id: serverID(block.id), name, input: block.input ?? {} }
      : block

  /** Search, append the results, and decide how the turn continues. */
  const resolve = Effect.fn("ServerSearch.resolve")(function* (
    iteration: number,
    content: ReadonlyArray<Json>,
    stop: unknown,
  ) {
    const { calls, client } = searches(content)
    if (stop !== "tool_use" || calls.length === 0) return { results: [], stop, next: false }
    const outcomes = yield* input.searcher.run(calls.map((call) => call.input))
    const results = calls.map((call, index) => resultBlock(input.key, serverID(call.id), outcomes[index]!))
    visible.push(...results)
    if (client) return { results, stop: "tool_use", next: false }
    if (iteration + 1 >= callLimit) return { results, stop: "pause_turn", next: false }
    return { results, stop, next: true }
  })

  const fail = (status: number, text: string) => Bedrock.error(status, text)

  if (!input.stream) {
    let first: Json | undefined
    for (let iteration = 0; ; iteration++) {
      const { record, requestID } = yield* input.admit(iteration)
      const upstream = yield* input.call(yield* body(iteration), false, requestID)
      const text = yield* upstream.text.pipe(Effect.mapError((cause) => new UpstreamError({ phase: "read", cause })))
      if (upstream.status < 200 || upstream.status >= 300)
        return {
          status: upstream.status,
          headers: input.headers(upstream.status),
          body: Stream.make(encoder.encode(JSON.stringify(fail(upstream.status, text)))),
        } satisfies Reply
      const json = Option.getOrUndefined(Option.liftThrowable((value: string): unknown => JSON.parse(value))(text))
      yield* record(json === undefined ? undefined : adapter.usage(json))
      const message = isRecord(json) ? json : {}
      first ??= message
      const content = Array.isArray(message.content) ? message.content.filter(isRecord) : []
      visible.push(...content.map(visibleBlock))
      if (isRecord(message.usage)) usages.push(message.usage)
      const step = yield* resolve(iteration, content, message.stop_reason)
      if (step.next) continue
      const reply = {
        ...first,
        content: visible,
        stop_reason: step.stop,
        stop_sequence: step.stop === message.stop_reason ? (message.stop_sequence ?? null) : null,
        usage: sum(usages, input.searcher.count()),
      }
      return {
        status: 200,
        headers: input.headers(200),
        body: Stream.make(encoder.encode(JSON.stringify(reply))),
      } satisfies Reply
    }
  }

  /** Admit one call and send it. */
  const open = (index: number) =>
    Effect.gen(function* () {
      const { record, requestID } = yield* input.admit(index)
      const upstream = yield* input.call(yield* body(index), true, requestID)
      return { record, upstream }
    })
  type Opened = Effect.Success<ReturnType<typeof open>>

  /** Relay one streamed Bedrock reply, then search and continue with the next call. */
  const relay = (index: number, offset: number, opened: Opened): Stream.Stream<Uint8Array, StreamError> => {
    const { record, upstream } = opened
    const decoder = Bedrock.decoder()
    const observed = adapter.parser()
    /** Blocks of this reply by their upstream index, accumulated from the deltas. */
    const blocks = new Map<number, Json>()
    const partial = new Map<number, string>()
    let last = -1
    let stop: unknown
    let usage: Json = {}
    let failed = false
    const handle = (event: Bedrock.Event): ReadonlyArray<Uint8Array> => {
      observed.parse(event)
      if (failed) return []
      const data: unknown = JSON.parse(event.data)
      if (!isRecord(data)) return []
      const at = typeof data.index === "number" ? data.index : 0
      switch (data.type) {
        case "message_start": {
          const message = isRecord(data.message) ? data.message : {}
          if (isRecord(message.usage)) usage = { ...message.usage }
          return index === 0 ? [frame(event.event, data)] : []
        }
        case "content_block_start": {
          last = Math.max(last, at)
          const block = isRecord(data.content_block) ? { ...data.content_block } : {}
          blocks.set(at, block)
          return [frame(event.event, { ...data, index: offset + at, content_block: visibleBlock(block) })]
        }
        case "content_block_delta": {
          const block = blocks.get(at)
          const delta = isRecord(data.delta) ? data.delta : {}
          if (block !== undefined) {
            if (delta.type === "text_delta" && typeof delta.text === "string")
              block.text = `${typeof block.text === "string" ? block.text : ""}${delta.text}`
            else if (delta.type === "thinking_delta" && typeof delta.thinking === "string")
              block.thinking = `${typeof block.thinking === "string" ? block.thinking : ""}${delta.thinking}`
            else if (delta.type === "signature_delta" && typeof delta.signature === "string")
              block.signature = delta.signature
            else if (delta.type === "input_json_delta" && typeof delta.partial_json === "string")
              partial.set(at, `${partial.get(at) ?? ""}${delta.partial_json}`)
            else if (delta.type === "citations_delta" && delta.citation !== undefined)
              block.citations = [...(Array.isArray(block.citations) ? block.citations : []), delta.citation]
          }
          return [frame(event.event, { ...data, index: offset + at })]
        }
        case "content_block_stop": {
          const block = blocks.get(at)
          const json = partial.get(at)
          if (block !== undefined && json !== undefined)
            block.input = Option.getOrElse(
              Option.liftThrowable((value: string): unknown => JSON.parse(value))(json),
              () => ({}),
            )
          return [frame(event.event, { ...data, index: offset + at })]
        }
        case "message_delta": {
          const delta = isRecord(data.delta) ? data.delta : {}
          stop = delta.stop_reason
          if (isRecord(data.usage)) usage = { ...usage, ...data.usage }
          return []
        }
        case "message_stop":
          return []
        case "error":
          failed = true
          return [frame(event.event, data)]
        default:
          return [frame(event.event, data)]
      }
    }
    const after = Effect.gen(function* () {
      yield* Effect.try({ try: () => decoder.end(), catch: (cause) => new StreamError({ cause }) })
      yield* record(observed.retrieve()).pipe(Effect.mapError((cause) => new StreamError({ cause })))
      if (failed) return Stream.empty
      const content = [...blocks.entries()].toSorted(([a], [b]) => a - b).map(([, block]) => block)
      visible.push(...content.map(visibleBlock))
      usages.push(usage)
      const next = offset + last + 1
      const step = yield* resolve(index, content, stop)
      const results = step.results.flatMap((block, position) => [
        frame("content_block_start", { type: "content_block_start", index: next + position, content_block: block }),
        frame("content_block_stop", { type: "content_block_stop", index: next + position }),
      ])
      if (step.next)
        return Stream.fromIterable(results).pipe(Stream.concat(follower(index + 1, next + step.results.length)))
      return Stream.fromIterable([
        ...results,
        frame("message_delta", {
          type: "message_delta",
          delta: { stop_reason: step.stop, stop_sequence: null },
          usage: sum(usages, input.searcher.count()),
        }),
        frame("message_stop", { type: "message_stop" }),
      ])
    })
    return upstream.stream.pipe(
      Stream.mapError((cause) => new StreamError({ cause })),
      Stream.mapEffect((bytes) =>
        Effect.try({ try: () => decoder.push(bytes).flatMap(handle), catch: (cause) => new StreamError({ cause }) }),
      ),
      Stream.flatMap(Stream.fromIterable),
      Stream.concat(Stream.unwrap(after)),
    )
  }

  /** A follow-up call. The caller already has a 200 stream, so a failure ends it with an `error` event. */
  const follower = (index: number, offset: number): Stream.Stream<Uint8Array, StreamError> =>
    Stream.unwrap(
      Effect.gen(function* () {
        const opened = yield* open(index).pipe(Effect.result)
        if (opened._tag === "Failure")
          return Stream.make(
            frame(
              "error",
              opened.failure._tag === "LLMGateway.UpstreamError"
                ? fail(502, "Amazon Bedrock could not be reached")
                : adapter.error(opened.failure).body,
            ),
          )
        const { upstream } = opened.success
        if (upstream.status < 200 || upstream.status >= 300) {
          const text = yield* upstream.text.pipe(Effect.orElseSucceed(() => ""))
          return Stream.make(frame("error", fail(upstream.status, text)))
        }
        return relay(index, offset, opened.success)
      }),
    )

  const opened = yield* open(0)
  if (opened.upstream.status < 200 || opened.upstream.status >= 300) {
    const text = yield* opened.upstream.text.pipe(
      Effect.mapError((cause) => new UpstreamError({ phase: "read", cause })),
    )
    return {
      status: opened.upstream.status,
      headers: input.headers(opened.upstream.status),
      body: Stream.make(encoder.encode(JSON.stringify(fail(opened.upstream.status, text)))),
    } satisfies Reply
  }
  return { status: 200, headers: input.headers(200), body: relay(0, 0, opened) } satisfies Reply
})
