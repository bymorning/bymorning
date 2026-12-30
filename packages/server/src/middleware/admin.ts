import { ForbiddenError } from "@bymorning/protocol/errors"
import { CurrentGrant } from "@bymorning/protocol/middleware/account-middleware"
import { CurrentActor } from "@bymorning/protocol/middleware/workspace-middleware"
import type { ConfigMCP } from "@bymorning/schema/config/mcp"
import { Effect } from "effect"

/** Require an authenticated Workspace administrator before invoking an operation. */
export const requireAdmin = Effect.gen(function* () {
  const actor = yield* CurrentActor
  if (actor.type !== "user" || actor.properties.role !== "admin") {
    return yield* new ForbiddenError({ message: "Workspace administrator required" })
  }
  return actor
})

/**
 * Present a Core admin-authority refusal (`Actor.ForbiddenError`) as the
 * protocol's 403. Handlers gate with `requireAdmin` first, so this is the
 * defense-in-depth mapping for the domain seam's own refusal.
 */
export const forbidden = (error: { readonly message: string }) =>
  Effect.fail(new ForbiddenError({ message: error.message }))

const address = (url: string) => URL.parse(url)?.href ?? url

/**
 * Shared MCP header values may be secrets, and like Keys and Credentials they outlive an OAuth grant, so only the
 * browser Login Session may store them. A bearer request may keep or remove them but not add or change one. A value
 * is entrusted to its server's address, so moving a server that carries one counts as a change.
 */
export const guardSecrets = (before: ConfigMCP.Info | undefined, after: ConfigMCP.Info | undefined) =>
  Effect.gen(function* () {
    if ((yield* CurrentGrant) === undefined) return
    for (const [name, server] of Object.entries(after?.servers ?? {})) {
      const previous = before?.servers?.[name]
      for (const [header, value] of Object.entries(server.headers ?? {})) {
        if (
          previous !== undefined &&
          address(previous.url) === address(server.url) &&
          previous.headers?.[header] === value
        )
          continue
        return yield* new ForbiddenError({
          message: `Saving the ${header} header of MCP server ${name} requires a signed-in session; an OAuth access token cannot add or change MCP header values`,
        })
      }
    }
  })
