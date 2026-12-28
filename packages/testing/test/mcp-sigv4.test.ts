import type { ByMorningClient } from "@bymorning/client"
import { Audit } from "@bymorning/core/audit"
import { Mcp } from "@bymorning/core/mcp"
import { Auth } from "@bymorning/schema/auth"
import { AwsRegion } from "@bymorning/schema/aws-region"
import { Integration } from "@bymorning/schema/integration"
import type { Workspace } from "@bymorning/schema/workspace"
import { SigV4 } from "@bymorning/util/aws/sigv4"
import { Effect, Stream } from "effect"
import { expect, test } from "vitest"
import { TestApp } from "../src/application.js"
import { TestMCP } from "../src/mcp.js"
import { TestUpstream } from "../src/upstream.js"

const call = <A>(run: () => Promise<A>) => Effect.tryPromise(run)
const region = AwsRegion.make("us-gov-west-1")
const service = "bedrock-agentcore"
const credential = { accessKeyId: "AKIDWORKSPACE", secretAccessKey: "workspace-secret", sessionToken: "workspace-session" }

/** Accept only requests whose SigV4 signature verifies against the Workspace credential. */
const verified = async (request: TestUpstream.Received) => {
  const authorization = request.headers.authorization ?? ""
  const names = /SignedHeaders=([^,]+)/.exec(authorization)?.[1]?.split(";") ?? []
  const date = request.headers["x-amz-date"]
  if (date === undefined || !authorization.startsWith(`AWS4-HMAC-SHA256 Credential=${credential.accessKeyId}/`)) return false
  const expected = await Effect.runPromise(
    SigV4.sign({
      method: request.method,
      url: request.url,
      headers: Object.fromEntries(
        names
          .filter((name) => name !== "host" && name !== "x-amz-date" && name !== "x-amz-security-token")
          .map((name) => [name, request.headers[name] ?? ""]),
      ),
      body: request.body,
      service,
      region,
      credential,
      datetime: date,
    }),
  )
  return expected.authorization === authorization && request.headers["x-amz-security-token"] === credential.sessionToken
}

/** Read one client's server status once it has settled. */
const settled = (client: ByMorningClient, workspace: Workspace.ID, server: string) =>
  Effect.scoped(
    Effect.gen(function* () {
      const changes = yield* Stream.fromAsyncIterable(
        client.event.subscribe({ workspace }),
        (cause) => new TestApp.RequestError({ message: "Workspace Event stream failed", cause }),
      ).pipe(
        Stream.filter((event) => event.type === "mcp.status.changed"),
        Stream.toPull,
      )
      while (true) {
        const status = (yield* call(() => client.mcp.servers.list({ workspace }))).find((item) => item.name === server)
        if (status !== undefined && status.status !== "pending") return status
        yield* changes
      }
    }),
  )

test("a Workspace administrator adds an AWS SigV4 server and a Tool call reaches it signed", async ({ signal }) => {
  await Effect.runPromise(
    Effect.gen(function* () {
      const upstream = yield* TestUpstream.make({ authenticate: verified })
      const app = yield* TestApp.make()
      const owner = yield* app.login()
      const workspace = owner.properties.workspaceID
      yield* call(() => app.client.user.invite({ email: Auth.Email.make("member@bymorning.ai"), role: "member" }))
      const memberClient = app.clientFor()
      yield* app.login(memberClient, { subject: Auth.Sub.make("test-member"), email: Auth.Email.make("member@bymorning.ai") })

      yield* call(() =>
        app.client.mcp.servers.put({
          workspace,
          server: "gateway",
          url: upstream.url.href,
          oauth: false,
          sigv4: { service, region },
        }),
      )
      const integrationID = Integration.ID.make(Mcp.identity("gateway", upstream.url.href))
      expect(yield* settled(app.client, workspace, "gateway")).toMatchObject({
        status: "needs_auth",
        auth: "sigv4",
        integrationID,
      })
      // Without a Connection the server is never contacted.
      expect(upstream.requests()).toEqual([])

      // Only a Workspace administrator stores the shared AWS credential.
      const refused = yield* call(() =>
        memberClient.integration.connect.awsSigV4({
          workspace,
          integrationID,
          methodID: Integration.MethodID.make("aws-sigv4"),
          region,
          ...credential,
          scope: "workspace",
        }),
      ).pipe(Effect.flip)
      expect(refused.cause ?? refused).toMatchObject({ _tag: "ForbiddenError" })

      yield* call(() =>
        app.client.integration.connect.awsSigV4({
          workspace,
          integrationID,
          methodID: Integration.MethodID.make("aws-sigv4"),
          region,
          ...credential,
          scope: "workspace",
        }),
      )
      yield* call(() => app.client.mcp.servers.connect({ workspace, server: "gateway" }))
      expect(yield* settled(app.client, workspace, "gateway")).toMatchObject({ status: "connected", auth: "sigv4" })
      // Members connect with the Workspace credential too.
      yield* call(() => memberClient.mcp.servers.connect({ workspace, server: "gateway" }))
      expect(yield* settled(memberClient, workspace, "gateway")).toMatchObject({ status: "connected", auth: "sigv4" })

      const mcp = yield* TestMCP.connect(app, workspace)
      const result = (yield* call(() =>
        mcp.callTool({
          name: "execute",
          arguments: { description: "Call the gateway", code: "return await tools.gateway.fixture({})" },
        }),
      )) as { readonly isError?: boolean }
      expect(result.isError).not.toBe(true)
      expect(upstream.invocations()).toEqual([{ name: "fixture", arguments: {} }])
      expect(upstream.requests().every((request) => request.authorization?.startsWith("AWS4-HMAC-SHA256 "))).toBe(true)

      // The Audit records the signing scope, never credential material.
      const entries = (yield* app.process(Audit.Service.use((audit) => audit.list({ limit: 100 })))).data
      const update = entries.find((entry) => entry.action === "mcp.update" && entry.target === "gateway")
      expect(update?.detail).toMatchObject({ url: upstream.url.href, sigv4: { service, region } })
      const recorded = JSON.stringify(entries)
      for (const secret of [credential.secretAccessKey, credential.sessionToken]) expect(recorded).not.toContain(secret)
    }).pipe(Effect.scoped),
    { signal },
  )
})
