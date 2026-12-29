import { WorkspaceConfig } from "@bymorning/core/config"
import { Plugin } from "@bymorning/core/plugin"
import { WebSearch } from "@bymorning/core/websearch"
import { LLMGateway } from "@bymorning/gateway/llm-gateway"
import { makeGlobalNode, type GlobalNode } from "@bymorning/util/effect/app-node"
import { Context, Effect, Exit, Layer } from "effect"
import { WebCookie } from "./web-cookie.js"
import { WorkspaceMap } from "./workspace-map.js"

export * as LLMGatewaySearch from "./llm-gateway-search.js"

/** Adapt the server's retained member graph to the LLM Gateway's web search seam. */
export const layer = Layer.effect(
  LLMGateway.Search.Service,
  Effect.gen(function* () {
    const workspaces = yield* WorkspaceMap.Service
    const cookie = yield* WebCookie.Service
    // Derived from the cookie key: every replica has it, and it survives restarts.
    const key = cookie.derive("llm-gateway/web-search-result/v1")
    return LLMGateway.Search.Service.of({
      key,
      acquire: (actor) =>
        Effect.gen(function* () {
          const context = yield* workspaces.contextEffect(actor.properties)
          // Web search providers register during member Plugin activation.
          const activation = yield* Effect.exit(Context.get(context, Plugin.Service).awaitActivation)
          if (Exit.isFailure(activation)) return undefined
          return {
            websearch: Context.get(context, WebSearch.Service),
            config: Context.get(context, WorkspaceConfig.Service),
          }
        }),
    })
  }),
)

export const node = <E, C>(workspaces: GlobalNode<WorkspaceMap.Service, E>, cookie: GlobalNode<WebCookie.Service, C>) =>
  makeGlobalNode({ service: LLMGateway.Search.Service, layer, deps: [workspaces, cookie] })
