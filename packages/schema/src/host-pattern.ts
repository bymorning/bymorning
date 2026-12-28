import { Schema } from "effect"
import { brand } from "./brand.js"

const label = "[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?"
// The last label starts with a letter, so an IPv4 literal is never a pattern.
const top = "[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?"
const syntax = new RegExp(`^(?:\\*\\.)?(?:${label}\\.)+${top}$`, "u")

/**
 * Lowercase DNS name of at least two labels, optionally prefixed by `*.`,
 * which matches exactly one label. No other wildcard, port, scheme, path or
 * IP literal is accepted.
 */
export const HostPattern = Schema.String.check(Schema.isMaxLength(253), Schema.isPattern(syntax)).pipe(
  brand("HostPattern"),
)

/** Lowercase DNS name, optionally prefixed by `*.` matching exactly one label. */
export type HostPattern = typeof HostPattern.Type

/** Whether a URL hostname (already lowercase, as `URL.hostname` is) matches the pattern. */
export const matchesHost = (pattern: HostPattern, hostname: string): boolean => {
  if (!pattern.startsWith("*.")) return hostname === pattern
  const suffix = pattern.slice(1)
  if (!hostname.endsWith(suffix)) return false
  const first = hostname.slice(0, -suffix.length)
  return first.length > 0 && !first.includes(".")
}
