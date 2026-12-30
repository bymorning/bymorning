import type { LLMGateway } from "@bymorning/schema/llm-gateway"
import { AI, ai } from "@opencode/ai/effect"
import { Tokens } from "@bymorning/schema/usage"
import type { Principal } from "@bymorning/schema/usage"
import type { Workspace } from "@bymorning/schema/workspace"
import { Context, Effect, Layer, Option, Redacted, Schema, Scope, Stream } from "effect"
import { Sse } from "./sse.js"
import { Headers, HttpClient, HttpClientRequest, type HttpClientResponse } from "effect/http"
import { ModelResolver } from "@bymorning/core/model-resolver"
import { Catalog as CoreCatalog } from "@bymorning/core/catalog"
import { Provider } from "@bymorning/core/provider"
import { Usage } from "@bymorning/core/usage"
import type { Reply } from "../llm-gateway.js"
import { type DeniedError, InputError, modelFailure, StreamError, UnavailableError, UpstreamError } from "./failure.js"
import { adapters } from "./protocol.js"
import type { Plugin } from "@bymorning/core/plugin"
import { RequestExecutor } from "@opencode/ai/route"
import { Bedrock } from "./bedrock.js"
import { ServerSearch } from "./server-search.js"
import { Translation } from "./translation/exchange.js"
import { Output } from "./translation/output.js"
import { Message } from "@opencode/ai"

const maximumEventBytes = 16 * 1024 * 1024

/** Provider usage JSON is untrusted; counts outside the Tokens schema are treated as unobserved. */
const isTokens = Schema.is(Tokens)

/** Private Provider exchange input. */
export interface Input {
  readonly request: LLMGateway.Request
  readonly headers: Headers.Headers
  readonly destination: ModelResolver.Native
  readonly workspaceID: Workspace.ID
  /** Caller principal authenticated at the edge; the usage row is attributed to it. */
  readonly principal: Principal
  readonly endpointID: string
  readonly publicModel: string
  readonly requestID: string
  readonly invocation: Plugin.Hooks.Invocation
  /** Edge-supplied settlement of the priced cost. */
  readonly settle: (amount: number) => Effect.Effect<void>
  /** Bedrock request metadata for this invocation; only bedrock-runtime calls send it. */
  readonly metadata: Readonly<Record<string, string>>
}

/**
 * An Anthropic Messages request for Claude on Amazon Bedrock, sent unchanged to Bedrock Mantle's
 * Anthropic Messages API, or through InvokeModel on Bedrock Runtime.
 */
export interface BedrockInput extends Omit<Input, "destination"> {
  readonly destination: ModelResolver.Resolved
  readonly transport: ModelResolver.ClaudeTransport
  /** Bedrock Mantle origin in the destination's Region. */
  readonly mantle: string
  /** Claude's `web_search` tool, run by the Gateway on the `invoke` transport. */
  readonly webSearch?: {
    /** Signs the results the Gateway returns and verifies resent ones. Absent, resent results are refused. */
    readonly key: ServerSearch.Key
    /** The turn's searches. Absent, the tool is dropped. */
    readonly turn?: {
      readonly searcher: ServerSearch.Searcher
      /** Admit one follow-up Bedrock call of the turn as its own invocation. */
      readonly attempt: Effect.Effect<FollowUp, DeniedError | UnavailableError, Scope.Scope>
    }
  }
}

/** One Anthropic Messages token count. No inference runs, so nothing is recorded or settled. */
export interface CountInput {
  readonly body: LLMGateway.Body
  readonly headers: Headers.Headers
  readonly target:
    | {
        readonly type: "bedrock"
        readonly destination: ModelResolver.Resolved
        readonly transport: ModelResolver.ClaudeTransport
        /** Bedrock Mantle origin in the destination's Region. */
        readonly mantle: string
      }
    | { readonly type: "native"; readonly destination: ModelResolver.Native }
  readonly endpointID: string
  readonly requestID: string
}

