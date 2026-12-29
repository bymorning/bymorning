import { WorkspaceConfig } from "@bymorning/core/config"
import { Plugin } from "@bymorning/core/plugin"
import { WebSearch } from "@bymorning/core/websearch"
import { LLMGateway } from "@bymorning/gateway/llm-gateway"
import { Account } from "@bymorning/schema/account"
import { UserActor } from "@bymorning/schema/actor"
import { PluginSchema } from "@bymorning/schema/plugin"
import { User } from "@bymorning/schema/user"
import { Workspace } from "@bymorning/schema/workspace"
import { ConfigProvider, Effect, Layer, Redacted } from "effect"
import { describe, expect, it } from "vitest"
import { LLMGatewaySearch } from "./llm-gateway-search.js"
import { WebCookie } from "./web-cookie.js"
import { WorkspaceMap } from "./workspace-map.js"

const actor = new UserActor({
  type: "user",
  properties: {
    workspaceID: Workspace.ID.make("wrk_llm_gateway_search"),
    accountID: Account.ID.make("acc_llm_gateway_search"),
    userID: User.ID.make("usr_llm_gateway_search"),
    role: "member",
  },
})

const websearch = { providers: () => Effect.succeed([]) } as unknown as WebSearch.Interface
const config = { get: Effect.die(new Error("unused")) } as unknown as WorkspaceConfig.Interface

const capabilities = (activation: Plugin.Interface["awaitActivation"]) =>
  Layer.mergeAll(
    Layer.succeed(
      Plugin.Service,
      Plugin.Service.of({
        awaitActivation: activation,
        hold: () => Effect.succeed(Effect.void),
        close: () => Effect.void,
        activate: () => Effect.void,
        list: () => Effect.succeed([]),
      }),
    ),
    Layer.succeed(WebSearch.Service, websearch),
    Layer.succeed(WorkspaceConfig.Service, config),
  ) as Layer.Layer<WorkspaceMap.Capabilities>

const cookieKey = (byte: number) =>
  WebCookie.productionLayer.pipe(
    Layer.provide(
      ConfigProvider.layer(
        ConfigProvider.fromUnknown({ WEB_COOKIE_KEY: Buffer.alloc(32, byte).toString("base64url") }),
      ),
    ),
  )

const search = (activation: Plugin.Interface["awaitActivation"], byte = 7) =>
  LLMGatewaySearch.layer.pipe(
    Layer.provide(
      Layer.mergeAll(WorkspaceMap.layerFromFactory({ services: () => capabilities(activation) }), cookieKey(byte)),
    ),
  )

const acquire = (activation: Plugin.Interface["awaitActivation"]) =>
  Effect.runPromise(
    Effect.gen(function* () {
      const search = yield* LLMGateway.Search.Service
      return yield* search.acquire(actor)
    }).pipe(Effect.scoped, Effect.provide(search(activation))),
  )

const key = (byte: number) =>
  Effect.runPromise(
    LLMGateway.Search.Service.pipe(
      Effect.map((search) => Buffer.from(Redacted.value(search.key)).toString("hex")),
      Effect.provide(search(Effect.void, byte)),
    ),
  )

describe("LLMGatewaySearch", () => {
  it("gives the Gateway the caller's own member WebSearch and Config", async () => {
    const member = await acquire(Effect.void)
    expect(member?.websearch).toBe(websearch)
    expect(member?.config).toBe(config)
  })

  it("[SEC-GWSEARCH-07] signs results with a key derived from the cookie key, separate from it", async () => {
    const first = await key(7)
    expect(first).toHaveLength(64)
    expect(await key(7)).toBe(first)
    expect(await key(8)).not.toBe(first)
    expect(first).not.toBe(Buffer.alloc(32, 7).toString("hex"))
  })

  it("gives no web search when the member's Plugins failed to activate", async () => {
    const failure = new Plugin.ActivationError({ pluginID: PluginSchema.ID.make("required.search"), message: "x" })
    expect(await acquire(Effect.fail(failure))).toBeUndefined()
  })
})
