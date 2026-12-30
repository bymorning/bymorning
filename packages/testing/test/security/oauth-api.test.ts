/**
 * OAuth access tokens on the Protocol API. A token's Audience is fixed at consent: `gateway` (LLM and Tool
 * Gateways) for any client, `api` (also the Protocol API) only for a Configured Client the installation declares.
 * A bearer request acts as the grant's member in the grant's Workspace and nowhere else, and never reaches the
 * Account routes or the Key, Credential, and Integration routes, nor stores a shared MCP header value. Each test carries
 * a stable [SEC-OAUTH-API-nn] identifier for compliance reports.
 */
import { Auth } from "@bymorning/schema/auth"
import { Integration } from "@bymorning/schema/integration"
import { OAuthAuthorization } from "@bymorning/schema/oauth-authorization"
import { OAuthClient } from "@bymorning/schema/oauth-client"
import { Provider } from "@bymorning/schema/provider"
import type { Workspace } from "@bymorning/schema/workspace"
import { OAuth } from "@bymorning/core/oauth"
import { Effect } from "effect"
import { createHash, randomBytes } from "node:crypto"
import { expect, test } from "vitest"
import { TestApp } from "../../src/application.js"
import { Chat } from "../../src/scenario/chat.js"

const evening = {
  id: OAuthClient.ID.make("ocl_evening"),
  name: "evening",
  redirectUris: ["http://127.0.0.1/callback"],
} as const satisfies OAuthClient.Configured
const openCode = Integration.ID.make(Provider.OpenCode)

interface Grant {
  readonly clientID: string
  readonly accessToken: string
  readonly refreshToken: string
  readonly scope: string
}

/** The authorize redirect: the consent request ID, or the OAuth error sent back to the client. */
const authorize = async (
  app: TestApp.Interface,
  input: { clientID: string; redirectURI: string; challenge: string; scope?: string },
) => {
  const url = new URL("/oauth/authorize", app.origin)
  url.search = new URLSearchParams({
    response_type: "code",
    client_id: input.clientID,
    redirect_uri: input.redirectURI,
    code_challenge: input.challenge,
    code_challenge_method: "S256",
    state: "fixture",
    ...(input.scope === undefined ? {} : { scope: input.scope }),
  }).toString()
  const response = await fetch(url, { redirect: "manual" })
  if (response.status !== 302) throw new Error(`OAuth authorize answered ${response.status}`)
  const location = new URL(response.headers.get("location")!)
  return { requestID: location.searchParams.get("request"), error: location.searchParams.get("error") }
}

/** One grant through the public flow: optional registration, authorize, consent as the signed-in member, exchange. */
const grant = (
  app: TestApp.Interface,
  input: {
    workspaceID: Workspace.ID
    clientID?: string
    redirectURI?: string
    scope?: string
    /** The signed-in member who consents; the Workspace owner by default. */
    member?: TestApp.Interface["client"]
  },
) =>
  Effect.tryPromise(async (): Promise<Grant> => {
    const redirectURI = input.redirectURI ?? "http://127.0.0.1/callback"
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
    const challenge = createHash("sha256").update(verifier).digest("base64url")
    const { requestID } = await authorize(app, {
      clientID,
      redirectURI,
      challenge,
      ...(input.scope === undefined ? {} : { scope: input.scope }),
    })
    if (requestID === null) throw new Error("OAuth authorize did not issue a request")
    const approval = await (input.member ?? app.client)["api.oauth"].approve({
      requestID: OAuthAuthorization.ID.make(requestID),
      workspaceID: input.workspaceID,
    })
    const code = new URL(approval.url).searchParams.get("code")!
    const exchange = await fetch(new URL("/oauth/token", app.origin), {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        code_verifier: verifier,
        client_id: clientID,
        redirect_uri: redirectURI,
      }),
    })
    if (exchange.status !== 200) throw new Error(`OAuth code exchange failed: ${exchange.status}`)
    const tokens = (await exchange.json()) as { access_token: string; refresh_token: string; scope: string }
    return { clientID, accessToken: tokens.access_token, refreshToken: tokens.refresh_token, scope: tokens.scope }
  })

/** Rotate a grant's refresh token through the public token endpoint. */
const refresh = (app: TestApp.Interface, refreshToken: string, clientID: string) =>
  Effect.tryPromise(async () => {
    const response = await fetch(new URL("/oauth/token", app.origin), {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken, client_id: clientID }),
    })
    if (response.status !== 200) throw new Error(`OAuth refresh failed: ${response.status}`)
    return (await response.json()) as { access_token: string; refresh_token: string; scope: string }
  })