/** One follow-up Bedrock call of a web search turn, admitted on its own. */
export interface FollowUp {
  readonly requestID: string
  readonly invocation: Plugin.Hooks.Invocation
  readonly settle: (amount: number) => Effect.Effect<void>
  /** Bedrock request metadata for the follow-up call, naming its own request ID. */
  readonly metadata: Readonly<Record<string, string>>
}

/** One Routing judge inference: a short, tool-free, non-streamed completion. */
export interface JudgeInput {
  readonly destination: ModelResolver.Resolved
  readonly system: string
  readonly prompt: string
  /** Bedrock request metadata for the judge inference; only Converse sends it. */
  readonly metadata: Readonly<Record<string, string>>
}

/** Private Provider exchange authority. */
export interface Interface {
  /** Run one Routing judge inference and report its text and observed tokens. */
  readonly judge: (
    input: JudgeInput,
  ) => Effect.Effect<{ readonly text: string; readonly tokens?: Tokens }, UpstreamError>
  readonly translate: (
    input: Translation.Input,
  ) => Effect.Effect<Reply, UpstreamError | InputError | DeniedError | UnavailableError, Usage.Service | Scope.Scope>
  readonly invoke: (
    input: Input,
  ) => Effect.Effect<Reply, UpstreamError | DeniedError | UnavailableError, Usage.Service | Scope.Scope>
  readonly bedrock: (
    input: BedrockInput,
  ) => Effect.Effect<Reply, UpstreamError | InputError | DeniedError | UnavailableError, Usage.Service | Scope.Scope>
  /** Count the input tokens of one request, or undefined when the Provider cannot count this Model. */
  readonly count: (input: CountInput) => Effect.Effect<Reply | undefined, UpstreamError | UnavailableError>
}

/** Private Provider exchange authority. */
export class Service extends Context.Service<Service, Interface>()("@bymorning/gateway/LLMGateway/Exchange") {}

