export * as ConfigMCP from "./mcp.js"

import { Schema } from "effect"
import { AwsRegion } from "../aws-region.js"
import { PositiveInt, optional } from "../schema.js"

export const Timeout = Schema.Struct({
  startup: PositiveInt.pipe(optional).annotate({
    description: "Maximum time in milliseconds to establish and initialize the MCP server. Defaults to 30000.",
  }),
  catalog: PositiveInt.pipe(optional).annotate({
    description: "Maximum time in milliseconds for each tools/list request. Defaults to 30000.",
  }),
  execution: PositiveInt.pipe(optional).annotate({
    description: "Maximum time in milliseconds for a tool call. Defaults to 43200000 (12 hours).",
  }),
})
export interface Timeout extends Schema.Schema.Type<typeof Timeout> {}

export const OAuth = Schema.Union([
  Schema.Literal(false),
  Schema.Struct({
    /** A public client ID, for an authorization server without Dynamic Client Registration. */
    client_id: Schema.String.pipe(optional),
    /**
     * `"workspace"`: a Workspace administrator saves the client ID and secret on
     * the server's Integration, for an authorization server that accepts only
     * pre-registered confidential clients.
     */
    client: Schema.Literal("workspace").pipe(optional),
    scope: Schema.String.pipe(optional),
    /** Non-secret parameters added to the authorization request, limited to `authorizationParams`. */
    authorization_params: Schema.Record(Schema.String, Schema.String).pipe(optional),
  }),
])
export type OAuth = typeof OAuth.Type

/**
 * Authorization request parameters a server's OAuth settings may add: the
 * optional ones Google documents for web server applications, plus OpenID
 * Connect's `hd`. Anything else could replace a parameter the flow sets
 * itself, directly or through a request object (`request`, `request_uri`).
 */
export const authorizationParams = [
  "access_type",
  "prompt",
  "login_hint",
  "hd",
  "include_granted_scopes",
  "enable_granular_consent",
] as const

/** Why a server's OAuth settings cannot be used, if they cannot. */
export const oauthProblem = (oauth: OAuth | undefined): string | undefined => {
  if (oauth === undefined || oauth === false) return undefined
  if (oauth.client !== undefined && oauth.client_id !== undefined)
    return "Set either oauth.client_id or oauth.client, not both"
  const refused = Object.keys(oauth.authorization_params ?? {}).find(
    (name) => !(authorizationParams as readonly string[]).includes(name),
  )
  if (refused !== undefined)
    return `oauth.authorization_params cannot set ${refused}; allowed parameters are ${authorizationParams.join(", ")}`
  return undefined
}

/** AWS Signature Version 4 authentication for a server that accepts only signed requests. */
export const Sigv4 = Schema.Struct({
  /** Signing service, for example "bedrock-agentcore". */
  service: Schema.NonEmptyString,
  /** Signing region. Required unless exactly one label of the server's hostname is an AWS Region. */
  region: AwsRegion.pipe(optional),
})
export interface Sigv4 extends Schema.Schema.Type<typeof Sigv4> {}

/** Workspace override for one outbound MCP server's participation. */
export const Activation = Schema.Literals(["enabled", "disabled"])
export type Activation = typeof Activation.Type

export const Remote = Schema.Struct({
  type: Schema.Literal("remote"),
  url: Schema.String,
  headers: Schema.Record(Schema.String, Schema.String).pipe(optional),
  disabled: Schema.Boolean.pipe(optional),
  enabled: Schema.Boolean.pipe(optional),
  codemode: Schema.Boolean.pipe(optional),
  timeout: Timeout.pipe(optional),
  /** OAuth is enabled by default. Set false for servers with another authentication policy. */
  oauth: OAuth.pipe(optional),
  /** Sign every request with AWS SigV4. Requires `oauth: false` and no Member Values. */
  sigv4: Sigv4.pipe(optional),
})
export interface Remote extends Schema.Schema.Type<typeof Remote> {}

/**
 * The signing region for a SigV4 server: its configured region, else the one
 * hostname label that is an AWS Region. Undefined when neither decides.
 */
export const sigv4Region = (url: string, sigv4: Sigv4): AwsRegion | undefined => {
  if (sigv4.region !== undefined) return sigv4.region
  const hostname = URL.parse(url)?.hostname
  if (hostname === undefined) return undefined
  const regions = hostname.split(".").filter(Schema.is(AwsRegion))
  return regions.length === 1 ? regions[0] : undefined
}

/** Headers the SigV4 signature owns; a SigV4 server may not configure them. */
export const sigv4Reserved = (header: string) => {
  const name = header.toLowerCase()
  return name === "authorization" || name === "host" || name.startsWith("x-amz-")
}

/** Values ByMorning supplies from the member's own account. */
export const builtins = ["member.email"] as const
export type Builtin = (typeof builtins)[number]

/** One parsed piece of a header value: literal text or a placeholder reference. */
export type Segment =
  | { readonly type: "text"; readonly text: string }
  | { readonly type: "member"; readonly name: string }
  | { readonly type: "builtin"; readonly name: Builtin }

const memberName = /^[A-Za-z_][A-Za-z0-9_]*$/

/**
 * Parse one header value. `${NAME}` refers to a Member Value, `${member.email}`
 * to a value ByMorning supplies, and `$${` is a literal `${`.
 */
