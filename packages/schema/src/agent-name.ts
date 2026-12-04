import { Schema } from "effect"
import { brand } from "./brand.js"

/** Canonical human-facing Agent identity schema. */
export const AgentName = Schema.String.check(Schema.isPattern(/^(?!agt_).+$/)).pipe(brand("Agent.Name"))
