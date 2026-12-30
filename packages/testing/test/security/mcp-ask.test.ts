/**
 * Inbound MCP approvals of Tools set to Ask. With `web` approvals the call waits on a browser Form. A token that
 * reaches only the Gateways cannot reply to it; a Configured Client's `api` token can, which is why `web` trusts
 * such a client as `client` does. Each test carries a stable [SEC-MCPASK-nn] identifier for compliance reports.
 */
import { Form } from "@bymorning/schema/form"
import { OAuthAuthorization } from "@bymorning/schema/oauth-authorization"
import { OAuthClient } from "@bymorning/schema/oauth-client"
import type { Workspace } from "@bymorning/schema/workspace"
import { Effect } from "effect"
import { createHash, randomBytes } from "node:crypto"
import { expect, test } from "vitest"
import { TestApp } from "../../src/application.js"
import { TestHTTP } from "../../src/http.js"
import { TestMCP } from "../../src/mcp.js"
import { ToolScenario } from "../../src/scenario/tool.js"

const configured = {
  id: OAuthClient.ID.make("ocl_approver"),
  name: "approver",
  redirectUris: ["http://127.0.0.1/callback"],
} as const satisfies OAuthClient.Configured

/** One access token through the public flow: registration unless a client is named, authorize, consent, exchange. */
const token = (app: TestApp.Interface, input: { workspaceID: Workspace.ID; clientID?: string; scope?: string }) =>
  Effect.tryPromise(async () => {
    const redirectURI = "http://127.0.0.1/callback"
    const clientID =
      input.clientID ??
      (
        (await (
          await fetch(new URL("/oauth/register", app.origin), {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ redirect_uris: [redirectURI], client_name: "Registered fixture" }),
          })
        ).json()) as { client_id: string }
      ).client_id
    const verifier = randomBytes(32).toString("base64url")
    const authorize = new URL("/oauth/authorize", app.origin)
    authorize.search = new URLSearchParams({
      response_type: "code",
      client_id: clientID,
      redirect_uri: redirectURI,
      code_challenge: createHash("sha256").update(verifier).digest("base64url"),
      code_challenge_method: "S256",
      ...(input.scope === undefined ? {} : { scope: input.scope }),
    }).toString()
    const redirect = await fetch(authorize, { redirect: "manual" })
    const requestID = new URL(redirect.headers.get("location")!).searchParams.get("request")
    if (requestID === null) throw new Error("OAuth authorize did not issue a request")
    const approval = await app.client["api.oauth"].approve({
      requestID: OAuthAuthorization.ID.make(requestID),
      workspaceID: input.workspaceID,
    })
    const exchange = await fetch(new URL("/oauth/token", app.origin), {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: new URL(approval.url).searchParams.get("code")!,
        code_verifier: verifier,
        client_id: clientID,
        redirect_uri: redirectURI,
      }),
    })
    if (exchange.status !== 200) throw new Error(`OAuth code exchange failed: ${exchange.status}`)
    return (await exchange.json()) as { access_token: string; scope: string }
  })

test("[SEC-MCPASK-16] only a token with API access can reply to a web approval Form", async ({ signal }) => {
  await Effect.runPromise(
    Effect.gen(function* () {
      const http = yield* TestHTTP.make((_request, response) => response.writeHead(200).end("approved fixture value"))
      const app = yield* TestApp.make({ plugins: [ToolScenario.plugin(http.origin)], oauthClients: [configured] })
      const data = yield* ToolScenario.make(app)
      const workspace = data.owner.properties.workspaceID
      const config = yield* Effect.tryPromise(() => app.client["api.config"].get())
      yield* Effect.tryPromise(() =>
        app.client["api.config"].update({
          ...config,
          permissions: [
            { action: "execute", resource: "*", effect: "allow" },
            { action: "fixture.http", resource: "*", effect: "ask" },
          ],
          mcp: { ...config.mcp, inbound: { approvals: "web" } },
        }),
      )
      const mcp = yield* TestMCP.connect(app, workspace)
      const first = yield* Effect.tryPromise(() => mcp.callTool({ name: "fixture_http", arguments: {} }))
      const pending = first.structuredContent as { status: string; mode: string; url: string; continuation: string }
      expect(pending).toMatchObject({ status: "pending", mode: "browser" })
      const formID = Form.ID.make(pending.url.split("/").at(-1)!)
      const reply = (bearer: string) =>
        Effect.promise(() =>
          fetch(new URL(`/api/form/${formID}/reply?workspace=${workspace}`, app.origin), {
            method: "POST",
            headers: { authorization: `Bearer ${bearer}`, "content-type": "application/json" },
            body: JSON.stringify({ answer: { __bymorning_gateway_action: "accept" } }),
          }),
        )

      // A token that reaches only the Gateways, such as the MCP client's own, is refused on the Form route.
      const gateway = yield* token(app, { workspaceID: workspace })
      expect(gateway.scope).toBe("gateway")
      expect((yield* reply(gateway.access_token)).status).toBe(401)
      expect(yield* Effect.tryPromise(() => app.client.form.caller.state({ workspace, formID }))).toEqual({
        status: "pending",
      })
      expect(http.requests()).toHaveLength(0)

      // A Configured Client's api token acts as the member on the Protocol API, so it can approve the call itself.
      const api = yield* token(app, { workspaceID: workspace, clientID: configured.id, scope: "api" })
      expect(api.scope).toBe("gateway api")
      expect((yield* reply(api.access_token)).status).toBe(204)
      const resumed = yield* Effect.tryPromise(() =>
        mcp.callTool({ name: "mcp_resume", arguments: { continuation: pending.continuation } }),
      )
      expect(resumed.isError).not.toBe(true)
      expect(JSON.stringify(resumed.content)).toContain("approved fixture value")
      expect(http.requests()).toHaveLength(1)
    }).pipe(Effect.scoped),
    { signal },
  )
}, 90_000)