/** A Protocol API request carrying only the bearer token: no cookie, no Origin, as a native client sends it. */
const api = (app: TestApp.Interface, token: string, path: string, init: RequestInit = {}) =>
  fetch(new URL(path, app.origin), {
    ...init,
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json", ...init.headers },
  })

const run = <A, E>(effect: Effect.Effect<A, E, import("effect").Scope.Scope>, signal: AbortSignal) =>
  Effect.runPromise(effect.pipe(Effect.scoped), { signal })

test("[SEC-OAUTH-API-01] only a Configured Client may ask for the api scope; other tokens stay on the Gateways", async ({
  signal,
}) => {
  await run(
    Effect.gen(function* () {
      const app = yield* TestApp.make({ oauthClients: [evening] })
      const owner = yield* app.login()
      const refused = yield* Effect.tryPromise(async () => {
        const registration = await fetch(new URL("/oauth/register", app.origin), {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ redirect_uris: ["http://127.0.0.1/callback"], client_name: "evening" }),
        })
        const { client_id } = (await registration.json()) as { client_id: string }
        return authorize(app, {
          clientID: client_id,
          redirectURI: "http://127.0.0.1/callback",
          challenge: "x".repeat(43),
          scope: "api",
        })
      })
      expect(refused).toEqual({ requestID: null, error: "invalid_scope" })

      // A registered client that asks for nothing, or for scopes ByMorning does not define, gets the Gateways only.
      const registered = yield* grant(app, { workspaceID: owner.properties.workspaceID, scope: "openid mcp" })
      expect(registered.scope).toBe("gateway")
      const response = yield* Effect.promise(() => api(app, registered.accessToken, "/api/session"))
      expect(response.status).toBe(401)
    }),
    signal,
  )
}, 90_000)

test("[SEC-OAUTH-API-02] a Configured Client's token drives Sessions without a cookie or Origin, on any loopback port", async ({
  signal,
}) => {
  await run(
    Effect.gen(function* () {
      const app = yield* TestApp.make({ oauthClients: [evening] })
      const data = yield* Chat.make(app)
      const workspaceID = data.owner.properties.workspaceID
      // Registered as http://127.0.0.1/callback; a native client listens on whatever port it got (RFC 8252 7.3).
      const tokens = yield* grant(app, {
        workspaceID,
        clientID: evening.id,
        redirectURI: "http://127.0.0.1:49152/callback",
        scope: "api",
      })
      expect(tokens.scope).toBe("gateway api")

      const consent = yield* Effect.tryPromise(async () => {
        const { requestID } = await authorize(app, {
          clientID: evening.id,
          redirectURI: "http://127.0.0.1:50000/callback",
          challenge: "y".repeat(43),
          scope: "api",
        })
        return app.client["api.oauth"].request.get({ id: OAuthAuthorization.ID.make(requestID!) })
      })
      expect(consent).toMatchObject({ clientName: "evening", audience: "api", configured: true })

      // An unsafe method with no Origin header: the cookie path's forgery defense does not apply to a bearer token.
      const created = yield* Effect.promise(async () => {
        const response = await api(app, tokens.accessToken, "/api/session", {
          method: "POST",
          body: JSON.stringify({ projectID: data.project.id, model: Chat.model }),
        })
        return { status: response.status, body: (await response.json()) as { id: string } }
      })
      expect(created.status).toBe(201)

      const listed = yield* Effect.promise(async () => {
        const response = await api(app, tokens.accessToken, "/api/session")
        return (await response.json()) as { data: ReadonlyArray<{ id: string }> }
      })
      expect(listed.data.map((session) => session.id)).toEqual(
        expect.arrayContaining([data.session.id, created.body.id]),
      )
      const read = yield* Effect.promise(() => api(app, tokens.accessToken, `/api/session/${data.session.id}`))
      expect(read.status).toBe(200)

      // Both credentials at once is ambiguous and refused, whichever one is valid.
      const both = yield* Effect.promise(() =>
        api(app, tokens.accessToken, "/api/session", {
          // The Login Session cookie name depends on the cookie policy (secure or loopback); send both.
          headers: { cookie: "__Host-bm_auth=unused; bm_local_auth=unused" },
        }),
      )
      expect(both.status).toBe(401)
    }),
    signal,
  )
}, 90_000)

