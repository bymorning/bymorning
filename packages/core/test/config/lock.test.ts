import { describe, expect, it } from "@effect/vitest"
import { Config } from "@bymorning/schema/config"
import { ConfigWebSearch } from "@bymorning/schema/config/websearch"
import { Installation } from "@bymorning/schema/installation"
import { WebSearch } from "@bymorning/schema/websearch"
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
