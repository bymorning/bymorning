import { Provider } from "@bymorning/core/provider"
import { Model } from "@bymorning/core/model"
import * as ProviderSchema from "@bymorning/schema/provider"
import { Agent } from "@bymorning/schema/agent"
import { Model as ModelSchema } from "@bymorning/schema/model"
import { Session } from "@bymorning/schema/session"
import { NodeCrypto } from "@effect/platform-node"
import { TestLLM } from "@opencode/ai/testing"
import * as OpenAIChat from "@opencode/ai/protocols/openai-chat"
import { Auth } from "@opencode/ai/route"
import { configure } from "@opencode/ai/providers/openai-compatible"
import { configure as configureGoogle } from "@opencode/ai/providers/google"
import { StreamEvent } from "@opencode/ai"
import {
  AIError,
  AuthenticationError,
  HttpContext,
  InvalidRequestError,
  RateLimitError,
} from "@opencode/ai"
import { classifyProviderFailure } from "@opencode/ai/route"
import { Message, type LLMRequest } from "@opencode/ai"
import { ai, type AI } from "@opencode/ai/effect"
import { Effect, Layer, Stream } from "effect"
import { Headers } from "effect/http"
import { expect, test } from "vitest"
import { Database } from "../src/database.js"
import { providerSessionError } from "../src/session/provider-error.js"
import { Usage } from "../src/usage.js"

const modelRef = ModelSchema.Ref.make({ provider: ProviderSchema.DeepSeek, id: "deepseek-v4-pro" })
const context = {
  purpose: "assistant" as const,
  sessionID: Session.ID.make("00000000-0000-4000-8000-000000000001"),
  agent: Agent.ID.make("build"),
  requestedModel: modelRef,
  model: modelRef,
}
const http: import("@opencode/ai/route").HttpMiddleware = (request, handler) => handler(request)
const runtimeModel = (id: string) =>
  configure({ provider: "deepseek", baseURL: "https://api.deepseek.com", auth: Auth.none }).model(id)

test("normalizes five OpenAI Chat calls that reuse one provider index", async () => {
  const model = OpenAIChat.route
    .with({ endpoint: { baseURL: "https://openai.test/v1/" }, auth: Auth.none })
    .model({ id: "test" })
  const request = ai.request({ model, prompt: "run five tools" })
  const chunks = [
    ...Array.from({ length: 5 }, (_, value) => [
      {
        choices: [
          {
            index: 0,
            delta: {
              tool_calls: [
                {
                  index: 0,
                  id: `call_${value}`,
                  type: "function" as const,
                  function: { name: "lookup", arguments: '{"value":' },
                },
              ],
            },
          },
        ],
      },
      {
        choices: [
          {
            index: 0,
            delta: { tool_calls: [{ index: 0, type: "function" as const, function: { arguments: `${value}}` } }] },
          },
        ],
      },
    ]).flat(),
    { choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }] },
  ]
  const result = await Effect.runPromise(
    Effect.reduce(
      chunks,
      () => [OpenAIChat.protocol.stream.initial(request), [] as ReadonlyArray<StreamEvent>] as const,
      ([state, emitted], chunk) =>
        OpenAIChat.protocol.stream
          .step(state, chunk)
          .pipe(Effect.map(([next, events]) => [next, [...emitted, ...events]] as const)),
    ),
  )

  const halted = OpenAIChat.protocol.stream.onHalt?.(result[0])
  const events = [...result[1], ...(halted === undefined ? [] : await Effect.runPromise(halted))]
  expect(events.filter((event) => event.type === "tool-call")).toEqual(
    Array.from({ length: 5 }, (_, value) =>
      StreamEvent.toolCall({ id: `call_${value}`, name: "lookup", input: { value } }),
    ),
  )
})

test("fails unknown Providers before execution", async () => {
  const provider = ProviderSchema.Name.make("missing")
  const error = await Effect.runPromise(
    Provider.Service.use((providers) => providers.get(provider)).pipe(Effect.provide(Provider.layer), Effect.flip),
  )
  expect(error).toEqual(new Provider.NotFoundError({ provider }))
})

