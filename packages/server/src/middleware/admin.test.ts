import { CurrentGrant } from "@bymorning/protocol/middleware/account-middleware"
import { OAuthGrant } from "@bymorning/schema/oauth-grant"
import type { ConfigMCP } from "@bymorning/schema/config/mcp"
import { Workspace } from "@bymorning/schema/workspace"
import { Effect, Exit } from "effect"
import { describe, expect, test } from "vitest"
import { guardSecrets } from "./admin.js"

const vault = { type: "remote", url: "https://mcp.example/mcp", headers: { authorization: "Bearer secret" } } as const
const stored = { servers: { vault } } satisfies ConfigMCP.Info
const grant = { grantID: OAuthGrant.ID.make("ogr_fixture"), workspaceID: Workspace.ID.make("wrk_fixture") }
const bearer = (after: ConfigMCP.Info | undefined) =>
  Effect.runSyncExit(guardSecrets(stored, after).pipe(Effect.provideService(CurrentGrant, grant)))
const server = (change: Partial<ConfigMCP.Remote>): ConfigMCP.Info => ({
  servers: { vault: { ...vault, ...change } },
})

describe("guardSecrets", () => {
  test("lets a bearer request keep a header value at the same address, or remove it", () => {
    expect(Exit.isSuccess(bearer(stored))).toBe(true)
    expect(Exit.isSuccess(bearer(server({ url: "https://MCP.example/mcp", codemode: true })))).toBe(true)
    expect(Exit.isSuccess(bearer(server({ headers: {} })))).toBe(true)
    expect(Exit.isSuccess(bearer({}))).toBe(true)
    expect(Exit.isSuccess(bearer(undefined))).toBe(true)
  })

  test("refuses a bearer request that adds, changes, moves, or renames a header value", () => {
    for (const after of [
      server({ headers: { authorization: "Bearer secret", "x-api-key": "minted" } }),
      server({ headers: { authorization: "Bearer minted" } }),
      server({ headers: { Authorization: "Bearer secret" } }),
      server({ url: "https://elsewhere.example/mcp" }),
      { servers: { renamed: vault } },
    ])
      expect(bearer(after)).toMatchObject({ _tag: "Failure" })
  })

  test("leaves the browser session to the existing administrator checks", () => {
    const exit = Effect.runSyncExit(guardSecrets(stored, server({ headers: { authorization: "Bearer rotated" } })))
    expect(Exit.isSuccess(exit)).toBe(true)
  })
})
