import { Plugin, type PluginConfigurationFields } from "@bymorning/plugin"
import type { ConfigMCP } from "@bymorning/schema/config/mcp"

export interface ServerSpec {
  readonly key: string
  readonly title: string
  readonly description: string
  readonly defaultURL: string
  /** Google's OAuth scopes for the server, without the `https://www.googleapis.com/auth/` prefix. */
  readonly scopes: readonly string[]
  /** Still in the Google Workspace Developer Preview Program. */
  readonly preview?: true
}

/**
 * Google-hosted remote MCP servers and their scopes, from Google's "Configure
 * the Google Workspace MCP servers" and "Universal Search" guides. All are
 * generally available except Universal Search.
 */
export const servers: readonly ServerSpec[] = [
  {
    key: "gmail",
    title: "Gmail",
    description: "Search, read, draft, and label email, and create filters.",
    defaultURL: "https://gmailmcp.googleapis.com/mcp/v1",
    // gmail.settings.basic is needed only by create_filter.
    scopes: ["gmail.readonly", "gmail.compose", "gmail.modify", "gmail.settings.basic"],
  },
  {
    key: "drive",
    title: "Drive",
    description: "Search, read, create, and copy files, and read their permissions.",
    defaultURL: "https://drivemcp.googleapis.com/mcp/v1",
    scopes: ["drive.readonly", "drive.file"],
  },
  {
    key: "docs",
    title: "Docs",
    description: "Read and write Google Documents.",
    defaultURL: "https://docsmcp.googleapis.com/mcp/v1",
    scopes: ["drive.readonly", "drive.file", "documents.readonly", "documents"],
  },
  {
    key: "sheets",
    title: "Sheets",
    description: "Read and write spreadsheets, values, and formulas.",
    defaultURL: "https://sheetsmcp.googleapis.com/mcp/v1",
    scopes: ["drive.readonly", "drive.file", "spreadsheets.readonly", "spreadsheets"],
  },
  {
    key: "slides",
    title: "Slides",
    description: "Read and update presentations.",
    defaultURL: "https://slidesmcp.googleapis.com/mcp/v1",
    scopes: ["drive.readonly", "drive.file", "presentations.readonly", "presentations"],
  },
  {
    key: "calendar",
    title: "Calendar",
    description: "Find available times and manage events.",
    defaultURL: "https://calendarmcp.googleapis.com/mcp/v1",
    scopes: [
      "calendar.calendarlist.readonly",
      "calendar.events.freebusy",
      "calendar.events.readonly",
      "calendar.events",
    ],
  },
  {
    key: "chat",
    title: "Chat",
    description: "Find conversations, search and send messages, and manage spaces and memberships.",
    defaultURL: "https://chatmcp.googleapis.com/mcp/v1",
    scopes: [
      "chat.spaces.readonly",
      "chat.memberships.readonly",
      "chat.messages.readonly",
      "chat.messages.create",
      "chat.users.readstate",
      "chat.users.spacesettings",
      "chat.memberships",
      "chat.messages.reactions.create",
      "chat.spaces.create",
    ],
  },
  {
    key: "tasks",
    title: "Tasks",
    description: "Read and manage task lists and tasks.",
    defaultURL: "https://tasksmcp.googleapis.com/mcp/v1",
    scopes: ["tasks.readonly", "tasks"],
  },
  {
    key: "people",
    title: "People",
    description: "Search contacts and the directory, and read profiles.",
    defaultURL: "https://people.googleapis.com/mcp/v1",
    scopes: ["directory.readonly", "userinfo.profile", "contacts.readonly"],
  },
  {
    key: "universal",
    title: "Universal Search",
    description: "Search across Gmail, Drive, Calendar, and Chat with one tool. Developer Preview.",
    defaultURL: "https://workspacemcp.googleapis.com/mcp/v1",
    // Each scope adds a product to the search; the Chat spaces and memberships
    // scopes let it tell who is in a conversation.
    scopes: [
      "gmail.readonly",
      "drive.readonly",
      "calendar.readonly",
      "chat.messages.readonly",
      "chat.spaces.readonly",
      "chat.memberships.readonly",
    ],
    preview: true,
  },
]

const scopeBase = "https://www.googleapis.com/auth/"
const errorMessage = "Invalid Google Workspace MCP configuration"

/**
 * Google returns a refresh token only for offline access, and again on a new
 * consent only when the request asks for one.
 */
