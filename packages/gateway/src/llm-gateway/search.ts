export * as Search from "./search.js"

import type { WorkspaceConfig } from "@bymorning/core/config"
import type { WebSearch } from "@bymorning/core/websearch"
import type { Actor } from "@bymorning/schema/actor"
import { Context, type Effect, type Redacted, type Scope } from "effect"

/** The caller's member services Claude's `web_search` tool runs with. */
export interface Member {
  readonly websearch: WebSearch.Interface
  readonly config: WorkspaceConfig.Interface
}

/** Acquisition of a caller's member web search for Claude's `web_search` tool on Bedrock. */
export interface Interface {
  /**
   * The member WebSearch and Config of one user caller, retained for the request Scope. Undefined
   * when the member graph is unavailable; the tool is then dropped, as for a Workspace without
   * web search.
   */
  readonly acquire: (
    actor: Extract<Actor.Caller, { readonly type: "user" }>,
  ) => Effect.Effect<Member | undefined, never, Scope.Scope>
  /**
   * Installation key that signs the search results the Gateway returns, so a resent result is
   * verified before the model reads it. Stable across restarts and shared by every replica.
   */
  readonly key: Redacted.Redacted<Uint8Array>
}

/** Host binding seam; the host adapts its retained member graphs to it. */
export class Service extends Context.Service<Service, Interface>()("@bymorning/gateway/LLMGateway.Search") {}
