export * as Installation from "./installation.js"
export * as InstallationSchema from "./installation.js"

import { Schema } from "effect"
import { HostPattern, matchesHost } from "./host-pattern.js"
import * as Provider from "./provider.js"
import { WebSearch as WebSearchSchema } from "./websearch.js"

/**
 * Installation-wide Provider admission restriction. A present `allow` is the
 * Installation allowlist every Workspace restriction is clamped against; an
 * omitted `allow` imposes no Installation restriction.
 */
export const Providers = Schema.Struct({
  allow: Schema.optionalKey(Schema.Array(Provider.Name)),
})

/** Installation-wide Provider admission restriction. */
export interface Providers extends Schema.Schema.Type<typeof Providers> {}

/** Installation-wide Plugin restriction: off entirely, or an allowlist of package names. */
export const Plugins = Schema.Union([Schema.Literal("off"), Schema.Struct({ allow: Schema.Array(Schema.String) })])

/** Installation-wide Plugin restriction. */
export type Plugins = typeof Plugins.Type

/**
 * Installation-wide WebSearch restriction: off entirely, or an allowlist of
 * provider IDs. A provider outside the allowlist is never listed, chosen, or run.
 */
export const WebSearch = Schema.Union([
  Schema.Literal("off"),
  Schema.Struct({ allow: Schema.Array(WebSearchSchema.ID) }),
])

/** Installation-wide WebSearch restriction. */
export type WebSearch = typeof WebSearch.Type

/** Invitation admission restriction replacing the default union of Auth Provider domains. */
export const Invitations = Schema.Struct({
  domains: Schema.optionalKey(Schema.Array(Schema.String)),
})

/** Invitation admission restriction replacing the default union of Auth Provider domains. */
export interface Invitations extends Schema.Schema.Type<typeof Invitations> {}

/** Installation-wide Google restriction: `keys: "off"` refuses Google service-account keys. */
export const Google = Schema.Struct({
  keys: Schema.optionalKey(Schema.Literal("off")),
})

/** Installation-wide Google restriction. */
export interface Google extends Schema.Schema.Type<typeof Google> {}

/**
 * Deployment Admission: the outbound hosts that may be authenticated with the
 * deployment's own cloud identity. A host outside it is never signed with that
 * identity, whatever a Workspace configures.
 */
export const Deployment = Schema.Struct({
  hosts: Schema.Array(HostPattern),
})

/** Deployment Admission: hosts the deployment's own cloud identity may authenticate to. */
export interface Deployment extends Schema.Schema.Type<typeof Deployment> {}

/**
 * Installation Policy: the Installation-owned mandatory restriction document
 * constraining every Workspace's effective Config and its admission behavior.
 * An omitted field imposes no restriction; a Workspace may tighten further,
 * never loosen. An omitted `provisioning` rejects uninvited first logins, and
 * an omitted `deployment` admits no host to the deployment's own identity.
 */
export const Policy = Schema.Struct({
  providers: Schema.optionalKey(Providers),
  plugins: Schema.optionalKey(Plugins),
  websearch: Schema.optionalKey(WebSearch),
  share: Schema.optionalKey(Schema.Literal("off")),
  provisioning: Schema.optionalKey(Schema.Literals(["open", "invite-only"])),
  invitations: Schema.optionalKey(Invitations),
  deployment: Schema.optionalKey(Deployment),
  google: Schema.optionalKey(Google),
})

/** Installation Policy: the Installation-owned mandatory restriction document. */
export interface Policy extends Schema.Schema.Type<typeof Policy> {}

/** The unrestricted Installation Policy. Provisioning still defaults to invite-only. */
export const empty: Policy = {}

/** Effective account provisioning behavior: invite-only unless explicitly opened. */
export const provisioning = (policy: Policy): "open" | "invite-only" => policy.provisioning ?? "invite-only"

/**
 * Whether Deployment Admission admits an endpoint: an `https:` URL on the
 * default port whose hostname matches an admitted host pattern. Absent
 * admission admits nothing.
 */
export const admitsDeployment = (policy: Policy, url: URL): boolean =>
  url.protocol === "https:" &&
  url.port === "" &&
  (policy.deployment?.hosts ?? []).some((pattern) => matchesHost(pattern, url.hostname))
