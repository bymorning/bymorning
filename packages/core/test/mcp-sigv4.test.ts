import { describe, expect, it } from "@effect/vitest"
import { NodeCrypto } from "@effect/platform-node"
import { Account } from "@bymorning/schema/account"
import { AwsRegion } from "@bymorning/schema/aws-region"
import type { ConfigMCP } from "@bymorning/schema/config/mcp"
import { HostPattern } from "@bymorning/schema/host-pattern"
import { Integration as IntegrationSchema } from "@bymorning/schema/integration"
import { Event as McpEvent } from "@bymorning/schema/outbound-mcp"
import { User } from "@bymorning/schema/user"
import { Workspace } from "@bymorning/schema/workspace"
import { SigV4 } from "@bymorning/util/aws/sigv4"
import { LayerNode } from "@bymorning/util/effect/layer-node"
import { Context, Effect, Fiber, Layer, Stream } from "effect"
import { Actor } from "../src/actor.js"
import { AwsCredential } from "../src/aws-credential.js"
import * as Bus from "../src/bus.js"
import * as Credential from "../src/credential.js"
import { GoogleCredential } from "../src/google-credential.js"
import type { Installation } from "../src/installation.js"
import type { IntegrationOAuthCallback } from "../src/integration-oauth-callback.js"
import * as Integration from "../src/integration.js"
import * as Mcp from "../src/mcp.js"
import { McpSigV4 } from "../src/mcp/sigv4.js"
import { OutboundMCPSettings } from "../src/outbound-mcp-settings.js"
import * as AppProcess from "../src/util/process.js"
import { installationOf } from "./fixture/installation.js"
import { offlineAccount } from "./fixtures/offline-account.js"
import { server } from "./mcp/transport.js"

const workspaceID = Workspace.ID.make("wrk_mcp_sigv4")
const tool = { name: "lookup", description: "Look something up", inputSchema: { type: "object" } }
const region = AwsRegion.make("us-gov-west-1")
const gateway = "https://abc-123.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com/mcp"
const admitted = { deployment: { hosts: [HostPattern.make("*.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com")] } }
const stored = { accessKeyId: "AKIDSTORED", secretAccessKey: "stored-secret", sessionToken: "stored-session" }
const deployed = { accessKeyId: "AKIDDEPLOYMENT", secretAccessKey: "deployment-secret", sessionToken: "deployment-session" }

/** In-memory Credentials shared by every graph in one test. */
const credentials = () =>
  Layer.sync(Credential.Service, () => {
    const values = new Map<Credential.ID, Credential.Info>()
    return Credential.Service.of({
      client: {
        configured: () => Effect.succeed([]),
        resolve: () => Effect.succeed({}),
        put: () => Effect.void,
        remove: () => Effect.succeed(false),
      },
      all: () => Effect.sync(() => [...values.values()]),
      list: (integrationID, scope) =>
        Effect.sync(() =>
          [...values.values()].filter(
            (item) => item.integrationID === integrationID && (scope === undefined || item.scope === scope),
          ),
        ),
      get: (id) => Effect.sync(() => values.get(id)),
      create: (input) =>
        Effect.sync(() => {
          const created = new Credential.Info({
            id: Credential.ID.create(),
            integrationID: input.integrationID,
            label: input.label ?? "default",
            scope: input.scope ?? "workspace",
            active: true,
            value: input.value,
          })
          values.set(created.id, created)
          return created
        }),
      activate: () => Effect.void,
      update: () => Effect.void,
      updateOAuth: () => Effect.succeed(false),
      removeOAuth: () => Effect.succeed(false),
      refreshOAuth: () => Effect.die("unused"),
      remove: (id) => Effect.sync(() => void values.delete(id)),
      discard: (integrationID) =>
        Effect.sync(() => {
          for (const [id, item] of values) if (item.integrationID === integrationID) values.delete(id)
        }),
      connected: () => Effect.succeed([]),
    })
  })

