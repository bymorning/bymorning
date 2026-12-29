import { ConfigMCP } from "@bymorning/schema/config/mcp"
import { describe, expect, it } from "vitest"
import { enableKey, resolveScope, resolveServers, resolveURL, scopesKey, servers, urlKey } from "../src/google-mcp.js"

describe("google workspace mcp options", () => {
  it("accepts the official HTTPS endpoints", () => {
    for (const server of servers) {
      expect(resolveURL(server.defaultURL, server.defaultURL)).toBe(server.defaultURL)
    }
  })

  it("falls back to the default when unset", () => {
    expect(resolveURL(undefined, servers[0]?.defaultURL ?? "")).toBe(servers[0]?.defaultURL)
  })

  it.each(["http://gmailmcp.googleapis.com/mcp/v1", "not-a-url", 42, true, null])(
    "rejects non-HTTPS or non-string endpoint %s",
    (value) => {
      expect(() => resolveURL(value, "https://gmailmcp.googleapis.com/mcp/v1")).toThrow(
        "Invalid Google Workspace MCP configuration",
      )
    },
  )

  it.each([
    "https://user@gmailmcp.googleapis.com/mcp/v1",
    "https://user:pass@gmailmcp.googleapis.com/mcp/v1",
    "https://gmailmcp.googleapis.com/mcp/v1?key=value",
    "https://gmailmcp.googleapis.com/mcp/v1#fragment",
  ])("rejects endpoint with credentials, query, or fragment %s", (value) => {
    expect(() => resolveURL(value, "https://gmailmcp.googleapis.com/mcp/v1")).toThrow(
      "Invalid Google Workspace MCP configuration",
    )
  })

  it("does not echo the rejected value", () => {
    const rejected = "https://user:secret@gmailmcp.googleapis.com/mcp/v1"
    try {
      resolveURL(rejected, "https://gmailmcp.googleapis.com/mcp/v1")
      expect.unreachable()
    } catch (error) {
      expect(String(error)).not.toContain("secret")
    }
  })

  it("derives distinct option keys per server", () => {
    const keys = new Set(
      servers.flatMap((server) => [enableKey(server.key), urlKey(server.key), scopesKey(server.key)]),
    )
    expect(keys.size).toBe(servers.length * 3)
  })
})

describe("google workspace mcp servers", () => {
  const gmail = servers.find((server) => server.key === "gmail")!

  it("registers every generally available server by default, and Universal Search only when selected", () => {
    expect(resolveServers({}).map((server) => server.name)).toEqual([
      "google.workspace-mcp.gmail",
      "google.workspace-mcp.drive",
      "google.workspace-mcp.docs",
      "google.workspace-mcp.sheets",
      "google.workspace-mcp.slides",
      "google.workspace-mcp.calendar",
      "google.workspace-mcp.chat",
      "google.workspace-mcp.tasks",
      "google.workspace-mcp.people",
    ])
    expect(resolveServers({ "enable-universal": true }).map((server) => server.name)).toContain(
      "google.workspace-mcp.universal",
    )
  })

  it("signs in through the Workspace's Google client with offline access and Google's scopes for the server", () => {
    const servers = resolveServers({ "enable-universal": true })
    for (const server of servers)
      expect(server.config).toMatchObject({
        type: "remote",
        url: expect.stringMatching(/^https:\/\/[a-z]+\.googleapis\.com\/mcp\/v1$/),
        oauth: { client: "workspace", authorization_params: { access_type: "offline", prompt: "consent" } },
      })
    // The host would otherwise mark every server's configuration invalid.
    for (const server of servers) expect(ConfigMCP.oauthProblem(server.config.oauth)).toBeUndefined()
    expect(servers.find((server) => server.name === "google.workspace-mcp.gmail")?.config.oauth).toMatchObject({
      scope: [
        "https://www.googleapis.com/auth/gmail.readonly",
        "https://www.googleapis.com/auth/gmail.compose",
        "https://www.googleapis.com/auth/gmail.modify",
        "https://www.googleapis.com/auth/gmail.settings.basic",
      ].join(" "),
    })
    expect(servers.find((server) => server.name === "google.workspace-mcp.tasks")?.config).toMatchObject({
      url: "https://tasksmcp.googleapis.com/mcp/v1",
      oauth: { scope: "https://www.googleapis.com/auth/tasks.readonly https://www.googleapis.com/auth/tasks" },
    })
  })

  it("narrows a server's scopes but never widens them", () => {
    expect(resolveScope(["gmail.readonly"], gmail)).toBe("https://www.googleapis.com/auth/gmail.readonly")
    for (const value of [
      [],
      ["https://mail.google.com/"],
      ["mail.google.com"],
      ["drive.readonly"],
      "gmail.readonly",
      [1],
    ])
      expect(() => resolveScope(value, gmail)).toThrow("scopes-gmail may list only gmail.readonly")
    expect(() => resolveServers({ "scopes-gmail": ["gmail.send"] })).toThrow(
      "Invalid Google Workspace MCP configuration",
    )
  })
})