test("constructs the physical Bymorning model and owns streaming", async () => {
  const requests: LLMRequest[] = []
  const client: Pick<AI.Interface, "stream"> = {
    stream: (request) => {
      requests.push(request)
      return Stream.make(StreamEvent.textDelta({ id: "text", text: "hello" }))
    },
  }
  const result = await Effect.runPromise(
    Effect.gen(function* () {
      const models = yield* Model.Service
      const providers = yield* Provider.Service
      const selected = yield* models.get({ provider: ProviderSchema.DeepSeek, id: "deepseek-v4-pro" })
      return yield* providers
        .stream({
          context,
          http,
          selection: selected,
          runtimeModel: runtimeModel(selected.info.apiID),
          authentication: http,
          messages: [Message.user("prompt")],
        })
        .pipe(Stream.runCollect)
    }).pipe(Effect.provide(Layer.merge(Model.layer, Provider.layerWith(client)))),
  )

  // Provider frames the call as one step around the protocol events.
  expect(Array.from(result, (event) => event.type)).toEqual(["step-start", "text-delta"])
  expect(requests).toHaveLength(1)
  expect(requests[0]?.model).toMatchObject({ id: "deepseek-v4-pro", provider: "deepseek" })
  const route = requests[0]?.model.route
  if (route === undefined) throw new Error("request model has no route")
  const headers = await Effect.runPromise(
    route.auth.apply({
      request: {},
      method: "POST",
      url: "https://api.deepseek.com/chat/completions",
      body: "{}",
      headers: Headers.empty,
    }),
  )
  expect(headers).toEqual({})
})

test("preserves provider context overflow classification", async () => {
  const client: Pick<AI.Interface, "stream"> = {
    stream: () =>
      Stream.fail(
        new AIError({
          reason: new InvalidRequestError({ message: "maximum context length exceeded", classification: "context-overflow" }),
        }),
      ),
  }
  const error = await Effect.runPromise(
    Effect.gen(function* () {
      const models = yield* Model.Service
      const providers = yield* Provider.Service
      const model = yield* models.get({ provider: ProviderSchema.DeepSeek, id: "deepseek-v4-pro" })
      return yield* providers
        .stream({
          context,
          http,
          selection: model,
          runtimeModel: runtimeModel(model.info.apiID),
          authentication: http,
          messages: [Message.user("prompt")],
        })
        .pipe(Stream.runDrain)
    }).pipe(Effect.provide(Layer.merge(Model.layer, Provider.layerWith(client))), Effect.flip),
  )
  expect(error).toBeInstanceOf(Provider.ContextOverflowError)
})

test("surfaces provider errors raised on the stream", async () => {
  const client: Pick<AI.Interface, "stream"> = {
    stream: () =>
      Stream.fail(
        new AIError({ reason: new InvalidRequestError({ message: "payload rejected", classification: "payload-too-large" }) }),
      ),
  }
  const error = await Effect.runPromise(
    Effect.gen(function* () {
      const models = yield* Model.Service
      const providers = yield* Provider.Service
      const model = yield* models.get(modelRef)
      return yield* providers
        .stream({
          context,
          http,
          selection: model,
          runtimeModel: runtimeModel(model.info.apiID),
          authentication: http,
          messages: [Message.user("prompt")],
        })
        .pipe(Stream.runDrain)
    }).pipe(Effect.provide(Layer.merge(Model.layer, Provider.layerWith(client))), Effect.flip),
  )

  expect(error).toMatchObject({ message: "payload rejected", category: "invalid-request" })
})

test("restores unknown only for implicit OpenAI Chat finishes", async () => {
  const streams: Array<ReadonlyArray<StreamEvent>> = [
    [StreamEvent.finish({ reason: "stop" })],
    [StreamEvent.stepFinish({ index: 0, reason: "stop", raw: "stop" })],
    [StreamEvent.finish({ reason: "stop" })],
  ]
  const client: Pick<AI.Interface, "stream"> = {
    stream: () => Stream.fromIterable(streams.shift() ?? []),
  }
  const results = await Effect.runPromise(
    Effect.gen(function* () {
      const models = yield* Model.Service
      const providers = yield* Provider.Service
      const selection = yield* models.get(modelRef)
      const stream = (runtimeModel: Parameters<typeof providers.stream>[0]["runtimeModel"]) =>
        providers.stream({
          context,
          http,
          selection,
          runtimeModel,
          authentication: http,
          messages: [Message.user("prompt")],
        }).pipe(Stream.runCollect)
      return yield* Effect.all([
        stream(runtimeModel("deepseek-v4-pro")),
        stream(runtimeModel("deepseek-v4-pro")),
        stream(configureGoogle({ baseURL: "https://google.test", auth: Auth.none }).model("gemini-test")),
      ], { concurrency: 1 })
    }).pipe(Effect.provide(Layer.merge(Model.layer, Provider.layerWith(client)))),
  )

  // The synthesized step-finish carries the same normalized reason as its finish.
  expect(Array.from(results[0])).toMatchObject([
    { type: "step-start", index: 0 },
    { type: "step-finish", index: 0, reason: "unknown" },
    { type: "finish", reason: "unknown" },
  ])
  // A stream that frames its own steps passes through unchanged.
  expect(Array.from(results[1])).toMatchObject([{ type: "step-finish", reason: "stop", raw: "stop" }])
  expect(Array.from(results[2]).at(-1)).toMatchObject({ type: "finish", reason: "stop" })
})