test("[SEC-OAUTH-API-03] a bearer token never reaches Account, installation, Key, Credential, or Integration routes", async ({
  signal,
}) => {
  await run(
    Effect.gen(function* () {
      const app = yield* TestApp.make({ oauthClients: [evening] })
      const owner = yield* app.login()
      const tokens = yield* grant(app, {
        workspaceID: owner.properties.workspaceID,
        clientID: evening.id,
        scope: "api",
      })
      const integration = `/api/integration/${openCode}`
      // Each request is well formed, so only authentication can refuse it. Connecting an Integration creates a
      // Credential, and an Integration OAuth client stores a client secret; both outlive the grant.
      const requests: ReadonlyArray<readonly [string, string, unknown?]> = [
        ["GET", "/api/account"],
        ["GET", "/api/account/grants"],
        ["GET", "/api/workspaces"],
        ["GET", "/api/installation/self"],
        ["GET", "/api/service-account"],
        ["POST", "/api/service-account", { name: "minted" }],
        ["DELETE", "/api/credential/crd_00000000000000000000000000"],
        ["GET", "/api/integration"],
        ["GET", integration],
        ["POST", `${integration}/connect/key`, { key: "minted-key", scope: "member" }],
        ["POST", `${integration}/connect/values`, { values: { TOKEN: "minted-value" } }],
        [
          "POST",
          `${integration}/connect/aws-sigv4`,
          { accessKeyId: "AKIAMINTED", secretAccessKey: "minted-secret", region: "us-east-1" },
        ],
        ["POST", `${integration}/connect/oauth`, { methodID: "oauth" }],
        ["POST", `${integration}/connect/command`, { methodID: "command" }],
        ["PUT", `${integration}/oauth/oauth/client`, { answer: { client_secret: "minted-secret" } }],
        ["DELETE", `${integration}/oauth/oauth/client`],
      ]
      const statuses = yield* Effect.promise(() =>
        Promise.all(
          requests.map(async ([method, path, body]) => {
            const response = await api(app, tokens.accessToken, path, {
              method,
              ...(body === undefined ? {} : { body: JSON.stringify(body) }),
            })
            return [path, method, response.status] as const
          }),
        ),
      )
      for (const [path, method, status] of statuses)
        expect({ path, method, status }).toEqual({ path, method, status: 401 })
      // Nothing was connected on the member's behalf.
      const connected = yield* Effect.tryPromise(() => app.client.integration.get({ integrationID: openCode }))
      expect(connected?.connections ?? []).toEqual([])
    }),
    signal,
  )
}, 90_000)

test("[SEC-OAUTH-API-04] a bearer token reaches only its grant's Workspace, even where its member belongs to others", async ({
  signal,
}) => {
  await run(
    Effect.gen(function* () {
      const app = yield* TestApp.make({ oauthClients: [evening] })
      const data = yield* Chat.make(app)
      const home = data.owner.properties.workspaceID
      // A second account provisions its own Workspace and invites the owner into it.
      const other = app.clientFor()
      const second = yield* app.login(other, {
        subject: Auth.Sub.make("test-member"),
        email: Auth.Email.make("member@bymorning.ai"),
      })
      const elsewhere = second.properties.workspaceID
      expect(elsewhere).not.toBe(home)
      yield* Effect.tryPromise(() =>
        other.user.invite({ workspace: elsewhere, email: Auth.Email.make("owner@bymorning.ai"), role: "member" }),
      )
      // The owner's browser session reaches both Workspaces.
      yield* Effect.tryPromise(() => app.client.session.list({ workspace: elsewhere }))

      // A grant for the second Workspace: its token must not reach the owner's home Workspace.
      const tokens = yield* grant(app, { workspaceID: elsewhere, clientID: evening.id, scope: "api" })
      const selected = yield* Effect.promise(() => api(app, tokens.accessToken, `/api/session?workspace=${home}`))
      expect(selected.status).toBe(401)
      // A persisted Session is bound by its own row, not by a selector, and is refused too.
      const persisted = yield* Effect.promise(() => api(app, tokens.accessToken, `/api/session/${data.session.id}`))
      expect(persisted.status).toBe(401)
      // With no selector, the request lands in the grant's Workspace.
      const own = yield* Effect.promise(async () => {
        const response = await api(app, tokens.accessToken, "/api/session")
        return { status: response.status, body: (await response.json()) as { data: ReadonlyArray<{ id: string }> } }
      })
      expect(own.status).toBe(200)
      expect(own.body.data.map((session) => session.id)).not.toContain(data.session.id)
    }),
    signal,
  )
}, 90_000)