/** Provider exchange implementation over the selected HTTP adapter. */
export const layer = Layer.effect(
  Service,
  Effect.gen(function* () {
    const http = yield* HttpClient.HttpClient
    const translate = yield* Translation.make
    const client = yield* AI.Service
    return Service.of({
      judge: Effect.fn("LLMGateway.Exchange.judge")(function* (input) {
        let text = ""
        let usage: Parameters<typeof Output.tokens>[0]
        yield* client
          .stream(
            ai.request({
              model: input.destination.runtimeModel,
              system: input.system,
              messages: [Message.user(input.prompt)],
              toolChoice: "none",
              ...(input.destination.runtimeModel.route.protocol === "bedrock-converse"
                ? { providerOptions: { requestMetadata: input.metadata } }
                : {}),
            }),
            { http: (outgoing, handler) => input.destination.authentication(outgoing, handler) },
          )
          .pipe(
            Stream.runForEach((event) =>
              Effect.sync(() => {
                if (event.type === "text-delta") text += event.text
                if ((event.type === "step-finish" || event.type === "finish") && event.usage !== undefined)
                  usage = event.usage
              }),
            ),
            // Keep the real error for fallback logs, as invoke does; typed AI errors carry the
            // upstream status and response text, never the injected destination credentials.
            Effect.mapError((cause) => new UpstreamError({ phase: "read", cause })),
          )
        const tokens = Output.tokens(usage)
        return tokens === undefined ? { text } : { text, tokens }
      }),
      translate,
      bedrock: Effect.fn("LLMGateway.Exchange.bedrock")(function* (input) {
        const usage = yield* Usage.Service
        const runtime = yield* Effect.context<Usage.Service>()
        const model = input.destination.selection.info
        const messages = Array.isArray(input.request.body.messages) ? input.request.body.messages : undefined
        if (input.transport === "mantle") {
          // Mantle runs no server tools, and only the `invoke` path converts the Gateway's own search results.
          if (messages !== undefined && ServerSearch.resent(messages))
            return yield* new InputError({
              reason: "Web search results in messages are not supported with the Amazon Bedrock mantle transport",
            })
          // Mantle answers "model does not exist" for system inference profile IDs; it takes the foundation model.
          const upstreamModel = CoreCatalog.bedrockFoundation(model.apiID)
          const request = HttpClientRequest.post(`${input.mantle.replace(/\/$/, "")}${ModelResolver.mantlePath}`).pipe(
            HttpClientRequest.setHeaders(mantleHeaders(input.headers)),
            HttpClientRequest.bodyUint8Array(
              new TextEncoder().encode(JSON.stringify({ ...input.request.body, model: upstreamModel })),
              "application/json",
            ),
          )
          const upstream = yield* input.destination
            .authentication(request, (signed) => http.execute(signed))
            .pipe(Effect.mapError((cause) => new UpstreamError({ phase: "connect", cause })))
          return yield* relay(upstream, {
            protocol: "anthropic-messages",
            stream: input.request.stream,
            headers: responseHeaders(upstream.headers, input.endpointID, upstreamModel, input.requestID),
            credentials: [],
            record: recorder(usage, input, model, upstreamModel),
            runtime,
          })
        }
        const baseURL = input.destination.runtimeModel.route.endpoint.baseURL
        if (baseURL === undefined) return yield* new UnavailableError({ reason: "Provider execution unavailable" })
        const key = input.webSearch?.key
        const turn = input.webSearch?.turn
        // Resent web search blocks become tool calls and results, which Bedrock reads, whether or not search runs now.
        const converted = messages === undefined ? undefined : ServerSearch.history(messages, key)
        if (messages !== undefined && converted === undefined)
          return yield* new InputError({ reason: "Web search results in messages failed verification" })
        const caller = converted === undefined ? input.request.body : { ...input.request.body, messages: converted }
        const searching = turn === undefined ? undefined : ServerSearch.prepare(caller, turn.searcher.request)
        const prepared = Bedrock.prepare(searching?.body ?? caller, input.headers["anthropic-beta"])
        const dropped = [...(searching?.dropped ?? []), ...prepared.dropped]
        // Each Bedrock call of a web search turn sends the request metadata of its own invocation.
        const metadata = new Map([[input.requestID, input.metadata]])
        const call = (body: Record<string, unknown>, stream: boolean, requestID = input.requestID) =>
          input.destination
            .authentication(
              HttpClientRequest.post(Bedrock.url(baseURL, model.apiID, stream)).pipe(
                HttpClientRequest.setHeaders({
                  accept: stream ? "application/vnd.amazon.eventstream" : "application/json",
                  // Signed with the request, as Bedrock requires.
                  [Provider.BedrockMetadata.header]: JSON.stringify(metadata.get(requestID) ?? {}),
                }),
                HttpClientRequest.bodyUint8Array(new TextEncoder().encode(JSON.stringify(body)), "application/json"),
              ),
              (signed) => http.execute(signed),
            )
            .pipe(Effect.mapError((cause) => new UpstreamError({ phase: "connect", cause })))
        const replyHeaders = (status: number) =>
          Headers.fromInput({
            "content-type":
              input.request.stream && status >= 200 && status < 300 ? "text/event-stream" : "application/json",
            "cache-control": "no-store",
            "x-bymorning-endpoint-id": input.endpointID,
            "x-bymorning-upstream-model-id": model.apiID,
            "x-bymorning-request-id": input.requestID,
            ...(dropped.length > 0 ? { [Bedrock.droppedHeader]: dropped.join(", ") } : {}),
          })
        if (turn !== undefined && key !== undefined) {
          const scope = yield* Scope.Scope
          return yield* ServerSearch.loop({
            searcher: turn.searcher,
            stream: input.request.stream,
            key,
            body: prepared.body,
            headers: replyHeaders,
            call,
            // The caller's invocation is the first call. Each follow-up is its own invocation, with its own
            // request ID, admission, Usage record and settlement.
            admit: (iteration) =>
              iteration === 0
                ? Effect.succeed({ requestID: input.requestID, record: recorder(usage, input, model) })
                : turn.attempt.pipe(
                    Scope.provide(scope),
                    Effect.map((follow) => {
                      metadata.set(follow.requestID, follow.metadata)
                      return { requestID: follow.requestID, record: recorder(usage, { ...input, ...follow }, model) }
                    }),
                  ),
          })
        }
        const upstream = yield* call(prepared.body, input.request.stream)
        const status = upstream.status
        const headers = replyHeaders(status)
        const text = (bytes: string) => new TextEncoder().encode(bytes)
        if (status < 200 || status >= 300) {
          const reply = yield* upstream.text.pipe(
            Effect.mapError((cause) => new UpstreamError({ phase: "read", cause })),
          )
          return { status, headers, body: Stream.make(text(JSON.stringify(Bedrock.error(status, reply)))) }
        }
        const record = recorder(usage, input, model)
        const adapter = adapters["anthropic-messages"]
        if (!input.request.stream) {
          const reply = yield* upstream.text.pipe(
            Effect.mapError((cause) => new UpstreamError({ phase: "read", cause })),
          )
          const json = Option.getOrUndefined(Option.liftThrowable((value: string): unknown => JSON.parse(value))(reply))
          yield* record(json === undefined ? undefined : adapter.usage(json))
          return { status, headers, body: Stream.make(text(reply)) }
        }
        const decoder = Bedrock.decoder()
        const observed = adapter.parser()
        const frames = (events: ReadonlyArray<Bedrock.Event>) =>
          events.map((event) => {
            observed.parse(event)
            return text(`event: ${event.event}\ndata: ${event.data}\n\n`)
          })
        const completion = Effect.gen(function* () {
          yield* Effect.try({ try: () => decoder.end(), catch: (cause) => new StreamError({ cause }) })
          yield* record(observed.retrieve())
        })
        return {
          status,
          headers,
          body: upstream.stream.pipe(
            Stream.mapError((cause) => new StreamError({ cause })),
            Stream.mapEffect((bytes) =>
              Effect.try({ try: () => frames(decoder.push(bytes)), catch: (cause) => new StreamError({ cause }) }),
            ),
            Stream.flatMap(Stream.fromIterable),
            Stream.concat(
              Stream.fromEffect(completion).pipe(
                Stream.drain,
                Stream.mapError((cause) => (cause instanceof StreamError ? cause : new StreamError({ cause }))),
              ),
            ),
            Stream.provideContext(runtime),
          ),
        }
      }),
      count: Effect.fn("LLMGateway.Exchange.count")(function* (input) {
        const encoder = new TextEncoder()
        const send = (request: HttpClientRequest.HttpClientRequest, sign?: ModelResolver.Resolved) => {
          const sent: Effect.Effect<HttpClientResponse.HttpClientResponse, unknown> =
            sign === undefined ? http.execute(request) : sign.authentication(request, (signed) => http.execute(signed))
          return sent.pipe(Effect.mapError((cause) => new UpstreamError({ phase: "connect", cause })))
        }
        const read = (upstream: HttpClientResponse.HttpClientResponse) =>
          upstream.text.pipe(Effect.mapError((cause) => new UpstreamError({ phase: "read", cause })))
        const { stream: _stream, ...body } = input.body
        const target = input.target
        if (target.type === "native") {
          const destination = target.destination
          const request = HttpClientRequest.post(
            `${destination.baseURL.toString().replace(/\/$/, "")}/messages/count_tokens`,
          ).pipe(
            HttpClientRequest.setHeaders(nativeHeaders(input.headers, destination, "anthropic-messages")),
            HttpClientRequest.bodyUint8Array(
              encoder.encode(JSON.stringify({ ...body, model: destination.model.apiID })),
              "application/json",
            ),
          )
          const upstream = yield* send(request)
          const text = redact(yield* read(upstream), Object.values(Redacted.value(destination.headers)))
          return {
            status: upstream.status,
            headers: responseHeaders(upstream.headers, input.endpointID, destination.model.apiID, input.requestID),
            body: Stream.make(encoder.encode(text)),
          }
        }
        const destination = target.destination
        const apiID = destination.selection.info.apiID
        // Mantle and CountTokens both refuse system inference profile IDs; they count the foundation model.
        const upstreamModel = CoreCatalog.bedrockFoundation(apiID)
        if (target.transport === "mantle") {
          const request = HttpClientRequest.post(`${target.mantle.replace(/\/$/, "")}${ModelResolver.mantleCount}`).pipe(
            HttpClientRequest.setHeaders(mantleHeaders(input.headers)),
            HttpClientRequest.bodyUint8Array(
              encoder.encode(JSON.stringify({ ...body, model: upstreamModel })),
              "application/json",
            ),
          )
          const upstream = yield* send(request, destination)
          return {
            status: upstream.status,
            headers: responseHeaders(upstream.headers, input.endpointID, upstreamModel, input.requestID),
            body: Stream.make(encoder.encode(yield* read(upstream))),
          }
        }
        const baseURL = destination.runtimeModel.route.endpoint.baseURL
        if (baseURL === undefined) return yield* new UnavailableError({ reason: "Provider execution unavailable" })
        const prepared = Bedrock.prepare(body, input.headers["anthropic-beta"])
        const request = HttpClientRequest.post(`${baseURL.replace(/\/$/, "")}${ModelResolver.countPath(apiID)}`).pipe(
          HttpClientRequest.setHeader("accept", "application/json"),
          HttpClientRequest.bodyUint8Array(
            encoder.encode(JSON.stringify(Bedrock.countRequest(prepared.body))),
            "application/json",
          ),
        )
        const upstream = yield* send(request, destination)
        const text = yield* read(upstream)
        const status = upstream.status
        if (Bedrock.uncountable(status, text)) return undefined
        const succeeded = status >= 200 && status < 300
        const counted = succeeded ? Bedrock.countReply(text) : undefined
        const replyStatus = counted !== undefined ? 200 : succeeded ? 502 : status
        return {
          status: replyStatus,
          headers: Headers.fromInput({
            "content-type": "application/json",
            "cache-control": "no-store",
            "x-bymorning-endpoint-id": input.endpointID,
            "x-bymorning-upstream-model-id": upstreamModel,
            "x-bymorning-request-id": input.requestID,
            ...(prepared.dropped.length > 0 ? { [Bedrock.droppedHeader]: prepared.dropped.join(", ") } : {}),
          }),
          body: Stream.make(
            encoder.encode(
              JSON.stringify(
                counted ?? Bedrock.error(replyStatus, succeeded ? "Amazon Bedrock returned no token count" : text),
              ),
            ),
          ),
        }
      }),
      invoke: Effect.fn("LLMGateway.Exchange.invoke")(function* (input) {
        const usage = yield* Usage.Service
        const runtime = yield* Effect.context<Usage.Service>()
        const adapter = adapters[input.request.protocol]
        const url = adapter.url(
          input.destination.baseURL.toString().replace(/\/$/, ""),
          input.destination.model.apiID,
          input.request.stream,
        )
        const headers = nativeHeaders(input.headers, input.destination, input.request.protocol)
        const request = yield* HttpClientRequest.bodyJson(
          HttpClientRequest.setHeaders(HttpClientRequest.post(url), headers),
          adapter.rewrite(
            { ...input.destination.defaults, ...input.request.body },
            input.destination.model.apiID,
            input.request.stream,
          ),
        ).pipe(Effect.mapError((cause) => new UpstreamError({ phase: "connect", cause })))
        const upstream = yield* http
          .execute(request)
          .pipe(Effect.mapError((cause) => new UpstreamError({ phase: "connect", cause })))
        return yield* relay(upstream, {
          protocol: input.request.protocol,
          stream: input.request.stream,
          headers: responseHeaders(upstream.headers, input.endpointID, input.destination.model.apiID, input.requestID),
          credentials: Object.values(Redacted.value(input.destination.headers)),
          record: recorder(usage, input, input.destination.model),
          runtime,
        })
      }),
    })
  }),
).pipe(Layer.provide(Layer.fresh(AI.layer.pipe(Layer.provide(RequestExecutor.layer)))))

