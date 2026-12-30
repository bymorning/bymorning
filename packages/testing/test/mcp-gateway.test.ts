import { Effect, Fiber } from "effect"
import { expect, test } from "vitest"
import { TestApp } from "../src/application.js"
import { TestHTTP } from "../src/http.js"
import { TestMCP } from "../src/mcp.js"
import { ToolScenario } from "../src/scenario/tool.js"
import { Form } from "@bymorning/schema/form"
import { Auth } from "@bymorning/schema/auth"

test("uses negotiated modern MCP elicitation for one and consecutive Tool rounds without the model opt-in", async ({ signal }) => {
  await Effect.runPromise(
    Effect.gen(function* () {
      const http = yield* TestHTTP.make((_request, response) => response.writeHead(200).end("modern fixture value"))
      const app = yield* TestApp.make({ plugins: [ToolScenario.plugin(http.origin)] })
      const data = yield* ToolScenario.make(app)
      const requests: unknown[] = []
      const mcp = yield* TestMCP.connect(app, data.owner.properties.workspaceID, {
        capabilities: { elicitation: { form: {} } },
        versionNegotiation: { mode: { pin: "2026-07-28" } },
        configure: (client) => client.setRequestHandler("elicitation/create", async (request) => {
          requests.push(request.params)
          if (request.params.mode !== "form") throw new Error("Expected form elicitation")
          const fields = request.params.requestedSchema.properties
          const content: Record<string, boolean> = "first" in fields ? { first: true } : { second: true }
          return { action: "accept", content }
        }),
      })

      const result = yield* Effect.tryPromise(() => mcp.callTool({ name: "fixture_elicit_twice", arguments: {} }))
      expect(result.isError).not.toBe(true)
      expect(JSON.stringify(result.content)).toContain("modern fixture value")
      expect(result.structuredContent).toEqual({ output: "modern fixture value" })
      expect(requests).toHaveLength(2)
      expect(http.requests()).toHaveLength(1)
    }).pipe(Effect.scoped),
    { signal },
  )
})