test("[SEC-OAUTH-API-05] removing a Configured Client withdraws its API access, and declaring it again does not restore it", async ({
  signal,
}) => {
  await run(
    Effect.gen(function* () {
      const app = yield* TestApp.make({ oauthClients: [evening] })
      const owner = yield* app.login()
      const tokens = yield* grant(app, {
        workspaceID: owner.properties.workspaceID,
        clientID: evening.id,
        scope: "api",
      })
      expect((yield* Effect.promise(() => api(app, tokens.accessToken, "/api/session"))).status).toBe(200)

      yield* app.process(OAuth.Service.use((oauth) => oauth.configure([])))
      expect((yield* Effect.promise(() => api(app, tokens.accessToken, "/api/session"))).status).toBe(401)
      const refreshed = yield* refresh(app, tokens.refreshToken, evening.id)
      // The grant itself survives on the Gateways; only the API audience is gone.
      expect(refreshed.scope).toBe("gateway")

      // Declaring the client again does not hand `api` back to a grant consented before it was removed.
      yield* app.process(OAuth.Service.use((oauth) => oauth.configure([evening])))
      expect((yield* Effect.promise(() => api(app, refreshed.access_token, "/api/session"))).status).toBe(401)
      expect((yield* refresh(app, refreshed.refresh_token, evening.id)).scope).toBe("gateway")
      // A new consent is the way back.
      const consented = yield* grant(app, {
        workspaceID: owner.properties.workspaceID,
        clientID: evening.id,
        scope: "api",
      })
      expect(consented.scope).toBe("gateway api")
      expect((yield* Effect.promise(() => api(app, consented.accessToken, "/api/session"))).status).toBe(200)
    }),
    signal,
  )
}, 90_000)

test("[SEC-OAUTH-API-06] api access lasts only as long as the grant and the membership; a refresh keeps it", async ({
  signal,
}) => {
  await run(
    Effect.gen(function* () {
      const app = yield* TestApp.make({ oauthClients: [evening] })
      const owner = yield* app.login()
      const workspaceID = owner.properties.workspaceID
      const tokens = yield* grant(app, { workspaceID, clientID: evening.id, scope: "api" })

      // A refresh rotates the tokens and keeps the Audience; the new access token still reaches the Protocol API.
      const refreshed = yield* refresh(app, tokens.refreshToken, evening.id)
      expect(refreshed.scope).toBe("gateway api")
      expect((yield* Effect.promise(() => api(app, refreshed.access_token, "/api/session"))).status).toBe(200)

      // Revoking the grant from the member's account settings ends API access on the next request.
      const grants = yield* Effect.tryPromise(() => app.client.account.grant.list())
      expect(grants).toMatchObject([{ clientID: evening.id }])
      yield* Effect.tryPromise(() => app.client.account.grant.revoke({ grantID: grants[0]!.id }))
      expect((yield* Effect.promise(() => api(app, refreshed.access_token, "/api/session"))).status).toBe(401)

      // A member removed from the Workspace loses API access through a grant they consented to before.
      const memberEmail = Auth.Email.make("member@bymorning.ai")
      yield* Effect.tryPromise(() => app.client.user.invite({ email: memberEmail, role: "member" }))
      const memberClient = app.clientFor()
      const member = yield* app.login(memberClient, { subject: Auth.Sub.make("test-member"), email: memberEmail })
      expect(member.properties.workspaceID).toBe(workspaceID)
      const memberTokens = yield* grant(app, { workspaceID, clientID: evening.id, scope: "api", member: memberClient })
      expect((yield* Effect.promise(() => api(app, memberTokens.accessToken, "/api/session"))).status).toBe(200)
      yield* Effect.tryPromise(() => app.client.user.remove({ userID: member.properties.userID }))
      expect((yield* Effect.promise(() => api(app, memberTokens.accessToken, "/api/session"))).status).toBe(401)
    }),
    signal,
  )
}, 90_000)

test("[SEC-OAUTH-API-07] an Audit Entry made through a bearer token names the grant and its client", async ({
  signal,
}) => {
  await run(
    Effect.gen(function* () {
      const app = yield* TestApp.make({ oauthClients: [evening] })
      const data = yield* Chat.make(app)
      const workspaceID = data.owner.properties.workspaceID
      const tokens = yield* grant(app, { workspaceID, clientID: evening.id, scope: "api" })
      const grantID = (yield* Effect.tryPromise(() => app.client.account.grant.list()))[0]!.id

      const created = yield* Effect.promise(async () => {
        const response = await api(app, tokens.accessToken, "/api/session", {
          method: "POST",
          body: JSON.stringify({ projectID: data.project.id, model: Chat.model }),
        })
        return (await response.json()) as { id: string }
      })
      const deleted = yield* Effect.promise(() =>
        api(app, tokens.accessToken, `/api/session/${created.id}`, { method: "DELETE" }),
      )
      expect(deleted.status).toBe(204)
      // The same member deleting through the browser session is recorded without a grant.
      yield* Effect.tryPromise(() => app.client.session.delete({ sessionID: data.session.id }))

      const entries = (yield* Effect.tryPromise(() =>
        app.client["api.audit"].list({ action: "session.delete", limit: 100 }),
      )).data
      const actor = (target: string) => entries.find((entry) => entry.target === target)?.actor
      expect(actor(created.id)).toEqual({
        type: "user",
        accountID: data.owner.properties.accountID,
        userID: data.owner.properties.userID,
        workspaceID,
        grantID,
        clientID: evening.id,
      })
      expect(actor(data.session.id)).toEqual({
        type: "user",
        accountID: data.owner.properties.accountID,
        userID: data.owner.properties.userID,
        workspaceID,
      })
    }),
    signal,
  )
}, 90_000)

