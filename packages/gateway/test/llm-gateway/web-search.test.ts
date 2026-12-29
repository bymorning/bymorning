import { NodeCrypto } from "@effect/platform-node"
import { describe, expect, it } from "@effect/vitest"
import type { WorkspaceConfig } from "@bymorning/core/config"
import type { ModelResolver } from "@bymorning/core/model-resolver"
import { Plugin } from "@bymorning/core/plugin"
import { Usage } from "@bymorning/core/usage"
import { WebSearch } from "@bymorning/core/websearch"
import { Model as ModelSchema } from "@bymorning/schema/model"
import type { Permission } from "@bymorning/schema/permission"
import { Provider as ProviderSchema } from "@bymorning/schema/provider"
import { User } from "@bymorning/schema/user"
import { WebSearch as WebSearchSchema } from "@bymorning/schema/websearch"
import { Workspace } from "@bymorning/schema/workspace"
import type { HttpMiddleware } from "@opencode/ai/route"
import { EventStreamCodec } from "@smithy/eventstream-codec"
import { Effect, Layer, Ref, Stream } from "effect"
import { Headers, HttpClient, HttpClientError, HttpClientRequest, HttpClientResponse } from "effect/http"
import { Bedrock } from "../../src/llm-gateway/bedrock.js"
import { Exchange } from "../../src/llm-gateway/exchange.js"
import { GatewayWebSearch } from "../../src/llm-gateway/web-search.js"

type Json = Record<string, unknown>

const codec = new EventStreamCodec(
  (bytes) => new TextDecoder().decode(bytes),
  (text) => new TextEncoder().encode(text),
)
const header = (value: string) => ({ type: "string" as const, value })
const chunk = (event: object) =>
  codec.encode({
    headers: {
      ":message-type": header("event"),
      ":event-type": header("chunk"),
      ":content-type": header("application/json"),
    },
    body: new TextEncoder().encode(JSON.stringify({ bytes: btoa(JSON.stringify(event)) })),
  })
const frames = (...events: ReadonlyArray<object>) => {
  const parts = events.map(chunk)
  const body = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0))
  let offset = 0
  for (const part of parts) {
    body.set(part, offset)
    offset += part.length
  }
  return body
}

/** One streamed Bedrock reply: the content blocks in order, then the stop reason. */
const streamed = (blocks: ReadonlyArray<Json>, stop: string, usage = { input_tokens: 10, output_tokens: 5 }) =>
  frames(
    {
      type: "message_start",
      message: {
        id: "msg_bdrk",
        type: "message",
        role: "assistant",
        content: [],
        usage: { input_tokens: usage.input_tokens, output_tokens: 1 },
      },
    },
    ...blocks.flatMap((block, index): ReadonlyArray<object> => {
      if (block.type === "text")
        return [
          { type: "content_block_start", index, content_block: { type: "text", text: "" } },
          { type: "content_block_delta", index, delta: { type: "text_delta", text: block.text } },
          { type: "content_block_stop", index },
        ]
      if (block.type === "thinking")
        return [
          { type: "content_block_start", index, content_block: { type: "thinking", thinking: "", signature: "" } },
          { type: "content_block_delta", index, delta: { type: "thinking_delta", thinking: block.thinking } },
          { type: "content_block_delta", index, delta: { type: "signature_delta", signature: block.signature } },
          { type: "content_block_stop", index },
        ]
      return [
        {
          type: "content_block_start",
          index,
          content_block: { type: "tool_use", id: block.id, name: block.name, input: {} },
        },
        {
          type: "content_block_delta",
          index,
          delta: { type: "input_json_delta", partial_json: JSON.stringify(block.input) },
        },
        { type: "content_block_stop", index },
      ]
    }),
    {
      type: "message_delta",
      delta: { stop_reason: stop, stop_sequence: null },
      usage: { output_tokens: usage.output_tokens },
    },
    { type: "message_stop" },
  )

const replied = (blocks: ReadonlyArray<Json>, stop: string) =>
  new TextEncoder().encode(
    JSON.stringify({
      id: "msg_bdrk",
      type: "message",
      role: "assistant",
      model: "claude",
      content: blocks,
      stop_reason: stop,
      stop_sequence: null,
      usage: { input_tokens: 10, output_tokens: 5 },
    }),
  )