/** A Workspace administrator's graph with a counting deployment credential source. */
const graph = (policy: { value: Installation.Policy } = { value: {} }) =>
  Effect.gen(function* () {
    const resolved: string[] = []
    const source: AwsCredential.Source = {
      resolve: (requested) => Effect.sync(() => (resolved.push(requested), deployed)),
    }
    const context = yield* Layer.build(
      Integration.layer.pipe(
        Layer.provide(AwsCredential.layer(source)),
        Layer.provide(GoogleCredential.layer(GoogleCredential.unavailable)),
        Layer.provideMerge(
          Layer.mergeAll(
            credentials(),
            Bus.layer.pipe(Layer.provide(NodeCrypto.layer), Layer.orDie),
            LayerNode.compile(AppProcess.node),
            Layer.succeed(Actor.Binding.Service, {
              workspaceID,
              accountID: Account.ID.make("acc_admin"),
              userID: User.ID.make("usr_admin"),
              role: "admin",
            }),
          ),
        ),
      ),
    )
    const integration = Context.get(context, Integration.Service)
    const bus = Context.get(context, Bus.Service)
    const installation = installationOf(policy)
    const mcp = yield* Mcp.make({
      installation,
      integration,
      credential: Context.get(context, Credential.Service),
      oauthCallback: {} as IntegrationOAuthCallback.Interface,
      owner: { workspaceID, accountID: Account.ID.make("acc_admin"), pluginID: "test" },
      bus,
      account: offlineAccount(),
    })
    const status = (name: string) => Effect.map(mcp.servers(), (items) => items.find((item) => item.name === name))
    /** Store a Workspace AWS credential and wait for the reconnect it triggers. */
    const store = (name: string, url: string) =>
      Effect.gen(function* () {
        const changed = yield* (yield* bus.subscribe(McpEvent.ToolsChanged)).pipe(
          Stream.runHead,
          Effect.forkChild({ startImmediately: true }),
        )
        yield* integration.connection.awsSigV4({
          integrationID: IntegrationSchema.ID.make(Mcp.identity(name, url)),
          methodID: McpSigV4.methodID,
          region,
          ...stored,
          scope: "workspace",
        })
        yield* Fiber.join(changed)
      })
    return { integration, installation, mcp, status, store, resolved }
  })

const signed = (url: string, extra: Partial<ConfigMCP.Remote> = {}): ConfigMCP.Remote => ({
  type: "remote",
  url,
  oauth: false,
  codemode: false,
  sigv4: { service: "bedrock-agentcore", region },
  ...extra,
})

/** Re-sign a recorded request over the headers its signature names and compare the result. */
const verify = (origin: string, request: { method: string; url: string; headers: Readonly<Record<string, string>>; body: string }) =>
  Effect.gen(function* () {
    const authorization = request.headers.authorization ?? ""
    const names = /SignedHeaders=([^,]+)/.exec(authorization)?.[1]?.split(";") ?? []
    const headers = Object.fromEntries(
      names.filter((name) => name !== "host" && name !== "x-amz-date" && name !== "x-amz-security-token")
        .map((name) => [name, request.headers[name] ?? ""]),
    )
    const expected = yield* SigV4.sign({
      method: request.method,
      url: new URL(request.url, origin).href,
      headers,
      body: request.body,
      service: "bedrock-agentcore",
      region,
      credential: stored,
      datetime: request.headers["x-amz-date"]!,
    })
    return expected.authorization === authorization
  })

