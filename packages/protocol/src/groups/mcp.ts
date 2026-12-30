import { AwsRegion } from "@bymorning/schema/aws-region"
import { ConfigMCP } from "@bymorning/schema/config/mcp"
import { Schema } from "effect"
import { HttpApiEndpoint, HttpApiGroup } from "effect/http-api"
import { EmptyPayload, ForbiddenError, InputError, InternalError, McpServerNotFoundError } from "../errors.js"
import { WorkspaceQuery } from "../middleware/workspace-middleware.js"

const Named = {
  name: Schema.String,
  url: Schema.optionalKey(Schema.String),
  enabled: Schema.Boolean,
  /** How requests authenticate: the server's own OAuth, values each member supplies, or an AWS SigV4 signature. */
  auth: Schema.optionalKey(Schema.Literals(["oauth", "values", "sigv4"])),
}
const Integration = { integrationID: Schema.optionalKey(Schema.String) }
export const McpServer = Schema.Union([
  Schema.Struct({ ...Named, status: Schema.Literal("connected"), ...Integration }),
  Schema.Struct({ ...Named, status: Schema.Literal("pending"), ...Integration }),
  Schema.Struct({ ...Named, status: Schema.Literal("disabled"), ...Integration }),
  Schema.Struct({ ...Named, status: Schema.Literal("failed"), error: Schema.String, ...Integration }),
  Schema.Struct({ ...Named, status: Schema.Literal("needs_auth"), integrationID: Schema.String }),
]).pipe(Schema.toTaggedUnion("status"))

/** One Tool discovered from a configured outbound MCP server. */
export const McpTool = Schema.Struct({
  server: Schema.String,
  name: Schema.String,
  action: Schema.String,
  description: Schema.optionalKey(Schema.String),
})

const OAuth = Schema.Union([
  Schema.Literal(false),
  Schema.Struct({
    client_id: Schema.optionalKey(Schema.String),
    scope: Schema.optionalKey(Schema.String),
  }),
])
const ServerInput = Schema.Struct({
  url: Schema.String,
  oauth: Schema.optionalKey(OAuth),
  codemode: Schema.optionalKey(Schema.Boolean),
  disabled: Schema.optionalKey(Schema.Boolean),
  /**
   * Request headers. A value may refer to a Member Value as `${NAME}`, which each
   * member supplies for themselves, or to `${member.email}`; `$${` is a literal
   * `${`. Member values require `oauth: false`.
   */
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  /**
   * Sign every request with AWS SigV4 for `service`. `region` is required unless
   * exactly one label of the URL's hostname is an AWS Region. Requires
   * `oauth: false` and no Member Values.
   */
  sigv4: Schema.optionalKey(
    Schema.Struct({ service: Schema.NonEmptyString, region: Schema.optionalKey(AwsRegion) }),
  ),
})
const ServerParams = { server: Schema.String }
const ActivationInput = Schema.Struct({ enabled: Schema.Boolean })

/** Whether one Workspace member has saved their own values for a server. Never the values. */
export const McpServerMember = Schema.Struct({
  userID: Schema.String,
  email: Schema.String,
  connected: Schema.Boolean,
  /** When the member's values last changed, as an ISO-8601 instant. */
  updated: Schema.optionalKey(Schema.String),
})
export interface McpServerMember extends Schema.Schema.Type<typeof McpServerMember> {}

/**
 * How inbound MCP calls to Tools set to Ask are approved in this Workspace. `approvals` is the effective choice, already
 * capped at `limit`, the most the Installation Policy allows when it sets one.
 */
export const McpInbound = Schema.Struct({
  approvals: ConfigMCP.InboundApprovals,
  limit: Schema.optionalKey(ConfigMCP.InboundApprovals),
})
export interface McpInbound extends Schema.Schema.Type<typeof McpInbound> {}

const InboundInput = Schema.Struct({ approvals: ConfigMCP.InboundApprovals })

/** Outcome of a one-shot outbound MCP connection test. */
export const McpServerTest = Schema.Struct({
  ok: Schema.Boolean,
  error: Schema.optionalKey(Schema.String),
})
export interface McpServerTest extends Schema.Schema.Type<typeof McpServerTest> {}

export const McpSettingsGroup = HttpApiGroup.make("api.mcp")
  .add(
    HttpApiEndpoint.put("mcp.servers.update", "/mcp/server/:server/activation", {
      params: ServerParams,
      query: WorkspaceQuery,
      payload: ActivationInput,
      success: McpServer,
      error: [InputError, ForbiddenError, McpServerNotFoundError, InternalError],
    }),
  )
  .add(
    HttpApiEndpoint.get("mcp.inbound.get", "/mcp/inbound", {
      query: WorkspaceQuery,
      success: McpInbound,
    }),
  )
  .add(
    HttpApiEndpoint.put("mcp.inbound.update", "/mcp/inbound", {
      query: WorkspaceQuery,
      payload: InboundInput,
      success: McpInbound,
      error: [InputError, ForbiddenError, InternalError],
    }),
  )
  .add(
    HttpApiEndpoint.get("mcp.tools.list", "/mcp/tool", {
      query: WorkspaceQuery,
      success: Schema.Array(McpTool),
    }),
  )
  .add(
    HttpApiEndpoint.get("mcp.servers.list", "/mcp/server", {
      query: WorkspaceQuery,
      success: Schema.Array(McpServer),
    }),
  )
  .add(
    HttpApiEndpoint.put("mcp.servers.put", "/mcp/server/:server", {
      params: ServerParams,
      query: WorkspaceQuery,
      payload: ServerInput,
      success: Schema.Void,
      error: [InputError, ForbiddenError, InternalError],
    }),
  )
  .add(
    HttpApiEndpoint.delete("mcp.servers.remove", "/mcp/server/:server", {
      params: ServerParams,
      query: WorkspaceQuery,
      success: Schema.Void,
      error: [InputError, ForbiddenError, McpServerNotFoundError, InternalError],
    }),
  )
  .add(
    HttpApiEndpoint.get("mcp.servers.members", "/mcp/server/:server/member", {
      params: ServerParams,
      query: WorkspaceQuery,
      success: Schema.Array(McpServerMember),
      error: [InputError, ForbiddenError, McpServerNotFoundError, InternalError],
    }),
  )
  .add(
    HttpApiEndpoint.post("mcp.servers.connect", "/mcp/server/:server/connect", {
      params: ServerParams,
      query: WorkspaceQuery,
      payload: EmptyPayload,
      success: Schema.Void,
      error: [InputError, McpServerNotFoundError, InternalError],
    }),
  )
  .add(
    HttpApiEndpoint.post("mcp.servers.disconnect", "/mcp/server/:server/disconnect", {
      params: ServerParams,
      query: WorkspaceQuery,
      payload: EmptyPayload,
      success: Schema.Void,
      error: [InputError, McpServerNotFoundError, InternalError],
    }),
  )
  .add(
    HttpApiEndpoint.post("mcp.servers.test", "/mcp/server/:server/test", {
      params: ServerParams,
      query: WorkspaceQuery,
      payload: EmptyPayload,
      success: McpServerTest,
      error: [InputError, McpServerNotFoundError, InternalError],
    }),
  )
  .prefix("/api")