/** How one Provider reply that speaks the caller's own protocol is relayed. */
interface Relay {
  readonly protocol: LLMGateway.Protocol
  readonly stream: boolean
  readonly headers: Headers.Headers
  /** Injected credentials that a reflected Provider body must not disclose. */
  readonly credentials: ReadonlyArray<string>
  readonly record: (observed: Tokens | undefined) => Effect.Effect<void, UnavailableError | DeniedError>
  readonly runtime: Context.Context<Usage.Service>
}

/**
 * Relay a Provider reply in the caller's protocol: error bodies redacted, JSON replies and SSE
 * streams forwarded unchanged, and the observed usage recorded once.
 */
const relay = Effect.fn("LLMGateway.Exchange.relay")(function* (
  upstream: HttpClientResponse.HttpClientResponse,
  options: Relay,
) {
  const adapter = adapters[options.protocol]
  const status = upstream.status
  if (status < 200 || status >= 300) {
    // Reflected Provider error bodies are untrusted caller text and must
    // not disclose the injected destination credentials.
    const text = yield* upstream.text.pipe(Effect.mapError((cause) => new UpstreamError({ phase: "read", cause })))
    return {
      status,
      headers: options.headers,
      body: Stream.make(new TextEncoder().encode(redact(text, options.credentials))),
    }
  }

  if (!options.stream) {
    const text = yield* upstream.text.pipe(Effect.mapError((cause) => new UpstreamError({ phase: "read", cause })))
    const json = Option.getOrUndefined(Option.liftThrowable((value: string): unknown => JSON.parse(value))(text))
    yield* options.record(json === undefined ? undefined : adapter.usage(json))
    return {
      status,
      headers: options.headers,
      body: Stream.make(new TextEncoder().encode(redact(text, options.credentials))),
    }
  }

  const adapterUsage = adapter.parser()
  const parser = Sse.makeParser((event) => {
    if (event._tag === "Event") adapterUsage.parse(event)
  })
  const decoder = new TextDecoder()
  const encoder = new TextEncoder()
  let buffer = ""
  const forwarded = upstream.stream.pipe(
    Stream.tap((bytes) =>
      Effect.suspend(() => {
        const text = decoder.decode(bytes, { stream: true })
        buffer += text
        const parts = buffer.split(/\r\n\r\n|\n\n|\r\r/)
        buffer = parts.pop() ?? ""
        // Sse.makeParser buffers decoded UTF-16 code units. Bound that buffer as
        // well as the original byte contract; the code-unit check is conservative
        // for UTF-8 and prevents an unbounded parser buffer for ASCII input.
        if (encoder.encode(buffer).byteLength > maximumEventBytes || buffer.length > maximumEventBytes)
          return Effect.fail(new StreamError({ cause: new Error("Provider SSE event exceeded the size limit") }))
        parser.feed(text)
        return Effect.void
      }),
    ),
    Stream.mapError((cause) => (cause instanceof StreamError ? cause : new StreamError({ cause }))),
  )
  const completion = Effect.gen(function* () {
    const tail = decoder.decode()
    buffer += tail
    parser.feed(tail)
    if (encoder.encode(buffer).byteLength > maximumEventBytes || buffer.length > maximumEventBytes)
      return yield* new StreamError({ cause: new Error("Provider SSE event exceeded the size limit") })
    // Complete a final unterminated event for usage observation without changing forwarded bytes.
    if (buffer.length > 0) parser.feed("\n\n")
    yield* options.record(adapterUsage.retrieve())
  })
  return {
    status,
    headers: options.headers,
    body: forwarded.pipe(
      Stream.concat(
        Stream.fromEffect(completion).pipe(
          Stream.drain,
          Stream.mapError((cause) => (cause instanceof StreamError ? cause : new StreamError({ cause }))),
        ),
      ),
      Stream.provideContext(options.runtime),
    ),
  }
})

