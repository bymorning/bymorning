/**
 * Outbound MCP AWS SigV4 authentication: a server's Integration, the
 * Connection that may sign for it, and the per-connection fetch that signs
 * each request. Private to the Mcp domain.
 */
export * as McpSigV4 from "./sigv4.js"

import type { AwsRegion } from "@bymorning/schema/aws-region"
import type { ConfigMCP } from "@bymorning/schema/config/mcp"
import { InstallationSchema } from "@bymorning/schema/installation"
import { SigV4 } from "@bymorning/util/aws/sigv4"
import { Effect, Schema } from "effect"
import type { Installation } from "../installation.js"
import { Integration } from "../integration.js"
import { request } from "./http.js"
import { McpOAuth } from "./oauth.js"

/** The one authentication method of a SigV4 server's Integration. */
export const methodID = Integration.MethodID.make("aws-sigv4")

/** AWS credentials for a SigV4 server could not be resolved or used. Carries no credential material. */
export class UnavailableError extends Schema.TaggedError<UnavailableError>()("Mcp.SigV4UnavailableError", {
  message: Schema.String,
}) {}

/** Status text when a SigV4 server refuses the presented signature. */
export const rejected = "Server rejected the AWS signature"

/**
 * Register the Integration through which a SigV4 server is authenticated.
 * Workspace administrators store its shared AWS credential; members may store
 * their own; Deployment Admission may add the deployment's identity.
 */
export const register = Effect.fn("McpSigV4.register")(function* (
  integration: Integration.Interface,
  name: string,
  config: ConfigMCP.Remote,
  region: AwsRegion,
) {
  const id = Integration.ID.make(McpOAuth.identity(name, config.url))
  yield* integration.transform((editor) => {
    editor.update(id, (entry) => {
      entry.name = `${name} MCP`
      entry.connectionPolicy = "member-or-workspace"
    })
    editor.method.update({
      integrationID: id,
      method: {
        id: methodID,
        type: "aws-sigv4",
        label: "AWS credentials",
        region: { key: "region", type: "string", title: "AWS region", required: true, default: region },
      },
    })
  })
})

export interface Dependencies {
  readonly integration: Integration.Interface
  readonly installation: Installation.Interface
}

/**
 * The Connection that signs for a server now. The deployment's identity is
 * offered only when Deployment Admission admits the server's URL; a saved
 * Credential always wins over it.
 */
export const connection = (dependencies: Dependencies, id: Integration.ID, url: URL) =>
  Effect.gen(function* () {
    const policy = yield* dependencies.installation.policy.get
    const deployment = InstallationSchema.admitsDeployment(policy, url) ? "allow" : "omit"
    return yield* dependencies.integration.connection.active(id, { deployment })
  })

/**
 * A fetch that signs every request to the server's origin with the Connection
 * active at that moment, so revoked Credentials and policy changes apply to the
 * next request. A request to any other origin is refused, never signed. With
 * no Connection the request is answered 401 without being sent.
 */
export const fetch = (
  dependencies: Dependencies,
  input: {
    readonly id: Integration.ID
    readonly url: string
    readonly service: string
    readonly region: AwsRegion
    /** The underlying fetch; defaults to the MCP HTTP request. */
    readonly base?: typeof globalThis.fetch
  },
): typeof globalThis.fetch => {
  const server = new URL(input.url)
  const base = input.base ?? request
  return (async (resource: URL | string, init?: RequestInit) => {
    if (typeof resource !== "string" && !(resource instanceof URL))
      throw new Error("MCP request cannot be signed")
    const target = new URL(resource)
    if (target.origin !== server.origin) throw new Error("MCP request left the AWS SigV4 server's origin")
    const body = init?.body ?? ""
    if (typeof body !== "string") throw new Error("MCP request body cannot be signed")
    // The signer replaces Authorization; drop any other stale signature header.
    // Copy the names first: deleting while iterating Headers skips entries.
    const headers = new Headers(init?.headers)
    for (const name of [...headers.keys()]) if (name.startsWith("x-amz-")) headers.delete(name)
    const signed = await Effect.runPromise(
      Effect.gen(function* () {
        const active = yield* connection(dependencies, input.id, server)
        if (active === undefined) return undefined
        const value = yield* dependencies.integration.connection.resolve(active)
        if (value?.type !== "aws-sigv4") return undefined
        return yield* SigV4.sign({
          method: init?.method ?? "GET",
          url: target.href,
          headers: Object.fromEntries(headers.entries()),
          body,
          service: input.service,
          region: input.region,
          credential: {
            accessKeyId: value.accessKeyId,
            secretAccessKey: value.secretAccessKey,
            ...(value.sessionToken === undefined ? {} : { sessionToken: value.sessionToken }),
          },
        })
      }).pipe(
        Effect.mapError(() => new UnavailableError({ message: "AWS credentials are unavailable for this MCP server" })),
      ),
    )
    if (signed === undefined)
      return new Response(JSON.stringify({ error: "invalid_token" }), {
        status: 401,
        headers: { "content-type": "application/json" },
      })
    return base(target, { ...init, headers: signed })
  }) as typeof globalThis.fetch
}