describe("Mcp AWS SigV4", () => {
  it.effect("signs initialize, tool calls, the SSE stream and the session close with the stored credential", () =>
    Effect.gen(function* () {
      const fixture = yield* server(tool)
      const admin = yield* graph()
      yield* admin.mcp.transform((editor) => editor.set("gateway", signed(fixture.url)))
      expect(yield* admin.status("gateway")).toMatchObject({ status: "needs_auth", auth: "sigv4" })
      expect(fixture.requests).toHaveLength(0)

      const info = yield* admin.integration.get(IntegrationSchema.ID.make(Mcp.identity("gateway", fixture.url)))
      expect(info?.connectionPolicy).toBe("member-or-workspace")
      expect(info?.methods).toEqual([
        expect.objectContaining({ id: McpSigV4.methodID, type: "aws-sigv4", region: expect.objectContaining({ default: region }) }),
      ])

      yield* admin.store("gateway", fixture.url)
      expect(yield* admin.status("gateway")).toMatchObject({ status: "connected", auth: "sigv4" })
      const result = yield* admin.mcp.callTool({ server: "gateway", name: "lookup", args: { q: "x" } })
      expect(result.structured).toEqual({ answer: 42 })
      yield* Effect.promise(() => fixture.waitForSSE(0))
      // Removing the server closes its session with a signed DELETE.
      yield* admin.mcp.transform((editor) => editor.remove("gateway"))

      const methods = new Set(fixture.requests.map((request) => request.method))
      expect([...methods].toSorted()).toEqual(["DELETE", "GET", "POST"])
      const origin = new URL(fixture.url).origin
      for (const request of fixture.requests) {
        expect(request.headers.authorization).toMatch(
          /^AWS4-HMAC-SHA256 Credential=AKIDSTORED\/\d{8}\/us-gov-west-1\/bedrock-agentcore\/aws4_request, SignedHeaders=/,
        )
        expect(request.headers["x-amz-date"]).toMatch(/^\d{8}T\d{6}Z$/)
        expect(request.headers["x-amz-security-token"]).toBe("stored-session")
        expect(yield* verify(origin, request)).toBe(true)
      }
      expect(fixture.requests.some((request) => request.method === "POST" && request.body.includes('"tools/call"'))).toBe(true)
      // The deployment identity was never consulted for a host Deployment Admission does not admit.
      expect(admin.resolved).toEqual([])
    }),
  )

  it.effect("reports a refused signature as rejected and never falls back to another identity", () =>
    Effect.gen(function* () {
      const fixture = yield* server(tool, { reject: () => 403 })
      const admin = yield* graph()
      yield* admin.mcp.transform((editor) => editor.set("gateway", signed(fixture.url)))
      yield* admin.store("gateway", fixture.url)
      expect(yield* admin.status("gateway")).toMatchObject({ status: "failed", error: McpSigV4.rejected })
      expect(fixture.requests.every((request) => request.headers.authorization?.includes("AKIDSTORED"))).toBe(true)
      expect(admin.resolved).toEqual([])
    }),
  )

  it.effect("[SEC-MCP-01] never signs with the deployment identity for a host Deployment Admission does not admit", () =>
    Effect.gen(function* () {
      const admin = yield* graph()
      const config = signed(gateway)
      yield* admin.mcp.transform((editor) => editor.set("gateway", config))
      expect(yield* admin.status("gateway")).toMatchObject({ status: "needs_auth", integrationID: Mcp.identity("gateway", gateway) })

      const sent: Array<Headers> = []
      const fetch = McpSigV4.fetch(admin, {
        id: Integration.ID.make(Mcp.identity("gateway", gateway)),
        url: gateway,
        service: "bedrock-agentcore",
        region,
        base: async (_input, init) => (sent.push(new Headers(init?.headers)), new Response("{}")),
      })
      const response = yield* Effect.promise(() => fetch(new URL(gateway), { method: "POST", body: "{}" }))
      expect(response.status).toBe(401)
      expect(sent).toEqual([])
      expect(admin.resolved).toEqual([])
    }),
  )

  it.effect("[SEC-MCP-02] signs an admitted host with the deployment identity, resolved for each request", () =>
    Effect.gen(function* () {
      const policy = { value: admitted as Installation.Policy }
      const admin = yield* graph(policy)
      yield* McpSigV4.register(admin.integration, "gateway", signed(gateway), region)
      const sent: Array<Headers> = []
      const fetch = McpSigV4.fetch(admin, {
        id: Integration.ID.make(Mcp.identity("gateway", gateway)),
        url: gateway,
        service: "bedrock-agentcore",
        region,
        base: async (_input, init) => (sent.push(new Headers(init?.headers)), new Response("{}")),
      })
      for (const _ of [1, 2]) yield* Effect.promise(() => fetch(new URL(gateway), { method: "POST", body: "{}" }))
      expect(sent.map((headers) => headers.get("authorization"))).toEqual([
        expect.stringMatching(/Credential=AKIDDEPLOYMENT\/\d{8}\/us-gov-west-1\/bedrock-agentcore\/aws4_request/),
        expect.stringMatching(/Credential=AKIDDEPLOYMENT\//),
      ])
      expect(sent[0]?.get("x-amz-security-token")).toBe("deployment-session")
      expect(admin.resolved).toHaveLength(2)

      // Revoking admission applies to the very next request.
      policy.value = {}
      const response = yield* Effect.promise(() => fetch(new URL(gateway), { method: "POST", body: "{}" }))
      expect(response.status).toBe(401)
      expect(sent).toHaveLength(2)
    }),
  )

  it.effect("[SEC-MCP-03] a stored credential signs a host Deployment Admission does not admit, ahead of the deployment", () =>
    Effect.gen(function* () {
      const host = "https://api.example.com/mcp"
      for (const policy of [{}, { deployment: { hosts: [HostPattern.make("api.example.com")] } }]) {
        const admin = yield* graph({ value: policy })
        yield* McpSigV4.register(admin.integration, "api", signed(host, { sigv4: { service: "execute-api", region } }), region)
        yield* admin.integration.connection.awsSigV4({
          integrationID: IntegrationSchema.ID.make(Mcp.identity("api", host)),
          region,
          ...stored,
          scope: "workspace",
        })
        const sent: Array<Headers> = []
        const fetch = McpSigV4.fetch(admin, {
          id: Integration.ID.make(Mcp.identity("api", host)),
          url: host,
          service: "execute-api",
          region,
          base: async (_input, init) => (sent.push(new Headers(init?.headers)), new Response("{}")),
        })
        yield* Effect.promise(() => fetch(new URL(host), { method: "POST", body: "{}" }))
        expect(sent[0]?.get("authorization")).toMatch(/Credential=AKIDSTORED\/\d{8}\/us-gov-west-1\/execute-api\//)
        expect(admin.resolved).toEqual([])
      }
    }),
  )

  it.effect("stores AWS credentials only through the server's own SigV4 method", () =>
    Effect.gen(function* () {
      const admin = yield* graph()
      yield* McpSigV4.register(admin.integration, "gateway", signed(gateway), region)
      const error = yield* admin.integration.connection
        .awsSigV4({
          integrationID: IntegrationSchema.ID.make(Mcp.identity("gateway", gateway)),
          methodID: IntegrationSchema.BedrockAwsSigV4MethodID,
          region,
          ...stored,
          scope: "workspace",
        })
        .pipe(Effect.flip)
      expect(error._tag).toBe("Integration.Authorization")
      expect((yield* admin.integration.connection.active(IntegrationSchema.ID.make(Mcp.identity("gateway", gateway))))).toBeUndefined()
    }),
  )

  it.effect("replaces any signature headers already on a request", () =>
    Effect.gen(function* () {
      const admin = yield* graph()
      yield* McpSigV4.register(admin.integration, "gateway", signed(gateway), region)
      yield* admin.integration.connection.awsSigV4({
        integrationID: IntegrationSchema.ID.make(Mcp.identity("gateway", gateway)),
        region,
        accessKeyId: stored.accessKeyId,
        secretAccessKey: stored.secretAccessKey,
        scope: "workspace",
      })
      const sent: Array<Headers> = []
      const fetch = McpSigV4.fetch(admin, {
        id: Integration.ID.make(Mcp.identity("gateway", gateway)),
        url: gateway,
        service: "bedrock-agentcore",
        region,
        base: async (_input, init) => (sent.push(new Headers(init?.headers)), new Response("{}")),
      })
      const stale = { authorization: "Bearer stale", "x-amz-security-token": "stale", "x-amz-content-sha256": "stale" }
      yield* Effect.promise(() => fetch(new URL(gateway), { method: "POST", body: "{}", headers: stale }))
      expect(sent[0]?.get("authorization")).toMatch(/^AWS4-HMAC-SHA256 Credential=AKIDSTORED\//)
      expect(sent[0]?.has("x-amz-security-token")).toBe(false)
      expect(sent[0]?.has("x-amz-content-sha256")).toBe(false)
    }),
  )

  it.effect("[SEC-MCP-04] refuses to sign a request to any other origin", () =>
    Effect.gen(function* () {
      const admin = yield* graph({ value: admitted as Installation.Policy })
      yield* McpSigV4.register(admin.integration, "gateway", signed(gateway), region)
      const sent: Array<string> = []
      const fetch = McpSigV4.fetch(admin, {
        id: Integration.ID.make(Mcp.identity("gateway", gateway)),
        url: gateway,
        service: "bedrock-agentcore",
        region,
        base: async (input) => (sent.push(String(input)), new Response("{}")),
      })
      for (const other of [
        "https://other.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com/mcp",
        "https://abc-123.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com:8443/mcp",
        "http://abc-123.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com/mcp",
      ]) {
        const exit = yield* Effect.tryPromise(() => fetch(new URL(other), { method: "POST", body: "{}" })).pipe(Effect.exit)
        expect(exit._tag).toBe("Failure")
      }
      expect(sent).toEqual([])
      expect(admin.resolved).toEqual([])
    }),
  )

  it.effect("[SEC-MCP-05] refuses SigV4 with OAuth, Member Values, signature headers, plain HTTP or no region", () =>
    Effect.gen(function* () {
      const config = { mcp: { put: () => Effect.die("must not be saved") } } as never
      const actor = {} as never
      const sigv4 = { service: "bedrock-agentcore", region }
      const cases: Array<[OutboundMCPSettings.PutInput, string]> = [
        [{ name: "g", url: gateway, sigv4 }, "A server cannot combine OAuth with AWS SigV4; set oauth to false"],
        [{ name: "g", url: gateway, oauth: false, sigv4, headers: { Token: "${TOKEN}" } }, "A server cannot combine AWS SigV4 with member values"],
        [{ name: "g", url: gateway, oauth: false, sigv4, headers: { Who: "${member.email}" } }, "A server cannot combine AWS SigV4 with member values"],
        [{ name: "g", url: gateway, oauth: false, sigv4, headers: { Authorization: "Bearer x" } }, "AWS SigV4 signs Authorization; remove it from the server's headers"],
        [{ name: "g", url: gateway, oauth: false, sigv4, headers: { "X-Amz-Security-Token": "x" } }, "AWS SigV4 signs X-Amz-Security-Token; remove it from the server's headers"],
        [{ name: "g", url: "http://gateway.example.com/mcp", oauth: false, sigv4 }, "An AWS SigV4 server must use an HTTPS URL"],
        [{ name: "g", url: "https://api.example.com/mcp", oauth: false, sigv4: { service: "execute-api" } }, "Set the AWS SigV4 region; the server URL does not name one AWS Region"],
      ]
      for (const [input, message] of cases) {
        const error = yield* OutboundMCPSettings.put(config, input, actor).pipe(Effect.flip)
        expect(error.message).toBe(message)
      }
    }),
  )

  it.effect("infers the signing region from the one hostname label that is an AWS Region", () =>
    Effect.gen(function* () {
      const saved: Array<ConfigMCP.Remote> = []
      const config = { mcp: { put: (_name: string, server: ConfigMCP.Remote) => Effect.sync(() => void saved.push(server)) } } as never
      yield* OutboundMCPSettings.put(config, { name: "g", url: gateway, oauth: false, sigv4: { service: "bedrock-agentcore" } }, {} as never)
      expect(saved).toEqual([{ type: "remote", url: gateway, oauth: false, sigv4: { service: "bedrock-agentcore" } }])
      const admin = yield* graph()
      yield* admin.mcp.transform((editor) => editor.set("gateway", saved[0]!))
      const info = yield* admin.integration.get(IntegrationSchema.ID.make(Mcp.identity("gateway", gateway)))
      expect(info?.methods[0]).toMatchObject({ region: { default: "us-gov-west-1" } })
    }),
  )

  it.effect("[SEC-MCP-06] discards stored credentials when a server's URL, authentication or signing changes", () =>
    Effect.gen(function* () {
      const discarded: Array<string> = []
      const credential = { discard: (id: string) => Effect.sync(() => void discarded.push(id)) } as unknown as Credential.Interface
      const base = signed(gateway)
      const before = { servers: { gateway: base } }
      const changes: Array<[ConfigMCP.Remote | undefined, boolean]> = [
        [base, false],
        [{ ...base, timeout: { startup: 5_000 } }, false],
        [{ ...base, url: "https://xyz-9.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com/mcp" }, true],
        [{ ...base, sigv4: { service: "execute-api", region } }, true],
        [{ ...base, sigv4: { service: "bedrock-agentcore", region: AwsRegion.make("us-gov-east-1") } }, true],
        [{ type: "remote", url: gateway, oauth: false }, true],
        [{ type: "remote", url: gateway }, true],
        [undefined, true],
      ]
      for (const [next, expected] of changes) {
        discarded.length = 0
        yield* OutboundMCPSettings.prune(credential, before, { servers: next === undefined ? {} : { gateway: next } })
        expect(discarded).toEqual(expected ? [Mcp.identity("gateway", gateway)] : [])
      }
      // The same holds in reverse: an OAuth server's tokens never stay under a SigV4 Integration.
      discarded.length = 0
      yield* OutboundMCPSettings.prune(credential, { servers: { gateway: { type: "remote", url: gateway } } }, before)
      expect(discarded).toEqual([Mcp.identity("gateway", gateway)])
    }),
  )
})