/**
 * Record one invocation's observed usage once: price it, settle the cost, and report it to plugins.
 * Usage outside the Tokens schema is untrusted Provider data and is treated as unobserved.
 * `upstream` is the model ID sent to the Provider, when it differs from the selection's.
 */
const recorder = (
  usage: Usage.Interface,
  input: Omit<Input, "destination">,
  selection: ModelResolver.Native["model"],
  upstream: string = selection.apiID,
) => {
  let recorded = false
  return Effect.fn("LLMGateway.Exchange.record")(function* (observed: Tokens | undefined) {
    if (recorded) return
    recorded = true
    const tokens = observed !== undefined && isTokens(observed) ? observed : undefined
    if (tokens === undefined) return
    const { cost } = yield* usage
      .record({
        requestID: input.requestID,
        model: input.publicModel,
        endpointID: input.endpointID,
        upstreamModel: upstream,
        selection,
        tokens,
        occurredAt: new Date(yield* Effect.sync(Date.now)),
        principal: input.principal,
      })
      .pipe(Effect.mapError(() => new UnavailableError({ reason: "Usage persistence unavailable" })))
    yield* input.settle(cost)
    yield* input.invocation.usage(Object.freeze({ ...tokens })).pipe(Effect.mapError(modelFailure))
  })
}

