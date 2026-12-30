import { NodeCrypto } from "@effect/platform-node"
import { describe, expect, it } from "@effect/vitest"
import type { ModelResolver } from "@bymorning/core/model-resolver"
import { Plugin } from "@bymorning/core/plugin"
import { Usage } from "@bymorning/core/usage"
import { Model as ModelSchema } from "@bymorning/schema/model"
import { Provider as ProviderSchema } from "@bymorning/schema/provider"
import { User } from "@bymorning/schema/user"
import { Workspace } from "@bymorning/schema/workspace"
import type { HttpMiddleware } from "@opencode/ai/route"
import { EventStreamCodec } from "@smithy/eventstream-codec"
import { Effect, Layer, Ref, Stream } from "effect"
import { Headers, HttpClient, type HttpClientRequest, HttpClientResponse } from "effect/http"
import { Bedrock } from "../../src/llm-gateway/bedrock.js"
import { Exchange } from "../../src/llm-gateway/exchange.js"
import * as Output from "../../src/llm-gateway/translation/output.js"

const apiID = "us-gov.anthropic.claude-sonnet-5-5"
const baseURL = "https://bedrock-runtime.us-gov-west-1.amazonaws.com"

describe("Bedrock InvokeModel request", () => {
  it("keeps Claude request fields and moves the version and supported betas into the body", () => {
    const signed = { type: "thinking", thinking: "", signature: "opaque-signature" }
    const prepared = Bedrock.prepare(
      {
        model: "claude-sonnet",
        stream: true,
        max_tokens: 64_000,
        metadata: { user_id: "user" },
        thinking: { type: "adaptive", display: "summarized" },
        output_config: { effort: "high" },
        system: [{ type: "text", text: "You are terse.", cache_control: { type: "ephemeral", ttl: "1h" } }],
        messages: [
          { role: "user", content: "Look this up." },
          { role: "assistant", content: [signed, { type: "redacted_thinking", data: "redacted" }] },
          { role: "user", content: "Again." },
        ],
        tools: [
          { name: "read", input_schema: { type: "object" } },
          { type: "web_search_20260318", name: "web_search" },
        ],
        anthropic_beta: ["context-management-2025-06-27"],
        fallbacks: "default",
      },
      "claude-code-20250219, interleaved-thinking-2025-05-14",
    )
    expect(prepared.body).toEqual({
      anthropic_version: "bedrock-2023-05-31",
      max_tokens: 64_000,
      metadata: { user_id: "user" },
      thinking: { type: "adaptive", display: "summarized" },
      output_config: { effort: "high" },
      system: [{ type: "text", text: "You are terse.", cache_control: { type: "ephemeral", ttl: "1h" } }],
      messages: [
        { role: "user", content: "Look this up." },
        { role: "assistant", content: [signed, { type: "redacted_thinking", data: "redacted" }] },
        { role: "user", content: "Again." },
      ],
      tools: [{ name: "read", input_schema: { type: "object" } }],
      anthropic_beta: ["interleaved-thinking-2025-05-14", "context-management-2025-06-27"],
    })
    expect(prepared.dropped).toEqual(["fallbacks", "tools.web_search", "anthropic-beta.claude-code-20250219"])
  })

  it("places automatic caching on the last block, and drops it when no breakpoint is left", () => {
    const placed = Bedrock.prepare(
      { max_tokens: 10, cache_control: { type: "ephemeral" }, messages: [{ role: "user", content: "hi" }] },
      undefined,
    )
    expect(placed.body.messages).toEqual([
      { role: "user", content: [{ type: "text", text: "hi", cache_control: { type: "ephemeral" } }] },
    ])
    expect(placed.dropped).toEqual([])

    const marked = { type: "text", text: "s", cache_control: { type: "ephemeral" } }
    const full = Bedrock.prepare(
      {
        max_tokens: 10,
        cache_control: { type: "ephemeral" },
        system: [marked, marked, marked, marked],
        messages: [{ role: "user", content: "hi" }],
      },
      undefined,
    )
    expect(full.body.messages).toEqual([{ role: "user", content: "hi" }])
    expect(full.dropped).toEqual(["cache_control"])
  })

  it("drops the fields of a beta it drops, which Bedrock refuses without the beta", () => {
    const prepared = Bedrock.prepare(
      {
        ...{ model: "claude-sonnet", max_tokens: 100 },
        speed: "fast",
        safeguards: { level: "standard" },
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: "hi" },
              { type: "tool_addition", tools: [{ name: "lookup" }] },
            ],
          },
        ],
      },
      "fast-mode-2026-02-01,dangerous-tool-use-2026-09-03,inline-tools-2026-09-15",
    )
    expect(prepared.body).not.toHaveProperty("speed")
    expect(prepared.body).not.toHaveProperty("safeguards")
    expect(prepared.body).not.toHaveProperty("anthropic_beta")
    expect(prepared.body.messages).toEqual([{ role: "user", content: [{ type: "text", text: "hi" }] }])
    expect(prepared.dropped).toEqual(
      expect.arrayContaining([
        "speed",
        "safeguards",
        "messages.tool_addition",
        "anthropic-beta.inline-tools-2026-09-15",
      ]),
    )
    // Only the block types the request carried are named.
    expect(prepared.dropped).not.toContain("messages.tool_removal")
  })

  it("names dropped caller values without characters a reply header cannot carry", () => {
    const prepared = Bedrock.prepare(
      {
        max_tokens: 10,
        messages: [{ role: "user", content: "hi" }],
        tools: [{ type: "web_search_20260318", name: "search\r\nset-cookie: a" }],
        anthropic_beta: ["unknown, beta\n"],
      },
      undefined,
    )
    expect(prepared.dropped).toEqual(["tools.search__set-cookie:_a", "anthropic-beta.unknown__beta"])
  })

  it("removes the tool choice when every tool was a server tool", () => {
    const prepared = Bedrock.prepare(
      {
        max_tokens: 10,
        messages: [{ role: "user", content: "hi" }],
        tools: [{ type: "web_fetch_20260318", name: "web_fetch" }],
        tool_choice: { type: "auto" },
      },
      undefined,
    )
    expect(prepared.body).not.toHaveProperty("tools")
    expect(prepared.body).not.toHaveProperty("tool_choice")
  })
})

