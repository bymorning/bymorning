import { Account } from "@bymorning/schema/account"
import { Agent } from "@bymorning/schema/agent"
import { Model } from "@bymorning/schema/model"
import { ModelError, type SessionInput } from "@bymorning/schema/plugin-model"
import { Provider as ProviderSchema } from "@bymorning/schema/provider"
import { Session } from "@bymorning/schema/session"
import { User } from "@bymorning/schema/user"
import { Workspace } from "@bymorning/schema/workspace"
import { UserActor } from "@bymorning/schema/actor"
import { NodeCrypto } from "@effect/platform-node"
import { describe, expect, it } from "@effect/vitest"
import { Auth } from "@opencode/ai/route"
import { configure } from "@opencode/ai/providers/openai-compatible"
import { configure as bedrock } from "@opencode/ai/providers/amazon-bedrock"
import type { StreamEvent } from "@opencode/ai"
import { Deferred, Effect, Fiber, Layer, Ref, Stream } from "effect"
import { Actor } from "../src/actor.js"
import { Budget } from "../src/budget.js"
import { Database } from "../src/database.js"
import { Plugin } from "../src/plugin.js"
import { Provider } from "../src/provider.js"
import { Usage } from "../src/usage.js"
import { Service as UserService } from "../src/user.js"

const bymorning = ProviderSchema.Name.make("bymorning")

const workspaceID = Workspace.ID.create()
const accountID = Account.ID.create()
const userID = User.ID.create()
const actor = new UserActor({ type: "user", properties: { workspaceID, accountID, userID, role: "admin" } })
const model = Model.Info.make({
  id: "model", provider: bymorning, apiID: "upstream", name: "Test", description: "",
  status: "active", releaseDate: "2026-01-01", lastUpdated: "2026-01-01", openWeights: false,
  capabilities: { temperature: true, reasoning: false, attachment: false, tools: false, input: [], output: [] },
  variants: [], limit: { context: 1000, output: 100 }, cost: { cache: {} },
})
const ref = Model.Ref.make({ provider: model.provider, id: model.id })
const input: Provider.StreamInput = {
  context: { sessionID: Session.ID.make("00000000-0000-4000-8000-000000000001"), model: ref, requestedModel: ref, purpose: "assistant", agent: Agent.ID.make("build") },
  selection: { info: model, format: "oa-compat", package: "@opencode/ai/providers/openai-compatible", options: {}, settings: {} },
  runtimeModel: configure({ provider: "bymorning", baseURL: "https://example.test/v1", auth: Auth.none }).model("upstream"),
  messages: [], authentication: (request, handler) => handler(request), http: (request, handler) => handler(request),
}

const fixture = (
  source: Stream.Stream<StreamEvent, Provider.FailureError>,
  refusal?: ModelError,
  email?: string,
) =>
  Effect.gen(function* () {
    const events = yield* Ref.make<ReadonlyArray<SessionInput>>([])
    const calls = yield* Ref.make<ReadonlyArray<string>>([])
    const started = yield* Deferred.make<void>()
    const sent = yield* Ref.make<ReadonlyArray<Provider.StreamInput>>([])
    const emailReads = yield* Ref.make(0)
    const add = (value: string) => Ref.update(calls, (items) => [...items, value])
    const hooks = Layer.effect(Plugin.Hooks.Service, Effect.gen(function* () {
      const hooks = yield* Plugin.Hooks.Service
      yield* hooks.register("session", "model.invoke", (event) => Effect.gen(function* () {
        expect(Object.isFrozen(event.model)).toBe(true)
        yield* Ref.update(events, (items) => [...items, event])
        event.onClose(add("close"))
        event.onUsage(() => add("usage"))
        if (refusal) return yield* refusal
      }))
      return hooks
    })).pipe(Layer.provide(Plugin.Hooks.layer))
    const layer = Usage.sessionProviderLayer.pipe(Layer.provide(Layer.mergeAll(
      hooks,
      NodeCrypto.layer,
      Layer.succeed(Provider.Service, Provider.Service.of({
        get: () => Effect.die("unused"), list: Effect.succeed([]),
        stream: (input) =>
          Stream.unwrap(
            Ref.update(sent, (items) => [...items, input]).pipe(
              Effect.andThen(add("provider")),
              Effect.andThen(Deferred.succeed(started, undefined)),
              Effect.as(source),
            ),
          ),
      })),
      // These cases never observe usage; only the Bedrock attribution reads the account email.
      Layer.mock(Database.Service, {
        use: ((name: string) =>
          name === "Usage.accountEmail" && email !== undefined
            ? Ref.update(emailReads, (count) => count + 1).pipe(Effect.as([{ email }]))
            : Effect.die("Unexpected persistence")) as Database.Interface["use"],
      }),
      // These cases never exhaust or persist spend. Any Budget store access is an unexpected path.
      Layer.succeed(
        Budget.Service,
        Budget.Service.of({
          reserve: () => Effect.succeed({ settle: () => Effect.void }),
          limit: () => Effect.void,
          status: () => Effect.succeed([]),
        }),
      ),
      Layer.succeed(Actor.Binding.Service, { workspaceID, accountID, userID, role: "admin" as const }),
      Layer.mock(UserService, { select: () => Effect.succeed(actor) }),
    )))
    return { events, calls, started, sent, emailReads, layer }
  })