test("[SEC-OAUTH-API-08] a bearer token cannot add or change a shared MCP header value, but may keep or remove one", async ({
  signal,
}) => {
  await run(
    Effect.gen(function* () {
      const app = yield* TestApp.make({ oauthClients: [evening] })
      const owner = yield* app.login()
      const workspace = owner.properties.workspaceID
      const tokens = yield* grant(app, { workspaceID: workspace, clientID: evening.id, scope: "api" })
      // Nothing listens here; the server only has to be configured, never reached.
      const url = "http://127.0.0.1:9/mcp"
      const stored = "Bearer stored-secret"
      // The administrator's browser session may store a shared header value.
      yield* Effect.tryPromise(() =>
        app.client.mcp.servers.put({
          workspace,
          server: "vault",
          url,
          oauth: false,
          headers: { authorization: stored },
        }),
      )
      const header = Effect.tryPromise(
        async () => (await app.client["api.config"].get({ workspace })).mcp?.servers?.vault?.headers?.authorization,
      )

      // The token reads the value redacted, even though its member is an administrator.
      type Document = Record<string, unknown> & {
        mcp: { servers: Record<string, { url: string; headers?: Record<string, string> }> }
        compaction: { auto: boolean }
      }
      const read = yield* Effect.promise(async () => {
        const response = await api(app, tokens.accessToken, "/api/config")
        const { default_model: _, model_policy: __, ...document } = (await response.json()) as Document
        return document as Document
      })
      expect(read.mcp.servers.vault?.headers).toEqual({ authorization: "[redacted]" })
      const write = (document: Document) =>
        Effect.promise(async () => {
          const response = await api(app, tokens.accessToken, "/api/config", {
            method: "PUT",
            body: JSON.stringify(document),
          })
          return { status: response.status, body: (await response.json()) as { message?: string } }
        })
      const server = (change: { url?: string; headers?: Record<string, string> }) => ({
        ...read,
        mcp: { ...read.mcp, servers: { vault: { ...read.mcp.servers.vault!, ...change } } },
      })

      // Adding a header, changing a value, or moving the value to another address needs the browser session.
      for (const document of [
        server({ headers: { authorization: "[redacted]", "x-api-key": "minted" } }),
        server({ headers: { authorization: "Bearer minted" } }),
        server({ url: "http://127.0.0.1:10/mcp" }),
      ]) {
        const refused = yield* write(document)
        expect(refused.status).toBe(403)
        expect(refused.body.message).toContain("signed-in session")
      }
      const put = yield* Effect.promise(() =>
        api(app, tokens.accessToken, "/api/mcp/server/vault", {
          method: "PUT",
          body: JSON.stringify({ url, oauth: false, headers: { authorization: "Bearer minted" } }),
        }),
      )
      expect(put.status).toBe(403)
      expect(yield* header).toBe(stored)

      // The redacted document round-trips with another edit, and the stored value survives it.
      const edited = yield* write({ ...read, compaction: { ...read.compaction, auto: !read.compaction.auto } })
      expect(edited.status).toBe(200)
      expect(yield* header).toBe(stored)

      // Removing the value is allowed.
      const removed = yield* write(server({ headers: {} }))
      expect(removed.status).toBe(200)
      expect(yield* header).toBeUndefined()

      // The browser session may also set it through the Config document.
      const config = yield* Effect.tryPromise(() => app.client["api.config"].get({ workspace }))
      yield* Effect.tryPromise(() =>
        app.client["api.config"].update({
          workspace,
          ...config,
          mcp: {
            ...config.mcp,
            servers: { vault: { type: "remote", url, oauth: false, headers: { authorization: stored } } },
          },
        }),
      )
      expect(yield* header).toBe(stored)
    }),
    signal,
  )
}, 90_000)
