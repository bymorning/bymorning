import { Config } from "@bymorning/schema/config"
import { ConfigWebSearch } from "@bymorning/schema/config/websearch"
import { Installation } from "@bymorning/schema/installation"

/** The Share Plugin's package name and durable identity spellings. */
const sharePlugin = (candidate: string) =>
  candidate === "@bymorning/plugin-share" ||
  candidate === "bymorning.share" ||
  /(?:^|\/)plugins\/share$/.test(candidate)

const pluginPackage = (entry: NonNullable<Config.Info["plugins"]>[number]) =>
  typeof entry === "string" ? entry : entry.package

/**
 * Clamp the Workspace WebSearch selection to the Installation restriction. The
 * effective allowlist is the Workspace's own allowlist narrowed by the
 * Installation's; a selected provider outside it falls back to random among the
 * allowed. An empty allowlist stays a restriction, so WebSearch refuses every
 * provider rather than treating the Workspace as unrestricted.
 */
const lockWebSearch = (
  selection: Config.Info["websearch"],
  restriction: Installation.Policy["websearch"],
): Config.Info["websearch"] => {
  if (restriction === "off") return false
  if (selection === false) return false
  const installation = restriction?.allow
  const workspace = selection?.allow
  const allow =
    workspace === undefined
      ? installation
      : installation === undefined
        ? workspace
        : workspace.filter((id) => installation.includes(id))
  if (allow === undefined) return selection
  const provider = selection?.provider ?? "random"
  return new ConfigWebSearch.Info({
    provider: provider === "random" || allow.includes(provider) ? provider : "random",
    allow,
  })
}

/** Cap the Workspace's inbound MCP approvals at the Installation's limit; an absent choice stays absent (off). */
const lockInboundApprovals = (mcp: Config.Info["mcp"], restriction: Installation.Policy["mcp"]): Config.Info["mcp"] => {
  const approvals = mcp?.inbound?.approvals
  if (approvals === undefined || restriction?.approvals === undefined) return mcp
  return {
    ...mcp,
    inbound: { ...mcp?.inbound, approvals: Installation.inboundApprovals(approvals, restriction.approvals) },
  }
}

/**
 * Apply the Installation Policy lock to a resolved Workspace Config: a locked
 * capability is a mandatory installation restriction, so the Workspace view is
 * clamped — never loosened — before any consumer reads it.
 */
export const applyLock = (info: Config.Info, policy: Installation.Policy): Config.Info => {
  const allow = policy.providers?.allow
  const providers =
    allow === undefined
      ? info.providers
      : {
          ...info.providers,
          allow:
            info.providers?.allow === undefined
              ? [...allow]
              : info.providers.allow.filter((name) => allow.includes(name)),
        }
  const pluginPolicy = policy.plugins
  let plugins = info.plugins
  if (pluginPolicy !== undefined) {
    const listed = info.plugins ?? []
    plugins = pluginPolicy === "off" ? [] : listed.filter((entry) => pluginPolicy.allow.includes(pluginPackage(entry)))
  }
  if (policy.share === "off") plugins = (plugins ?? []).filter((entry) => !sharePlugin(pluginPackage(entry)))
  const websearch = lockWebSearch(info.websearch, policy.websearch)
  const mcp = lockInboundApprovals(info.mcp, policy.mcp)
  // Model Denial comes only from the Installation Policy, never from the Workspace's own document.
  const { denied: _, ...modelPolicy } = info.model_policy
  const deny = policy.models?.deny
  return {
    ...info,
    model_policy: deny === undefined || deny.length === 0 ? modelPolicy : { ...modelPolicy, denied: [...deny] },
    ...(providers === undefined ? {} : { providers }),
    ...(plugins === undefined ? {} : { plugins }),
    ...(websearch === undefined ? {} : { websearch }),
    ...(mcp === undefined ? {} : { mcp }),
  }
}