describe("Usage.sessionProviderLayer", () => {
  it.effect("admits every purpose with final selection and a distinct physical-attempt ID", () => Effect.gen(function* () {
    const current = yield* fixture(Stream.empty)
    yield* Effect.gen(function* () {
      const provider = yield* Provider.Service
      for (const purpose of ["assistant", "generate", "title", "compaction"] as const)
        yield* provider.stream({ ...input, context: { ...input.context, purpose } }).pipe(Stream.runDrain)
    }).pipe(Effect.provide(current.layer))
    const events = yield* Ref.get(current.events)
    expect(events.map((event) => event.purpose)).toEqual(["assistant", "generate", "title", "compaction"])
    expect(new Set(events.map((event) => event.id)).size).toBe(4)
    expect(events).toEqual(expect.arrayContaining([expect.objectContaining({ workspaceID, model: ref, publicModel: "bymorning/model", stream: true })]))
    expect(yield* Ref.get(current.calls)).toEqual(["provider", "close", "provider", "close", "provider", "close", "provider", "close"])
  }))

  it.effect("sends Bedrock Converse request metadata that names the attempt, member and Session", () => Effect.gen(function* () {
    const current = yield* fixture(Stream.empty, undefined, "member@example.com")
    const converse = { ...input, runtimeModel: bedrock({ region: "us-east-1", apiKey: "fixture" }).model("anthropic.claude-sonnet-5") }
    yield* Effect.gen(function* () {
      const provider = yield* Provider.Service
      yield* provider.stream(converse).pipe(Stream.runDrain)
      yield* provider.stream(input).pipe(Stream.runDrain)
      yield* provider.stream(converse).pipe(Stream.runDrain)
    }).pipe(Effect.provide(current.layer))
    const [event] = yield* Ref.get(current.events)
    const [bedrockCall, otherCall, laterCall] = yield* Ref.get(current.sent)
    // The email is read once for the member graph, not on every Session step.
    expect(yield* Ref.get(current.emailReads)).toBe(1)
    expect((laterCall?.providerOptions as { requestMetadata?: Record<string, string> } | undefined)?.requestMetadata?.bymorning_email).toBe("member@example.com")
    expect(bedrockCall?.providerOptions).toEqual({
      requestMetadata: {
        bymorning_request_id: event?.id,
        bymorning_workspace: workspaceID,
        bymorning_principal: `user:${userID}`,
        bymorning_email: "member@example.com",
        bymorning_session: input.context.sessionID,
      },
    })
    // Other Providers take no request metadata.
    expect(otherCall?.providerOptions).toBeUndefined()
  }))

  it.effect("maps typed refusals and closes failed admission before calling Provider", () => Effect.gen(function* () {
    for (const [reason, category] of [["rate", "rate-limit"], ["budget", "quota"], ["model", "content-filter"], ["denied", "content-filter"], ["unavailable", "internal"]] as const) {
      const current = yield* fixture(Stream.empty, new ModelError({ reason, message: "Test refusal" }))
      const error = yield* Provider.Service.use((provider) => provider.stream(input).pipe(Stream.runDrain)).pipe(Effect.provide(current.layer), Effect.flip)
      expect(error).toMatchObject({ _tag: "Provider.FailureError", category })
      expect(yield* Ref.get(current.calls)).toEqual(["close"])
    }
  }))

  it.effect("closes exactly once on upstream failure and cancellation without reporting synthetic usage", () => Effect.gen(function* () {
    const failed = yield* fixture(Stream.fail(new Provider.FailureError({ cause: "failed", category: "transport" })))
    yield* Provider.Service.use((provider) => provider.stream(input).pipe(Stream.runDrain)).pipe(Effect.provide(failed.layer), Effect.flip)
    expect(yield* Ref.get(failed.calls)).toEqual(["provider", "close"])
    const cancelled = yield* fixture(Stream.never)
    yield* Effect.gen(function* () {
      const provider = yield* Provider.Service
      const fiber = yield* provider.stream(input).pipe(Stream.runDrain, Effect.forkChild)
      yield* Deferred.await(cancelled.started)
      yield* Fiber.interrupt(fiber)
    }).pipe(Effect.provide(cancelled.layer))
    expect(yield* Ref.get(cancelled.calls)).toEqual(["provider", "close"])
  }))
})