const search = (id: string, query: string) => ({ type: "tool_use", id, name: "web_search", input: { query } })

const apiID = "us-gov.anthropic.claude-sonnet-5-5"
const model = ModelSchema.Info.make({
  id: "claude-sonnet-5-5",
  provider: ProviderSchema.Name.make("bymorning"),
  apiID,
  name: "Claude Sonnet 5.5",
  description: "",
  status: "active",
  releaseDate: "2026-01-01",
  lastUpdated: "2026-01-01",
  openWeights: false,
  capabilities: { temperature: true, reasoning: true, attachment: true, tools: true, input: [], output: [] },
  variants: [],
  limit: { context: 1_000_000, output: 128_000 },
  cost: { input: 1, output: 1, cache: { read: 0, write: 0 } },
})
const destination = {
  selection: { info: model },
  runtimeModel: { route: { endpoint: { baseURL: "https://bedrock-runtime.us-gov-west-1.amazonaws.com" } } },
  authentication: ((request, handler) => handler(request)) satisfies HttpMiddleware,
} as unknown as ModelResolver.Resolved

/** Bedrock answering each call with the next reply; the request bodies it received are kept in `seen`. */
const bedrock = (
  seen: Array<Json>,
  replies: ReadonlyArray<{ readonly status?: number; readonly body: Uint8Array }>,
) => {
  let call = 0
  return HttpClient.make((request) =>
    Effect.gen(function* () {
      const web = yield* HttpClientRequest.toWeb(request).pipe(Effect.orDie)
      seen.push(JSON.parse(yield* Effect.promise(() => web.text())) as Json)
      const reply = replies[Math.min(call++, replies.length - 1)]!
      return HttpClientResponse.fromWeb(request, new Response(reply.body, { status: reply.status ?? 200 }))
    }),
  )
}

const unused = (..._input: ReadonlyArray<unknown>) => Effect.die("unused")
const layer = (http: HttpClient.HttpClient, records: Ref.Ref<ReadonlyArray<Usage.RecordInput>>) =>
  Layer.mergeAll(
    Exchange.layer.pipe(Layer.provide(Layer.mergeAll(Layer.succeed(HttpClient.HttpClient, http), NodeCrypto.layer))),
    Layer.succeed(
      Usage.Service,
      Usage.Service.of({
        record: (input) => Ref.update(records, (current) => [...current, input]).pipe(Effect.as({ cost: 3 })),
        spend: unused,
        list: unused,
        records: unused,
        overview: unused,
        leaderboard: unused,
      }),
    ),
    Plugin.Hooks.layer,
  )

const provider = WebSearchSchema.ID.make("fake")

/** A member WebSearch with one provider answering from `results`, and the member's permission rules. */
const member = (
  queries: Array<string>,
  options: {
    readonly permissions?: Permission.Ruleset
    readonly results?: ReadonlyArray<WebSearchSchema.Result>
    readonly failure?: number
    readonly disabled?: boolean
  } = {},
): GatewayWebSearch.Member => ({
  websearch: {
    providers: () => Effect.succeed([{ id: provider, name: "Fake" }]),
    default: () =>
      options.disabled ? Effect.fail(new WebSearch.DisabledError()) : Effect.succeed({ id: provider, name: "Fake" }),
    query: (input: WebSearchSchema.Input) =>
      Effect.suspend(() => {
        queries.push(input.query)
        if (options.failure === undefined)
          return Effect.succeed(
            new WebSearchSchema.Response({
              providerID: provider,
              results: options.results ?? [
                { url: "https://docs.example.com/page", title: "Docs", content: "Result text", time: { published: 0 } },
              ],
            }),
          )
        const request = HttpClientRequest.get("https://search.example.com")
        const response = HttpClientResponse.fromWeb(request, new Response("", { status: options.failure }))
        return Effect.fail(
          new WebSearch.RequestError({
            providerID: provider,
            cause: new HttpClientError.HttpClientError({
              reason: new HttpClientError.StatusCodeError({ request, response }),
            }),
          }),
        )
      }),
    transform: unused,
    reload: unused,
  } as unknown as WebSearch.Interface,
  config: { get: Effect.succeed({ permissions: options.permissions ?? [] }) } as unknown as WorkspaceConfig.Interface,
})

