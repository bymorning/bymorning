import { Schema } from "effect"
import { brand } from "./brand.js"

/** Stable Workspace-local Agent identity. */
export const AgentID = Schema.String.pipe(brand("Agent.ID"))
/** Stable Workspace-local Agent identity. */
export type AgentID = typeof AgentID.Type