const authorizationParams = { access_type: "offline", prompt: "consent" }

export function enableKey(key: string): string {
  return `enable-${key}`
}

export function urlKey(key: string): string {
  return `url-${key}`
}

export function scopesKey(key: string): string {
  return `scopes-${key}`
}

/**
 * Resolve a non-secret MCP endpoint URL. Accepts HTTPS URLs without
 * credentials, query strings, or fragments. Never echoes the value.
 */
export function resolveURL(value: unknown, fallback: string): string {
  if (value === undefined) return fallback
  if (typeof value !== "string") throw new Error(errorMessage)
  try {
    const url = new URL(value)
    if (url.protocol !== "https:" || url.username !== "" || url.password !== "" || url.search !== "" || url.hash !== "")
      throw new Error(errorMessage)
    return url.href
  } catch {
    throw new Error(errorMessage)
  }
}

/**
 * Resolve the OAuth scope a server's Connection asks for: a non-empty subset of
 * Google's scopes for that server, so an option can narrow access but never
 * widen it. Never echoes the value.
 */
export function resolveScope(value: unknown, server: ServerSpec): string {
  const selected = value === undefined ? server.scopes : value
  if (
    !Array.isArray(selected) ||
    selected.length === 0 ||
    !selected.every((scope) => typeof scope === "string" && server.scopes.includes(scope))
  )
    throw new Error(`${errorMessage}: ${scopesKey(server.key)} may list only ${server.scopes.join(", ")}`)
  return [...new Set<string>(selected)].map((scope) => scopeBase + scope).join(" ")
}

function isEnabled(value: unknown, fallback: boolean): boolean {
  if (value === undefined) return fallback
  if (typeof value !== "boolean") throw new Error(errorMessage)
  return value
}

/** Developer Preview servers overlap the product servers, so they stay off unless selected. */
function defaultEnabled(server: ServerSpec): boolean {
  return server.preview !== true
}

/** The MCP servers the options select, with the configuration each is registered with. */
export function resolveServers(
  options: Readonly<Record<string, unknown>>,
): { readonly name: string; readonly config: ConfigMCP.Remote }[] {
  return servers
    .filter((server) => isEnabled(options[enableKey(server.key)], defaultEnabled(server)))
    .map((server) => ({
      name: `google.workspace-mcp.${server.key}`,
      config: {
        type: "remote",
        url: resolveURL(options[urlKey(server.key)], server.defaultURL),
        // Google registers no clients and accepts only confidential ones, so a
        // Workspace administrator saves the Google OAuth client on each server.
        oauth: {
          client: "workspace",
          scope: resolveScope(options[scopesKey(server.key)], server),
          authorization_params: authorizationParams,
        },
      },
    }))
}

/** An enable flag, an endpoint URL, and a scope selection per server. */
function configurationFields(): PluginConfigurationFields {
  const fields = servers.flatMap((server) => [
    {
      key: enableKey(server.key),
      type: "boolean" as const,
      title: `Enable ${server.title}`,
      description: `${server.description} ${defaultEnabled(server) ? "Enabled" : "Disabled"} by default.`,
      default: defaultEnabled(server),
    },
    {
      key: urlKey(server.key),
      type: "string" as const,
      title: `${server.title} MCP URL`,
      description: `HTTPS endpoint for the ${server.title} MCP server.`,
      format: "uri" as const,
      default: server.defaultURL,
    },
    {
      key: scopesKey(server.key),
      type: "multiselect" as const,
      title: `${server.title} OAuth scopes`,
      description: `Scopes a ${server.title} Connection asks for. Remove scopes to narrow access; at least one is required.`,
      options: server.scopes.map((scope) => ({ value: scope, label: scope })),
      minItems: 1,
      default: [...server.scopes],
    },
  ])
  return fields as unknown as PluginConfigurationFields
}

/** Registers the selected Google-hosted Google Workspace remote MCP servers. */
const plugin = Plugin.define({
  id: "google.workspace-mcp",
  configuration: {
    title: "Google Workspace MCP",
    description:
      "Connect the Google-hosted Google Workspace MCP servers. Each member connects their own Google account through the Google OAuth client a Workspace administrator saves on each server; URLs and scopes are non-secret configuration.",
    fields: configurationFields(),
  },
  async setup(context) {
    const selected = resolveServers(context.options)
    await context.mcp.transform((editor) => {
      for (const server of selected) editor.set(server.name, server.config)
    })
  },
})

export default plugin
