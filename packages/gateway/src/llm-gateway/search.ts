export * as Search from "./search.js"

import type { Actor } from "@bymorning/schema/actor"
import { Context, type Effect, type Scope } from "effect"
import type { GatewayWebSearch } from "./web-search.js"

/** Acquisition of a caller's member web search for Claude's `web_search` tool on Bedrock. */
export interface Interface {
  /**
   * The member WebSearch and Config of one user caller, retained for the request Scope. Undefined
   * when the member graph is unavailable; the tool is then dropped, as for a Workspace without
   * web search.
   */
  readonly acquire: (
    actor: Extract<Actor.Caller, { readonly type: "user" }>,
  ) => Effect.Effect<GatewayWebSearch.Member | undefined, never, Scope.Scope>
}

/** Host binding seam; the host adapts its retained member graphs to it. */
export class Service extends Context.Service<Service, Interface>()("@bymorning/gateway/LLMGateway.Search") {}