test("preserves classified AI failures for the Session retry policy", async () => {
  const failure = new AIError({
    reason: new RateLimitError({ message: "limited", retryAfterMs: 5_000 }),
  })
  const error = await Effect.runPromise(
    TestLLM.Test.use((llm) =>
      Effect.gen(function* () {
        yield* llm.push(Stream.fail(failure))
        const models = yield* Model.Service
        const providers = yield* Provider.Service
        const model = yield* models.get(modelRef)
        return yield* providers
          .stream({
            context,
            http,
            selection: model,
            runtimeModel: runtimeModel(model.info.apiID),
            authentication: http,
            messages: [Message.user("prompt")],
          })
          .pipe(Stream.runDrain)
      }).pipe(Effect.provide(Layer.merge(Model.layer, Provider.layerWith(llm))), Effect.flip),
    ).pipe(Effect.provide(TestLLM.testLayer())),
  )

  expect(error).toEqual(
    new Provider.FailureError({
      cause: failure,
      message: "limited",
      category: "rate-limit",
      provider: "deepseek",
      model: "deepseek-v4-pro",
    }),
  )
})

const bedrockQuota = "Too many tokens per day, please wait before trying again."
const classified = (input: Parameters<typeof classifyProviderFailure>[0]) => {
  const reason = classifyProviderFailure(input)
  return { tag: reason._tag, classification: "classification" in reason ? reason.classification : undefined }
}

test("classifies a Bedrock token quota as a rate limit, not a context overflow", () => {
  // Non-streaming Converse: HTTP 429 with a message-only body.
  expect(
    classified({ message: bedrockQuota, status: 429, rawBody: JSON.stringify({ message: bedrockQuota }) }),
  ).toEqual({ tag: "RateLimit", classification: undefined })
  // Streaming Converse: an exception event on an open stream, with no HTTP status.
  expect(
    classified({
      message: bedrockQuota,
      rawBody: JSON.stringify({ exception: { type: "throttlingException", details: { message: bedrockQuota } } }),
    }),
  ).toEqual({ tag: "RateLimit", classification: undefined })
  // The exception name alone, in a client-error status.
  expect(classified({ message: `ThrottlingException: ${bedrockQuota}`, status: 400 })).toEqual({
    tag: "RateLimit",
    classification: undefined,
  })
})

test("still classifies real context overflows, including one worded like a throttle", () => {
  expect(
    classified({
      message: "Input is too long for requested model.",
      status: 400,
      rawBody: JSON.stringify({ message: "Input is too long for requested model." }),
    }),
  ).toEqual({ tag: "InvalidRequest", classification: "context-overflow" })
  expect(classified({ message: "prompt is too long: 250000 tokens > 200000 maximum", status: 400 })).toEqual({
    tag: "InvalidRequest",
    classification: "context-overflow",
  })
  // An explicit overflow code wins over wording that looks like a throttle.
  expect(
    classified({
      message: "Too many tokens",
      status: 429,
      rawBody: JSON.stringify({ error: { code: "context_length_exceeded" } }),
    }),
  ).toEqual({ tag: "InvalidRequest", classification: "context-overflow" })
})