test("keeps a legacy MCP caller on the authenticated browser Form and resumes only after its caller reply", async ({ signal }) => {
  await Effect.runPromise(
    Effect.gen(function* () {
      const http = yield* TestHTTP.make((_request, response) => response.writeHead(200).end("browser fixture value"))
      const app = yield* TestApp.make({ plugins: [ToolScenario.plugin(http.origin)] })
      const data = yield* ToolScenario.make(app)
      const mcp = yield* TestMCP.connect(app, data.owner.properties.workspaceID, { capabilities: {} })
      const first = yield* Effect.tryPromise(() => mcp.callTool({ name: "fixture_elicit", arguments: {} }))
      const pending = first.structuredContent as { status: string; mode: string; url: string; continuation: string }
      expect(pending).toMatchObject({ status: "pending", mode: "browser" })
      expect(pending.url).toMatch(/^http:\/\//)
      // The model reads the link on its own line, and the continuation it resumes with.
      const text = (first.content as Array<{ type: string; text: string }>)[0]!.text
      expect(text).toContain(`\n${pending.url}\n`)
      expect(text).toContain("You cannot answer it for them.")
      expect(text).toContain(`mcp_resume with this continuation and no response:\n${pending.continuation}`)
      const workspace = data.owner.properties.workspaceID
      const formID = Form.ID.make(pending.url.split("/").at(-1)!)
      expect(yield* Effect.tryPromise(() => app.client.form.caller.state({ workspace, formID }))).toEqual({ status: "pending" })
      expect(http.requests()).toHaveLength(0)

      yield* Effect.tryPromise(() => app.client.form.caller.reply({ workspace, formID, answer: { __bymorning_gateway_action: "accept", confirm: true } }))
      const result = yield* Effect.tryPromise(() => mcp.callTool({ name: "mcp_resume", arguments: { continuation: pending.continuation } }))
      expect(result.isError).not.toBe(true)
      expect(JSON.stringify(result.content)).toContain("browser fixture value")
      expect(result.structuredContent).toEqual({ output: "browser fixture value" })
      expect(http.requests()).toHaveLength(1)
    }).pipe(Effect.scoped),
    { signal },
  )
})

test("uses the explicit model relay without native capabilities", async ({ signal }) => {
  await Effect.runPromise(Effect.gen(function* () {
    const http = yield* TestHTTP.make((_request, response) => response.writeHead(200).end("model fixture value"))
    const app = yield* TestApp.make({ plugins: [ToolScenario.plugin(http.origin)] })
    const data = yield* ToolScenario.make(app)
    const mcp = yield* TestMCP.connect(app, data.owner.properties.workspaceID, { capabilities: {}, model: true })
    const first = yield* Effect.tryPromise(() => mcp.callTool({ name: "fixture_elicit", arguments: {} }))
    const pending = first.structuredContent as { status: string; mode: string; request: unknown; continuation: string }
    expect(pending).toMatchObject({ status: "pending", mode: "model", request: { mode: "form" } })
    const result = yield* Effect.tryPromise(() => mcp.callTool({ name: "mcp_resume", arguments: {
      continuation: pending.continuation, response: { action: "accept", answer: { confirm: true } },
    } }))
    expect(result.isError).not.toBe(true)
    expect(JSON.stringify(result.content)).toContain("model fixture value")
    expect(http.requests()).toHaveLength(1)
  }).pipe(Effect.scoped), { signal })
})

test("rejects bad model continuations without settling, and duplicate resumes do not repeat its side effect", async ({ signal }) => {
  await Effect.runPromise(Effect.gen(function* () {
    const http = yield* TestHTTP.make((_request, response) => response.writeHead(200).end("adversarial fixture value"))
    const app = yield* TestApp.make({ plugins: [ToolScenario.plugin(http.origin)] })
    const data = yield* ToolScenario.make(app)
    const mcp = yield* TestMCP.connect(app, data.owner.properties.workspaceID, { elicitation: "model" })
    const first = yield* Effect.tryPromise(() => mcp.callTool({ name: "fixture_elicit", arguments: {} }))
    const pending = first.structuredContent as { continuation: string }

    const tampered = yield* Effect.tryPromise(() => mcp.callTool({ name: "mcp_resume", arguments: {
      continuation: `${pending.continuation}tampered`, response: { action: "accept", answer: { confirm: true } },
    } }))
    expect(tampered.isError).toBe(true)
    const invalid = yield* Effect.tryPromise(() => mcp.callTool({ name: "mcp_resume", arguments: {
      continuation: pending.continuation, response: { action: "accept", answer: { confirm: "yes" } },
    } }))
    expect(invalid.isError).toBe(true)
    expect(http.requests()).toHaveLength(0)

    const response = { continuation: pending.continuation, response: { action: "accept" as const, answer: { confirm: true } } }
    const completed = yield* Effect.tryPromise(() => mcp.callTool({ name: "mcp_resume", arguments: response }))
    expect(completed.isError).not.toBe(true)
    const duplicate = yield* Effect.tryPromise(() => mcp.callTool({ name: "mcp_resume", arguments: response }))
    expect(duplicate).toEqual(completed)
    expect(http.requests()).toHaveLength(1)
  }).pipe(Effect.scoped), { signal })
})

test("an explicit browser query overrides native capabilities without becoming the model relay", async ({ signal }) => {
  await Effect.runPromise(Effect.gen(function* () {
    const http = yield* TestHTTP.make((_request, response) => response.writeHead(200).end("forced browser fixture value"))
    const app = yield* TestApp.make({ plugins: [ToolScenario.plugin(http.origin)] })
    const data = yield* ToolScenario.make(app)
    const mcp = yield* TestMCP.connect(app, data.owner.properties.workspaceID, {
      elicitation: "browser",
      capabilities: { elicitation: { form: {} } },
      versionNegotiation: { mode: { pin: "2026-07-28" } },
    })
    const first = yield* Effect.tryPromise(() => mcp.callTool({ name: "fixture_elicit", arguments: {} }))
    const pending = first.structuredContent as { mode: string; url: string; continuation: string }
    expect(pending).toMatchObject({ mode: "browser" })
    expect(pending).not.toHaveProperty("request")
    const formID = Form.ID.make(pending.url.split("/").at(-1)!)
    const forged = yield* Effect.promise(() => mcp.callTool({ name: "mcp_resume", arguments: {
      continuation: pending.continuation,
      response: { action: "accept", answer: { confirm: true } },
    } })).pipe(Effect.forkScoped({ startImmediately: true }))
    // Browser responses are intentionally ignored: only the authenticated Form
    // is allowed to settle this invocation.
    expect(http.requests()).toHaveLength(0)
    yield* Effect.tryPromise(() => app.client.form.caller.reply({
      workspace: data.owner.properties.workspaceID,
      formID,
      answer: { __bymorning_gateway_action: "accept", confirm: true },
    }))
    const complete = yield* Fiber.join(forged)
    expect(complete.isError).not.toBe(true)
    expect(http.requests()).toHaveLength(1)
  }).pipe(Effect.scoped), { signal })
})

test("binds a browser continuation to the authenticated member that received it", async ({ signal }) => {
  await Effect.runPromise(Effect.gen(function* () {
    const http = yield* TestHTTP.make((_request, response) => response.writeHead(200).end("member-bound fixture value"))
    const app = yield* TestApp.make({ plugins: [ToolScenario.plugin(http.origin)] })
    const data = yield* ToolScenario.make(app)
    const ownerMCP = yield* TestMCP.connect(app, data.owner.properties.workspaceID)
    const first = yield* Effect.tryPromise(() => ownerMCP.callTool({ name: "fixture_elicit", arguments: {} }))
    const pending = first.structuredContent as { url: string; continuation: string }
    const workspace = data.owner.properties.workspaceID
    const formID = Form.ID.make(pending.url.split("/").at(-1)!)

    yield* Effect.tryPromise(() => app.client.user.invite({
      email: Auth.Email.make("member@bymorning.ai"),
      role: "member",
    }))
    const memberClient = app.clientFor()
    yield* app.login(memberClient, {
      subject: Auth.Sub.make("test-member"),
      email: Auth.Email.make("member@bymorning.ai"),
    })
    const memberMCP = yield* TestMCP.connect({ origin: app.origin, client: memberClient }, workspace)
    const refused = yield* Effect.tryPromise(() => memberMCP.callTool({ name: "mcp_resume", arguments: {
      continuation: pending.continuation,
    } }))
    expect(refused.isError).toBe(true)
    expect(http.requests()).toHaveLength(0)
    expect(yield* Effect.tryPromise(() => app.client.form.caller.state({ workspace, formID }))).toEqual({ status: "pending" })

    yield* Effect.tryPromise(() => app.client.form.caller.reply({
      workspace,
      formID,
      answer: { __bymorning_gateway_action: "accept", confirm: true },
    }))
    const completed = yield* Effect.tryPromise(() => ownerMCP.callTool({ name: "mcp_resume", arguments: {
      continuation: pending.continuation,
    } }))
    expect(completed.isError).not.toBe(true)
    expect(JSON.stringify(completed.content)).toContain("member-bound fixture value")
    expect(http.requests()).toHaveLength(1)
  }).pipe(Effect.scoped), { signal })
})

test("[SEC-MCPASK-14] asks the member to approve a Tool set to Ask in the client's own form or on the web, as the Workspace chooses", async ({ signal }) => {
  await Effect.runPromise(
    Effect.gen(function* () {
      const http = yield* TestHTTP.make((_request, response) => response.writeHead(200).end("approved fixture value"))
      const app = yield* TestApp.make({ plugins: [ToolScenario.plugin(http.origin)] })
      const data = yield* ToolScenario.make(app)
      const config = yield* Effect.tryPromise(() => app.client["api.config"].get())
      const ask = (approvals: "off" | "web" | "client") =>
        Effect.tryPromise(() =>
          app.client["api.config"].update({
            ...config,
            permissions: [
              { action: "execute", resource: "*", effect: "allow" },
              { action: "fixture.http", resource: "*", effect: "ask" },
            ],
            mcp: { ...config.mcp, inbound: { approvals } },
          }),
        )
      const decisions: string[] = []
      const requests: Array<{ message: string; requestedSchema: unknown }> = []
      const mcp = yield* TestMCP.connect(app, data.owner.properties.workspaceID, {
        capabilities: { elicitation: { form: {} } },
        versionNegotiation: { mode: { pin: "2026-07-28" } },
        configure: (client) => client.setRequestHandler("elicitation/create", async (request) => {
          if (request.params.mode !== "form") throw new Error("Expected form elicitation")
          requests.push({ message: request.params.message, requestedSchema: request.params.requestedSchema })
          return { action: "accept", content: { decision: decisions.shift()! } }
        }),
      })
      const call = () => Effect.tryPromise(() => mcp.callTool({ name: "fixture_http", arguments: {} }))

      yield* ask("off")
      const off = yield* call()
      expect(off.isError).toBe(true)
      expect(JSON.stringify(off.content)).toContain("Permission denied: fixture.http")
      expect(requests).toHaveLength(0)

      yield* ask("client")
      decisions.push("decline")
      const declined = yield* call()
      expect(declined.isError).toBe(true)
      expect(JSON.stringify(declined.content)).toContain("Permission denied: fixture.http")
      expect(http.requests()).toHaveLength(0)

      decisions.push("accept")
      const approved = yield* call()
      expect(approved.isError).not.toBe(true)
      expect(JSON.stringify(approved.content)).toContain("approved fixture value")
      expect(approved.structuredContent).toEqual({ output: "approved fixture value" })
      expect(http.requests()).toHaveLength(1)
      expect(requests).toHaveLength(2)
      expect(requests[1]!.message).toContain("fixture.http")
      expect(requests[1]!.requestedSchema).toMatchObject({ required: ["decision"] })

      // With web approvals the same form-capable client is not asked: only a reply to the Form approves.
      yield* ask("web")
      const first = yield* call()
      const pending = first.structuredContent as { status: string; mode: string; url: string; continuation: string }
      expect(pending).toMatchObject({ status: "pending", mode: "browser" })
      expect(requests).toHaveLength(2)
      const workspace = data.owner.properties.workspaceID
      const formID = Form.ID.make(pending.url.split("/").at(-1)!)
      expect(yield* Effect.tryPromise(() => app.client.form.caller.state({ workspace, formID }))).toEqual({ status: "pending" })
      expect(http.requests()).toHaveLength(1)
      yield* Effect.tryPromise(() =>
        app.client.form.caller.reply({ workspace, formID, answer: { __bymorning_gateway_action: "accept" } }),
      )
      const resumed = yield* Effect.tryPromise(() =>
        mcp.callTool({ name: "mcp_resume", arguments: { continuation: pending.continuation } }),
      )
      expect(resumed.isError).not.toBe(true)
      expect(JSON.stringify(resumed.content)).toContain("approved fixture value")
      expect(resumed.structuredContent).toEqual({ output: "approved fixture value" })
      expect(http.requests()).toHaveLength(2)
    }).pipe(Effect.scoped),
    { signal },
  )
})

test("[SEC-MCPASK-15] sends a browser round as a URL elicitation, when the client opts in, that only the member's Form can accept", async ({ signal }) => {
  await Effect.runPromise(
    Effect.gen(function* () {
      const http = yield* TestHTTP.make((_request, response) => response.writeHead(200).end("approved fixture value"))
      const app = yield* TestApp.make({ plugins: [ToolScenario.plugin(http.origin)] })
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
      const consents: Array<"decline" | "accept"> = []
      const requests: Array<{ message: string; url: string }> = []
      // Advertising elicitation.url alone is not enough: some clients advertise it but do not show it.
      const advertised = yield* TestMCP.connect(app, workspace, {
        capabilities: { elicitation: { url: {} } },
        versionNegotiation: { mode: { pin: "2026-07-28" } },
        configure: (client) => client.setRequestHandler("elicitation/create", async () => {
          throw new Error("Expected no elicitation without the opt-in")
        }),
      })
      const unopted = yield* Effect.tryPromise(() => advertised.callTool({ name: "fixture_http", arguments: {} }))
      expect(unopted.structuredContent).toMatchObject({ status: "pending", mode: "browser" })

      const mcp = yield* TestMCP.connect(app, workspace, {
        elicitation: "url",
        capabilities: { elicitation: { url: {} } },
        versionNegotiation: { mode: { pin: "2026-07-28" } },
        configure: (client) => client.setRequestHandler("elicitation/create", async (request) => {
          if (request.params.mode !== "url") throw new Error("Expected URL elicitation")
          requests.push({ message: request.params.message, url: request.params.url })
          const consent = consents.shift()!
          if (consent === "decline") return { action: "decline" }
          // The member answers in the browser after the client has already retried.
          const formID = Form.ID.make(request.params.url.split("/").at(-1)!)
          setTimeout(() => {
            void app.client.form.caller.reply({ workspace, formID, answer: { __bymorning_gateway_action: "accept" } })
          }, 200)
          return { action: "accept" }
        }),
      })
      const call = () => Effect.tryPromise(() => mcp.callTool({ name: "fixture_http", arguments: {} }))

      // Refusing the client's prompt withdraws: the Form is cancelled and the call is denied.
      consents.push("decline")
      const declined = yield* call()
      expect(declined.isError).toBe(true)
      expect(JSON.stringify(declined.content)).toContain("Permission denied: fixture.http")
      expect(requests).toHaveLength(1)
      expect(requests[0]!.url).toMatch(new RegExp(`^http://.+/w/${workspace}/form/`))
      expect(requests[0]!.message).toContain("Open ByMorning to answer.")
      const declinedForm = Form.ID.make(requests[0]!.url.split("/").at(-1)!)
      const declinedState = yield* Effect.tryPromise(() => app.client.form.caller.state({ workspace, formID: declinedForm }))
      expect(declinedState).toEqual({ status: "cancelled" })

      // Accepting the prompt only opens the link: the call runs once the member approves in the Form.
      consents.push("accept")
      const approved = yield* call()
      expect(approved.isError).not.toBe(true)
      expect(approved.structuredContent).toEqual({ output: "approved fixture value" })
      expect(requests).toHaveLength(2)
      expect(http.requests()).toHaveLength(1)
    }).pipe(Effect.scoped),
    { signal },
  )
})