const tool = { type: "web_search_20250305", name: "web_search" }
const caller = {
  model: "claude-sonnet",
  max_tokens: 100,
  tools: [tool],
  messages: [{ role: "user", content: "What is new?" }],
}

/** Send one request through the Bedrock exchange with Gateway web search. */
const send = (
  body: Json,
  searchMember: GatewayWebSearch.Member,
  reservations: Ref.Ref<number>,
  reserve: "admit" | "refuse" = "admit",
) =>
  Effect.gen(function* () {
    const stream = body.stream === true
    const hooks = yield* Plugin.Hooks.Service
    const workspaceID = Workspace.ID.create()
    const invocation = yield* hooks.open({
      domain: "gateway",
      event: {
        id: "request",
        workspaceID,
        protocol: "anthropic-messages",
        stream,
        publicModel: "claude-sonnet",
        model: { provider: model.provider, id: model.id },
      },
    })
    const request = GatewayWebSearch.read(body)!
    const searcher = (yield* GatewayWebSearch.searcher(request, searchMember))!
    const exchange = yield* Exchange.Service
    const reply = yield* exchange.bedrock({
      request: { protocol: "anthropic-messages", model: "claude-sonnet", stream, body },
      headers: Headers.empty,
      destination,
      workspaceID,
      principal: { type: "user", userID: User.ID.create() },
      endpointID: "bedrock/claude",
      publicModel: "claude-sonnet",
      requestID: "request",
      invocation,
      settle: () => Effect.void,
      transport: "invoke",
      mantle: "https://bedrock-mantle.us-gov-west-1.api.aws",
      webSearch: {
        searcher,
        reserve: () =>
          reserve === "refuse"
            ? Effect.fail("refused")
            : Ref.update(reservations, (count) => count + 1).pipe(Effect.as({ settle: () => Effect.void })),
      },
    })
    const text = Array.from(yield* Stream.runCollect(reply.body), (part) => new TextDecoder().decode(part)).join("")
    return { reply, text }
  }).pipe(Effect.scoped)

/** The data of each server-sent event, with its event name. */
const events = (text: string) =>
  text
    .split("\n\n")
    .filter((part) => part.length > 0)
    .map((part) => {
      const [name, data] = part.split("\n")
      return { event: name!.slice("event: ".length), data: JSON.parse(data!.slice("data: ".length)) as Json }
    })

/** The final message a streamed reply describes, assembled as an Anthropic client does. */
const assemble = (text: string) => {
  const content: Json[] = []
  let stop: unknown
  let usage: unknown
  const partial = new Map<number, string>()
  for (const { data } of events(text)) {
    const index = data.index as number
    if (data.type === "content_block_start") content[index] = { ...(data.content_block as Json) }
    if (data.type === "content_block_delta") {
      const delta = data.delta as Json
      const block = content[index]!
      if (delta.type === "text_delta") block.text = `${block.text as string}${delta.text as string}`
      if (delta.type === "thinking_delta") block.thinking = `${block.thinking as string}${delta.thinking as string}`
      if (delta.type === "signature_delta") block.signature = delta.signature
      if (delta.type === "input_json_delta")
        partial.set(index, `${partial.get(index) ?? ""}${delta.partial_json as string}`)
    }
    if (data.type === "content_block_stop" && partial.has(index))
      content[index]!.input = JSON.parse(partial.get(index)!)
    if (data.type === "message_delta") {
      stop = (data.delta as Json).stop_reason
      usage = data.usage
    }
  }
  return { content, stop, usage }
}