const responseHeaders = (upstream: Headers.Headers, endpointID: string, model: string, requestID: string) => {
  let headers = Headers.empty
  for (const name of ["content-type", "cache-control"]) {
    const value = upstream[name]
    if (value !== undefined) headers = Headers.set(headers, name, value)
  }
  return Headers.fromInput({
    ...headers,
    "x-bymorning-endpoint-id": endpointID,
    "x-bymorning-upstream-model-id": model,
    "x-bymorning-request-id": requestID,
  })
}

/**
 * The caller headers Bedrock Mantle reads for Anthropic Messages. Only these are sent, because the
 * request is signed with every header it carries.
 */
const mantleHeaders = (caller: Headers.Headers) => {
  let headers = Headers.fromInput({ "anthropic-version": caller["anthropic-version"] ?? "2023-06-01" })
  for (const name of ["anthropic-beta", "accept"]) {
    const value = caller[name]
    if (value !== undefined) headers = Headers.set(headers, name, value)
  }
  return headers
}

/** Caller headers for a native Provider request: caller credentials removed, the destination's injected. */
const nativeHeaders = (caller: Headers.Headers, destination: ModelResolver.Native, protocol: LLMGateway.Protocol) => {
  let headers = Headers.removeMany(caller, [
    "host",
    "content-length",
    "authorization",
    "proxy-authorization",
    "x-api-key",
    "x-goog-api-key",
    "cookie",
  ])
  for (const [name, value] of Object.entries(Redacted.value(destination.headers)))
    headers = Headers.set(headers, name, value)
  if (protocol === "anthropic-messages" && headers["anthropic-version"] === undefined)
    headers = Headers.set(headers, "anthropic-version", "2023-06-01")
  return headers
}

export * as Exchange from "./exchange.js"

/**
 * Replace injected destination credential values inside reflected Provider
 * text. Victim bytes stay truthful in Provider format; only our secrets are
 * removed. Streaming bodies cannot be redacted without breaking the tested
 * byte-forwarding contract, so callers see Provider bytes live.
 */
const redact = (text: string, credentials: ReadonlyArray<string>): string => {
  let redacted = text
  for (const credential of credentials)
    if (credential.length > 0 && redacted.includes(credential)) redacted = redacted.replaceAll(credential, "[redacted]")
  return redacted
}