export const parseHeader = (value: string): { readonly segments: Segment[] } | { readonly error: string } => {
  const segments: Segment[] = []
  let text = ""
  let index = 0
  while (index < value.length) {
    if (value.startsWith("$${", index)) {
      text += "${"
      index += 3
      continue
    }
    if (!value.startsWith("${", index)) {
      text += value[index]
      index += 1
      continue
    }
    const end = value.indexOf("}", index + 2)
    if (end === -1) return { error: `Unclosed placeholder in header value: ${value.slice(index)}` }
    const name = value.slice(index + 2, end)
    if (text) segments.push({ type: "text", text })
    text = ""
    if (name.startsWith("member.")) {
      if (!(builtins as readonly string[]).includes(name))
        return { error: `Unknown ByMorning value \${${name}}. Supported: ${builtins.map((item) => `\${${item}}`).join(", ")}` }
      segments.push({ type: "builtin", name: name as Builtin })
    } else {
      if (!memberName.test(name))
        return { error: `Invalid placeholder \${${name}}: use letters, numbers, and underscores` }
      segments.push({ type: "member", name })
    }
    index = end + 1
  }
  if (text) segments.push({ type: "text", text })
  return { segments }
}

/** Member Value and ByMorning value names referenced by a server's headers, or the first parse error. */
export const placeholders = (
  headers: Record<string, string> | undefined,
): { readonly member: string[]; readonly builtin: Builtin[]; readonly error?: string } => {
  const member = new Set<string>()
  const builtin = new Set<Builtin>()
  for (const value of Object.values(headers ?? {})) {
    const parsed = parseHeader(value)
    if ("error" in parsed) return { member: [], builtin: [], error: parsed.error }
    for (const segment of parsed.segments) {
      if (segment.type === "member") member.add(segment.name)
      if (segment.type === "builtin") builtin.add(segment.name)
    }
  }
  return { member: [...member], builtin: [...builtin] }
}

/** Whether a server's headers refer to any per-member value. */
export const personal = (headers: Record<string, string> | undefined) => {
  const found = placeholders(headers)
  return found.error === undefined && (found.member.length > 0 || found.builtin.length > 0)
}

/** Shown instead of a shared header value to callers who may not read it. */
export const redacted = "[redacted]"

type HeaderSource = {
  readonly mcp?:
    | {
        readonly servers?: Readonly<
          Record<string, { readonly url: string; readonly headers?: Readonly<Record<string, string>> }>
        >
      }
    | undefined
}

const mapHeaders = <T extends HeaderSource>(
  config: T,
  map: (server: string, header: string, value: string) => string,
): T => {
  const servers = config.mcp?.servers
  if (servers === undefined || Object.values(servers).every((server) => server.headers === undefined)) return config
  return {
    ...config,
    mcp: {
      ...config.mcp,
      servers: Object.fromEntries(
        Object.entries(servers).map(([name, server]) => [
          name,
          server.headers === undefined
            ? server
            : {
                ...server,
                headers: Object.fromEntries(
                  Object.entries(server.headers).map(([header, value]) => [header, map(name, header, value)]),
                ),
              },
        ]),
      ),
    },
  }
}

/**
 * Hide shared header values from callers who may not read them. A value that
 * refers to Member Values (`${NAME}`, `${member.email}`) is an administrator's
 * template, not a secret, and stays visible so the configuration still explains
 * what each member supplies; keep secrets out of text written beside a placeholder.
 */
export const redact = <T extends HeaderSource>(config: T): T =>
  mapHeaders(config, (_server, _header, value) => {
    const parsed = parseHeader(value)
    return "segments" in parsed && parsed.segments.some((segment) => segment.type !== "text") ? value : redacted
  })

/**
 * Put back stored values where a caller returned the redacted marker unchanged,
 * so a round trip of a redacted document does not read as an edit.
 */
export const restore = <T extends HeaderSource>(config: T, stored: HeaderSource): T =>
  mapHeaders(config, (server, header, value) =>
    value === redacted ? (stored.mcp?.servers?.[server]?.headers?.[header] ?? value) : value,
  )

/**
 * How the Tool Gateway (inbound MCP) handles a call that Workspace permissions mark Ask: deny it, ask the member in a
 * browser Form at this origin, or ask in the MCP client's own form.
 */
export const InboundApprovals = Schema.Literals(["off", "web", "client"])
export type InboundApprovals = typeof InboundApprovals.Type

/** Workspace settings for the Tool Gateway, the inbound MCP endpoint. */
export const Inbound = Schema.Struct({
  approvals: InboundApprovals.pipe(optional).annotate({
    description:
      'How an inbound MCP call to an Ask tool is handled. "off" (default) denies it. "web" asks the member to approve each call in a browser Form signed in to ByMorning; a client with API access (scope=api) can also reply to that Form. "client" asks in the MCP client\'s own form, or in a browser Form when the client has none; ByMorning then trusts the client to show the question to its user and not answer it itself.',
  }),
})
export interface Inbound extends Schema.Schema.Type<typeof Inbound> {}

export const Info = Schema.Struct({
  servers: Schema.Record(Schema.String, Remote).pipe(optional),
  activation: Schema.Record(Schema.String, Activation).pipe(optional),
  inbound: Inbound.pipe(optional),
})
export interface Info extends Schema.Schema.Type<typeof Info> {}