describe("Gateway web search history", () => {
  it("turns web search blocks into tool calls and results, splitting the assistant message there", () => {
    const thinking = { type: "thinking", thinking: "plan", signature: "signed" }
    const result = GatewayWebSearch.resultBlock("srvtoolu_1", {
      type: "results",
      results: [{ url: "https://a.example/x", title: "A", content: "Alpha", time: {} }],
    })
    const failed = GatewayWebSearch.resultBlock("srvtoolu_2", { type: "error", code: "too_many_requests" })
    const converted = GatewayWebSearch.history([
      { role: "user", content: "q" },
      {
        role: "assistant",
        content: [
          thinking,
          { type: "server_tool_use", id: "srvtoolu_1", name: "web_search", input: { query: "a" } },
          { type: "server_tool_use", id: "srvtoolu_2", name: "web_search", input: { query: "b" } },
          result,
          failed,
          { type: "text", text: "Answer" },
          { type: "server_tool_use", id: "srvtoolu_3", name: "web_search", input: { query: "c" } },
          GatewayWebSearch.resultBlock("srvtoolu_3", { type: "results", results: [] }),
        ],
      },
      { role: "user", content: [{ type: "text", text: "more" }] },
    ])
    expect(converted).toEqual([
      { role: "user", content: "q" },
      {
        role: "assistant",
        content: [
          thinking,
          { type: "tool_use", id: "srvtoolu_1", name: "web_search", input: { query: "a" } },
          { type: "tool_use", id: "srvtoolu_2", name: "web_search", input: { query: "b" } },
        ],
      },
      {
        role: "user",
        content: [
          { type: "tool_result", tool_use_id: "srvtoolu_1", content: "## [A](https://a.example/x)\n\nAlpha" },
          {
            type: "tool_result",
            tool_use_id: "srvtoolu_2",
            content: "Web search failed: too_many_requests",
            is_error: true,
          },
        ],
      },
      {
        role: "assistant",
        content: [
          { type: "text", text: "Answer" },
          { type: "tool_use", id: "srvtoolu_3", name: "web_search", input: { query: "c" } },
        ],
      },
      // Results that end an assistant message open the next user message.
      {
        role: "user",
        content: [
          { type: "tool_result", tool_use_id: "srvtoolu_3", content: GatewayWebSearch.noResults },
          { type: "text", text: "more" },
        ],
      },
    ])
  })

  it("replaces the server tool with a client tool of the same name, and names a dropped user location", () => {
    const body = {
      ...caller,
      tools: [{ ...tool, user_location: { type: "approximate", country: "US" } }, { name: "read" }],
    }
    const prepared = GatewayWebSearch.prepare(body, GatewayWebSearch.read(body)!)
    expect(prepared.body.tools).toEqual([GatewayWebSearch.tool(), { name: "read" }])
    expect(prepared.dropped).toEqual(["tools.web_search.user_location"])
  })
})

describe("Gateway web search searcher", () => {
  it.effect("is absent when the member has web search off", () =>
    Effect.gen(function* () {
      const searcher = yield* GatewayWebSearch.searcher(GatewayWebSearch.read(caller)!, member([], { disabled: true }))
      expect(searcher).toBeUndefined()
    }),
  )

  it.effect("runs only queries the member's permissions allow, and refuses those that ask or deny", () =>
    Effect.gen(function* () {
      const queries: string[] = []
      const permissions: Permission.Ruleset = [
        { action: "websearch", resource: "*secret*", effect: "deny" },
        { action: "websearch", resource: "*confirm*", effect: "ask" },
      ]
      const searcher = (yield* GatewayWebSearch.searcher(
        GatewayWebSearch.read(caller)!,
        member(queries, { permissions }),
      ))!
      const outcomes = yield* searcher.run([{ query: "a secret" }, { query: "please confirm" }, { query: "open" }])
      expect(outcomes.map((outcome) => (outcome.type === "error" ? outcome.code : "results"))).toEqual([
        "unavailable",
        "unavailable",
        "results",
      ])
      expect(queries).toEqual(["open"])
      expect(searcher.count()).toBe(1)
    }),
  )

  it.effect("enforces max_uses in the model's order, and refuses empty and overlong queries without searching", () =>
    Effect.gen(function* () {
      const queries: string[] = []
      const body = { ...caller, tools: [{ ...tool, max_uses: 2 }] }
      const searcher = (yield* GatewayWebSearch.searcher(GatewayWebSearch.read(body)!, member(queries)))!
      const outcomes = yield* searcher.run([
        { query: "one" },
        { query: "x".repeat(GatewayWebSearch.maximumQueryLength + 1) },
        { query: "three" },
        {},
      ])
      expect(outcomes.map((outcome) => (outcome.type === "error" ? outcome.code : "results"))).toEqual([
        "results",
        "query_too_long",
        "max_uses_exceeded",
        "invalid_tool_input",
      ])
      expect(queries).toEqual(["one"])
    }),
  )

  it.effect("filters results by the allowed and blocked domains", () =>
    Effect.gen(function* () {
      const body = {
        ...caller,
        tools: [{ ...tool, allowed_domains: ["example.com"], blocked_domains: ["ads.example.com"] }],
      }
      const results = [
        "https://example.com/a",
        "https://docs.example.com/b",
        "https://ads.example.com/c",
        "https://other.org/d",
      ]
      const searcher = (yield* GatewayWebSearch.searcher(
        GatewayWebSearch.read(body)!,
        member([], { results: results.map((url) => ({ url, time: {} })) }),
      ))!
      const [outcome] = yield* searcher.run([{ query: "q" }])
      expect(outcome?.type === "results" ? outcome.results.map((result) => result.url) : outcome).toEqual([
        "https://example.com/a",
        "https://docs.example.com/b",
      ])
    }),
  )

  it.effect("reports a rate-limited provider as too_many_requests", () =>
    Effect.gen(function* () {
      const searcher = (yield* GatewayWebSearch.searcher(GatewayWebSearch.read(caller)!, member([], { failure: 429 })))!
      expect(yield* searcher.run([{ query: "q" }])).toEqual([{ type: "error", code: "too_many_requests" }])
    }),
  )
})