const codec = new EventStreamCodec(
  (bytes) => new TextDecoder().decode(bytes),
  (text) => new TextEncoder().encode(text),
)
const header = (value: string) => ({ type: "string" as const, value })
/** One Bedrock `chunk` frame carrying an Anthropic event, as InvokeModel streams it. */
const chunk = (event: object) =>
  codec.encode({
    headers: {
      ":message-type": header("event"),
      ":event-type": header("chunk"),
      ":content-type": header("application/json"),
    },
    body: new TextEncoder().encode(JSON.stringify({ bytes: btoa(JSON.stringify(event)) })),
  })
const exception = (name: string, message: string) =>
  codec.encode({
    headers: { ":message-type": header("exception"), ":exception-type": header(name) },
    body: new TextEncoder().encode(JSON.stringify({ message })),
  })

const bymorning = ProviderSchema.Name.make("bymorning")
const model = ModelSchema.Info.make({
  id: "claude-sonnet-5-5",
  provider: bymorning,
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

const unused = (..._input: ReadonlyArray<unknown>) => Effect.die("unused")
const recordingUsage = (records: Ref.Ref<ReadonlyArray<Usage.RecordInput>>) =>
  Usage.Service.of({
    record: (input) => Ref.update(records, (current) => [...current, input]).pipe(Effect.as({ cost: 3 })),
    spend: unused,
    list: unused,
    records: unused,
    overview: unused,
    leaderboard: unused,
  })

/** Bedrock replying with `body` split into `cuts`-sized pieces; the request it received is kept in `seen`. */
const bedrock = (
  seen: Array<HttpClientRequest.HttpClientRequest>,
  status: number,
  body: Uint8Array,
  contentType: string,
  cuts = body.length,
) =>
  HttpClient.make((request) =>
    Effect.sync(() => {
      seen.push(request)
      return HttpClientResponse.fromWeb(
        request,
        new Response(
          new ReadableStream({
            start(controller) {
              for (let offset = 0; offset < body.length; offset += cuts)
                controller.enqueue(body.subarray(offset, offset + cuts))
              controller.close()
            },
          }),
          { status, headers: { "content-type": contentType } },
        ),
      )
    }),
  )

const layer = (http: HttpClient.HttpClient, records: Ref.Ref<ReadonlyArray<Usage.RecordInput>>) =>
  Layer.mergeAll(
    Exchange.layer.pipe(Layer.provide(Layer.mergeAll(Layer.succeed(HttpClient.HttpClient, http), NodeCrypto.layer))),
    Layer.succeed(Usage.Service, recordingUsage(records)),
    Plugin.Hooks.layer,
  )

/** The resolved destination fields the InvokeModel exchange reads: model, endpoint and request signing. */
const destination = {
  selection: { info: model },
  runtimeModel: { route: { endpoint: { baseURL } } },
  authentication: ((request, handler) => handler(request)) satisfies HttpMiddleware,
} as unknown as ModelResolver.Resolved

const mantle = "https://bedrock-mantle.us-gov-west-1.api.aws"

const send = (
  stream: boolean,
  body: Record<string, unknown>,
  headers: Headers.Input = {},
  transport: ModelResolver.ClaudeTransport = "invoke",
) =>
  Effect.gen(function* () {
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
    const exchange = yield* Exchange.Service
    const reply = yield* exchange.bedrock({
      request: { protocol: "anthropic-messages", model: "claude-sonnet", stream, body },
      headers: Headers.fromInput(headers),
      destination,
      workspaceID,
      principal: { type: "user", userID: User.ID.create() },
      endpointID: "bedrock/claude",
      publicModel: "claude-sonnet",
      requestID: "request",
      invocation,
      settle: () => Effect.void,
      metadata: { bymorning_request_id: "request" },
      transport,
      mantle,
    })
    const text = Array.from(yield* Stream.runCollect(reply.body), (part) => new TextDecoder().decode(part)).join("")
    return { reply, text }
  })

const caller = { model: "claude-sonnet", max_tokens: 100, messages: [{ role: "user", content: "hi" }] }

describe("Bedrock InvokeModel exchange", () => {
  it.effect("ends the stream with an Anthropic error event when Bedrock throttles mid-stream", () => {
    const records = Ref.makeUnsafe<ReadonlyArray<Usage.RecordInput>>([])
    const first = chunk({ type: "message_start", message: { id: "msg", usage: { input_tokens: 1 } } })
    const failure = exception("throttlingException", "Too many tokens, please wait")
    const body = new Uint8Array(first.length + failure.length)
    body.set(first)
    body.set(failure, first.length)
    return Effect.gen(function* () {
      const { text } = yield* send(true, { ...caller, stream: true })
      expect(text).toContain(
        'event: error\ndata: {"type":"error","error":{"type":"rate_limit_error","message":"Too many tokens, please wait"}}\n\n',
      )
    }).pipe(Effect.provide(layer(bedrock([], 200, body, "application/vnd.amazon.eventstream"), records)))
  })

  it.effect("returns a Bedrock refusal to the caller as an Anthropic error with the same status", () => {
    const records = Ref.makeUnsafe<ReadonlyArray<Usage.RecordInput>>([])
    const refusal = new TextEncoder().encode(JSON.stringify({ message: "The provided model identifier is invalid." }))
    return Effect.gen(function* () {
      const { reply, text } = yield* send(false, caller)
      expect(reply.status).toBe(400)
      expect(JSON.parse(text)).toEqual({
        type: "error",
        error: { type: "invalid_request_error", message: "The provided model identifier is invalid." },
      })
      expect(yield* Ref.get(records)).toEqual([])
    }).pipe(Effect.provide(layer(bedrock([], 400, refusal, "application/json"), records)))
  })
})

describe("Bedrock Mantle exchange", () => {
  const claudeCode = {
    model: "claude-sonnet",
    max_tokens: 100,
    stream: true,
    thinking: { type: "adaptive" },
    context_management: { edits: [{ type: "clear_thinking_20251015" }] },
    system: [{ type: "text", text: "You are Claude Code.", cache_control: { type: "ephemeral", ttl: "1h" } }],
    messages: [
      { role: "user", content: "hi" },
      {
        role: "assistant",
        content: [
          { type: "thinking", thinking: "", signature: "signed" },
          { type: "text", text: "hello" },
        ],
      },
      { role: "system", content: "Stay brief." },
      { role: "user", content: [{ type: "text", text: "again", cache_control: { type: "ephemeral" } }] },
    ],
  }
  const events = [
    'event: message_start\ndata: {"type":"message_start","message":{"id":"msg","usage":{"input_tokens":3,"cache_read_input_tokens":40,"output_tokens":1}}}\n\n',
    'event: content_block_delta\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"signature_delta","signature":"next"}}\n\n',
    'event: message_delta\ndata: {"type":"message_delta","delta":{"stop_reason":"end_turn"},"usage":{"output_tokens":5}}\n\n',
    'event: message_stop\ndata: {"type":"message_stop"}\n\n',
  ].join("")

  it.effect("sends the caller's body to Mantle with the foundation model, and relays the reply unchanged", () => {
    const records = Ref.makeUnsafe<ReadonlyArray<Usage.RecordInput>>([])
    const seen: Array<HttpClientRequest.HttpClientRequest> = []
    return Effect.gen(function* () {
      const { reply, text } = yield* send(
        true,
        claudeCode,
        {
          "anthropic-version": "2023-06-01",
          "anthropic-beta": "interleaved-thinking-2025-05-14,fast-mode-2026-02-01",
          authorization: "Bearer caller-key",
          "x-api-key": "caller-key",
          cookie: "session=caller",
          "user-agent": "claude-cli/2.1",
        },
        "mantle",
      )
      const request = seen[0]!
      expect(request.url).toBe(`${mantle}/anthropic/v1/messages`)
      expect(request.headers).toMatchObject({
        "anthropic-version": "2023-06-01",
        "anthropic-beta": "interleaved-thinking-2025-05-14,fast-mode-2026-02-01",
        "content-type": "application/json",
      })
      // The caller's own credentials and client headers never reach AWS.
      for (const name of ["authorization", "x-api-key", "cookie", "user-agent"])
        expect(request.headers).not.toHaveProperty(name)
      const body =
        request.body._tag === "Uint8Array" ? JSON.parse(new TextDecoder().decode(request.body.body)) : undefined
      expect(body).toEqual({ ...claudeCode, model: "anthropic.claude-sonnet-5-5" })
      expect(reply.status).toBe(200)
      expect(reply.headers["content-type"]).toBe("text/event-stream")
      expect(reply.headers["x-bymorning-upstream-model-id"]).toBe("anthropic.claude-sonnet-5-5")
      expect(text).toBe(events)
      const recorded = yield* Ref.get(records)
      expect(recorded.map((record) => record.tokens)).toEqual([
        { input: 3, output: 5, reasoning: 0, cacheRead: 40, cacheWrite: 0 },
      ])
      // The Usage row names the model Mantle was sent, like the reply header.
      expect(recorded[0]?.upstreamModel).toBe("anthropic.claude-sonnet-5-5")
    }).pipe(
      Effect.provide(layer(bedrock(seen, 200, new TextEncoder().encode(events), "text/event-stream", 7), records)),
    )
  })

  it.effect("returns Mantle's own Anthropic error unchanged, naming the refused beta", () => {
    const records = Ref.makeUnsafe<ReadonlyArray<Usage.RecordInput>>([])
    const refusal = {
      type: "error",
      error: {
        type: "invalid_request_error",
        message: "Unexpected value(s) `advisor-tool-2026-03-01` for the `anthropic-beta` header.",
      },
    }
    return Effect.gen(function* () {
      const { reply, text } = yield* send(false, caller, { "anthropic-beta": "advisor-tool-2026-03-01" }, "mantle")
      expect(reply.status).toBe(400)
      expect(JSON.parse(text)).toEqual(refusal)
      expect(yield* Ref.get(records)).toEqual([])
    }).pipe(
      Effect.provide(
        layer(bedrock([], 400, new TextEncoder().encode(JSON.stringify(refusal)), "application/json"), records),
      ),
    )
  })
})

describe("Translated replies with signed thinking", () => {
  it.effect("give OpenAI callers the reasoning text instead of failing", () =>
    Effect.gen(function* () {
      const chat = Output.make("openai-chat", "model", "request", 0)
      const frames = yield* chat.push({
        type: "reasoning-delta",
        id: "thought",
        text: "Checking",
        providerMetadata: { bedrock: { signature: "opaque" } },
      })
      expect(frames.map((frame) => new TextDecoder().decode(frame)).join("")).toContain(
        '"reasoning_content":"Checking"',
      )
    }),
  )
})
