import { describe, expect, it } from "@effect/vitest"
import { Config } from "@bymorning/schema/config"
import { ConfigWebSearch } from "@bymorning/schema/config/websearch"
import { Installation } from "@bymorning/schema/installation"
import { WebSearch } from "@bymorning/schema/websearch"
import { Schema } from "effect"
import { applyLock } from "../../src/config/lock.js"
import { minimalConfig } from "../service-fixtures.js"

const exa = WebSearch.ID.make("exa")
const tavily = WebSearch.ID.make("tavily")
const agentcore = WebSearch.ID.make("agentcore")

const select = (provider: "random" | WebSearch.ID, allow?: ReadonlyArray<WebSearch.ID>) =>
  new ConfigWebSearch.Info({ provider, ...(allow === undefined ? {} : { allow }) })

const cases: ReadonlyArray<{
  readonly name: string
  readonly workspace: Config.Info["websearch"]
  readonly policy: Installation.Policy["websearch"]
  readonly effective: Config.Info["websearch"]
}> = [
  { name: "no restriction leaves the selection", workspace: select(exa), policy: undefined, effective: select(exa) },
  { name: "policy off disables an enabled Workspace", workspace: select(exa), policy: "off", effective: false },
  { name: "policy off disables an unset Workspace", workspace: undefined, policy: "off", effective: false },
  {
    name: "a disabled Workspace stays disabled under an allowlist",
    workspace: false,
    policy: { allow: [agentcore] },
    effective: false,
  },
  {
    name: "an unset Workspace takes the policy allowlist",
    workspace: undefined,
    policy: { allow: [agentcore] },
    effective: select("random", [agentcore]),
  },
  {
    name: "a selected provider outside the policy allowlist falls back to random",
    workspace: select(exa),
    policy: { allow: [agentcore] },
    effective: select("random", [agentcore]),
  },
  {
    name: "a selected provider inside the policy allowlist is kept",
    workspace: select(agentcore),
    policy: { allow: [agentcore, exa] },
    effective: select(agentcore, [agentcore, exa]),
  },
  {
    name: "a Workspace allowlist clamps its own selection without a policy",
    workspace: select(exa, [tavily]),
    policy: undefined,
    effective: select("random", [tavily]),
  },
  {
    name: "a Workspace allowlist can only narrow the policy allowlist",
    workspace: select("random", [exa, tavily]),
    policy: { allow: [tavily, agentcore] },
    effective: select("random", [tavily]),
  },
  {
    name: "an empty intersection stays a restriction instead of unrestricted",
    workspace: select(exa, [exa]),
    policy: { allow: [agentcore] },
    effective: select("random", []),
  },
]

describe("applyLock websearch", () => {
  it.each(cases)("$name", ({ workspace, policy, effective }) => {
    const info: Config.Info = workspace === undefined ? minimalConfig : { ...minimalConfig, websearch: workspace }
    const locked = applyLock(info, policy === undefined ? Installation.empty : { websearch: policy })
    expect(locked.websearch).toEqual(effective)
  })
})

describe("applyLock Model Denial", () => {
  const fable = Schema.decodeUnknownSync(Installation.ModelPattern)("*fable*")

  it("carries the Installation Policy's patterns into the Workspace view", () => {
    const locked = applyLock(minimalConfig, { models: { deny: [fable] } })
    expect(locked.model_policy).toEqual({ ...minimalConfig.model_policy, denied: [fable] })
  })

  it("ignores patterns a Workspace document carries itself", () => {
    const smuggled: Config.Info = { ...minimalConfig, model_policy: { ...minimalConfig.model_policy, denied: [] } }
    expect(applyLock(smuggled, { models: { deny: [fable] } }).model_policy.denied).toEqual([fable])
    const loosened = { ...minimalConfig, model_policy: { ...minimalConfig.model_policy, denied: [fable] } }
    expect(applyLock(loosened, Installation.empty).model_policy).not.toHaveProperty("denied")
  })
})

describe("applyLock inbound MCP approvals", () => {
  const choose = (approvals: "off" | "web" | "client"): Config.Info => ({
    ...minimalConfig,
    mcp: { inbound: { approvals } },
  })

  it.each([
    { workspace: "client", limit: "web", effective: "web" },
    { workspace: "client", limit: "off", effective: "off" },
    { workspace: "web", limit: "off", effective: "off" },
    { workspace: "web", limit: "client", effective: "web" },
    { workspace: "client", limit: undefined, effective: "client" },
  ] as const)("[SEC-MCPASK-12] caps $workspace at $limit", ({ workspace, limit, effective }) => {
    const locked = applyLock(
      choose(workspace),
      limit === undefined ? Installation.empty : { mcp: { approvals: limit } },
    )
    expect(locked.mcp?.inbound?.approvals).toBe(effective)
  })

  it("[SEC-MCPASK-13] leaves a Workspace without approvals off", () => {
    expect(applyLock(minimalConfig, { mcp: { approvals: "web" } }).mcp?.inbound?.approvals).toBeUndefined()
  })
})