describe("Gateway web search on Bedrock", () => {
  const thinking = { type: "thinking", thinking: "Search first.", signature: "signed-1" }
  const answer = { type: "text", text: "It is new." }

  it.effect("streams one message: the search as server blocks, the answer, and the turn's summed usage", () => {
    const seen: Json[] = []
    const records = Ref.makeUnsafe<ReadonlyArray<Usage.RecordInput>>([])
    const reservations = Ref.makeUnsafe(0)
    const queries: string[] = []
    const http = bedrock(seen, [
      { body: streamed([thinking, search("toolu_bdrk_1", "news")], "tool_use") },
      { body: streamed([answer], "end_turn") },
    ])
    return Effect.gen(function* () {
      const { reply, text } = yield* send({ ...caller, stream: true }, member(queries), reservations)
      expect(reply.status).toBe(200)
      expect(reply.headers["content-type"]).toBe("text/event-stream")
      expect(events(text).filter((event) => event.event === "message_start")).toHaveLength(1)
      expect(events(text).filter((event) => event.event === "message_stop")).toHaveLength(1)
      const message = assemble(text)
      expect(message.content.map((block) => block.type)).toEqual([
        "thinking",
        "server_tool_use",
        "web_search_tool_result",
        "text",
      ])
      expect(message.content[1]).toEqual({
        type: "server_tool_use",
        id: "srvtoolu_bdrk_1",
        name: "web_search",
        input: { query: "news" },
      })
      expect(message.content[2]).toEqual(
        GatewayWebSearch.resultBlock("srvtoolu_bdrk_1", {
          type: "results",
          results: [
            { url: "https://docs.example.com/page", title: "Docs", content: "Result text", time: { published: 0 } },
          ],
        }),
      )
      expect(message.stop).toBe("end_turn")
      expect(message.usage).toEqual({
        input_tokens: 20,
        output_tokens: 10,
        server_tool_use: { web_search_requests: 1 },
      })
      expect(queries).toEqual(["news"])
      // The first call offers the client tool; the follow-up is the visible turn converted with `history`,
      // so a client resending this message sends Bedrock the same conversation.
      expect(seen[0]!.tools).toEqual([GatewayWebSearch.tool()])
      expect(seen[1]!.messages).toEqual(
        GatewayWebSearch.history([...caller.messages, { role: "assistant", content: message.content.slice(0, 3) }]),
      )
      expect((seen[1]!.messages as Json[])[1]).toEqual({
        role: "assistant",
        content: [thinking, { type: "tool_use", id: "srvtoolu_bdrk_1", name: "web_search", input: { query: "news" } }],
      })
      expect((seen[1]!.messages as Json[])[2]).toEqual({
        role: "user",
        content: [
          {
            type: "tool_result",
            tool_use_id: "srvtoolu_bdrk_1",
            content: "## [Docs](https://docs.example.com/page)\nPublished: 1970-01-01T00:00:00.000Z\n\nResult text",
          },
        ],
      })
      expect(yield* Ref.get(records)).toHaveLength(2)
      expect(yield* Ref.get(reservations)).toBe(1)
    }).pipe(Effect.provide(layer(http, records)))
  })

  it.effect("returns the same blocks in one JSON message when not streaming", () => {
    const seen: Json[] = []
    const records = Ref.makeUnsafe<ReadonlyArray<Usage.RecordInput>>([])
    const http = bedrock(seen, [
      { body: replied([search("toolu_bdrk_1", "news")], "tool_use") },
      { body: replied([answer], "end_turn") },
    ])
    return Effect.gen(function* () {
      const { text } = yield* send(caller, member([]), Ref.makeUnsafe(0))
      const message = JSON.parse(text) as Json
      expect((message.content as Json[]).map((block) => block.type)).toEqual([
        "server_tool_use",
        "web_search_tool_result",
        "text",
      ])
      expect(message.stop_reason).toBe("end_turn")
      expect(message.usage).toEqual({
        input_tokens: 20,
        output_tokens: 10,
        server_tool_use: { web_search_requests: 1 },
      })
      expect(seen).toHaveLength(2)
    }).pipe(Effect.provide(layer(http, records)))
  })

  it.effect("returns a client tool call with the search results already in place", () => {
    const seen: Json[] = []
    const records = Ref.makeUnsafe<ReadonlyArray<Usage.RecordInput>>([])
    const read = { type: "tool_use", id: "toolu_bdrk_2", name: "read", input: { path: "a" } }
    const http = bedrock(seen, [{ body: streamed([search("toolu_bdrk_1", "news"), read], "tool_use") }])
    return Effect.gen(function* () {
      const { text } = yield* send({ ...caller, stream: true }, member([]), Ref.makeUnsafe(0))
      const message = assemble(text)
      expect(message.content.map((block) => block.type)).toEqual([
        "server_tool_use",
        "tool_use",
        "web_search_tool_result",
      ])
      expect(message.content[1]).toEqual(read)
      expect(message.stop).toBe("tool_use")
      expect(seen).toHaveLength(1)
    }).pipe(Effect.provide(layer(http, records)))
  })

  it.effect("pauses the turn after the call cap, so the client resends it", () => {
    const seen: Json[] = []
    const records = Ref.makeUnsafe<ReadonlyArray<Usage.RecordInput>>([])
    const http = bedrock(seen, [{ body: streamed([search("toolu_bdrk_1", "again")], "tool_use") }])
    return Effect.gen(function* () {
      const { text } = yield* send({ ...caller, stream: true }, member([]), Ref.makeUnsafe(0))
      expect(assemble(text).stop).toBe("pause_turn")
      expect(seen).toHaveLength(GatewayWebSearch.maximumCalls)
    }).pipe(Effect.provide(layer(http, records)))
  })

  it.effect("ends the stream with an error event when the Budget refuses a follow-up call", () => {
    const seen: Json[] = []
    const records = Ref.makeUnsafe<ReadonlyArray<Usage.RecordInput>>([])
    const http = bedrock(seen, [{ body: streamed([search("toolu_bdrk_1", "news")], "tool_use") }])
    return Effect.gen(function* () {
      const { text } = yield* send({ ...caller, stream: true }, member([]), Ref.makeUnsafe(0), "refuse")
      const last = events(text).at(-1)!
      expect(last.event).toBe("error")
      expect(seen).toHaveLength(1)
      expect(yield* Ref.get(records)).toHaveLength(1)
    }).pipe(Effect.provide(layer(http, records)))
  })

  it.effect("returns a refused first call with Bedrock's status", () => {
    const records = Ref.makeUnsafe<ReadonlyArray<Usage.RecordInput>>([])
    const refusal = new TextEncoder().encode(JSON.stringify({ message: "The provided model identifier is invalid." }))
    const http = bedrock([], [{ status: 400, body: refusal }])
    return Effect.gen(function* () {
      const { reply, text } = yield* send({ ...caller, stream: true }, member([]), Ref.makeUnsafe(0))
      expect(reply.status).toBe(400)
      expect(reply.headers["content-type"]).toBe("application/json")
      expect(JSON.parse(text)).toEqual(
        Bedrock.error(400, JSON.stringify({ message: "The provided model identifier is invalid." })),
      )
    }).pipe(Effect.provide(layer(http, records)))
  })
})