test("a Bedrock token quota reaches the Session as a rate limit with the provider's message", async () => {
  const failure = new AIError({
    reason: classifyProviderFailure({
      message: bedrockQuota,
      status: 429,
      rawBody: JSON.stringify({ message: bedrockQuota }),
    }),
  })
  const client: Pick<AI.Interface, "stream"> = {
    stream: () => Stream.fail(failure),
  }
  const error = await Effect.runPromise(
    Effect.gen(function* () {
      const models = yield* Model.Service
      const providers = yield* Provider.Service
      const model = yield* models.get(modelRef)
      return yield* providers
        .stream({
          context,
          http,
          selection: model,
          runtimeModel: runtimeModel(model.info.apiID),
          authentication: http,
          messages: [Message.user("prompt")],
        })
        .pipe(Stream.runDrain)
    }).pipe(Effect.provide(Layer.merge(Model.layer, Provider.layerWith(client))), Effect.flip),
  )

  // Not a ContextOverflowError, so the runner does not compact the conversation and retry.
  expect(error).toBeInstanceOf(Provider.FailureError)
  if (!(error instanceof Provider.FailureError)) throw error
  expect(error.category).toBe("rate-limit")
  expect(providerSessionError(error).message).toBe(`Deepseek: rate limit exceeded: ${bedrockQuota}`)
})

test("preserves redacted HTTP provider failure details with a local body cap", async () => {
  const responseBody = JSON.stringify({
    error: { message: "Invalid API key", api_key: "<redacted>" },
    padding: "x".repeat(20_000),
  })
  const failure = new AIError({
    reason: new AuthenticationError({
      message: "Provider request failed with HTTP 401",
      body: responseBody,
      http: new HttpContext({
        url: "https://provider.test",
        status: 401,
        headers: { "x-request-id": "req_123" },
      }),
    }),
  })
  const client: Pick<AI.Interface, "stream"> = {
    stream: () => Stream.fail(failure),
  }
  const error = await Effect.runPromise(
    Effect.gen(function* () {
      const models = yield* Model.Service
      const providers = yield* Provider.Service
      const model = yield* models.get(modelRef)
      return yield* providers
        .stream({
          context,
          http,
          selection: model,
          runtimeModel: runtimeModel(model.info.apiID),
          authentication: http,
          messages: [Message.user("prompt")],
        })
        .pipe(Stream.runDrain)
    }).pipe(Effect.provide(Layer.merge(Model.layer, Provider.layerWith(client))), Effect.flip),
  )

  expect(error).toMatchObject({
    _tag: "Provider.FailureError",
    message: "Invalid API key",
    category: "auth",
    status: 401,
    provider: "deepseek",
    model: "deepseek-v4-pro",
    requestID: "req_123",
    bodyTruncated: true,
  })
  if (!(error instanceof Provider.FailureError)) throw new Error("Expected Provider failure")
  expect(error.responseBody).toHaveLength(16_384)
  expect(error.responseBody).toContain('"api_key":"<redacted>"')
})

test("persists one session usage observation before forwarding a provider Step finish", async () => {
  const records: Array<Record<string, unknown>> = []
  const client: Pick<AI.Interface, "stream"> = {
    stream: () =>
      Stream.make(
        StreamEvent.stepFinish({
          index: 0,
          reason: "content-filter",
          usage: { inputTokens: 10, nonCachedInputTokens: 8, outputTokens: 3 },
        }),
      ),
  }
  const database = Layer.succeed(Database.Service, Database.Service.of({
    use: ((_label: string, operation: (database: unknown) => Effect.Effect<unknown>) => operation({
      select: () => ({ from: () => ({ where: () => ({ limit: () => Effect.succeed([{ workspaceID: "wrk_provider", userID: "usr_provider" }]) }) }) }),
      insert: () => ({ values: (value: Record<string, unknown>) => Effect.sync(() => records.push(value)) }),
    })) as unknown as Database.Interface["use"],
    transact: (effect) => effect,
    transactRoot: (effect) => effect,
    afterCommit: Effect.asVoid,
  }))
  const events = await Effect.runPromise(
    Effect.gen(function* () {
      const models = yield* Model.Service
      const providers = yield* Provider.Service
      const selected = yield* models.get(modelRef)
      return yield* providers
        .stream({
          context,
          http,
          selection: selected,
          runtimeModel: runtimeModel(selected.info.apiID),
          authentication: http,
          messages: [Message.user("prompt")],
        })
        .pipe(Stream.runCollect)
    }).pipe(
      Effect.provide(
        Layer.merge(
          Model.layer,
          Usage.providerLayer.pipe(
            Layer.provideMerge(Layer.mergeAll(Provider.layerWith(client), database, NodeCrypto.layer)),
          ),
        ),
      ),
    ),
  )

  expect(events).toHaveLength(1)
  expect(records).toEqual([
    expect.objectContaining({
      sessionID: context.sessionID,
      model: modelRef.id,
      input: 8,
      output: 3,
    }),
  ])
})
