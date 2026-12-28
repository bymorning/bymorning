import { describe, expect, it } from "@effect/vitest"
import type { Context as PluginContext } from "@bymorning/plugin/effect/plugin"
import type { Editor, Provider } from "@bymorning/plugin/effect/websearch"
import { Deferred, Effect, Exit, Fiber, Option } from "effect"
import { HttpClient, HttpClientError, HttpClientRequest, HttpClientResponse } from "effect/http"
import { TestClock } from "effect/testing"
import AgentCoreWebSearch, { make, parseGateway, truncate } from "../src/index.js"

const url = "https://web-search-abc123.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com/mcp"
const gateway = parseGateway(url)!
const credential = { accessKeyId: "AKIDEXAMPLE", secretAccessKey: "secret", sessionToken: "session-token" }

interface Recorded {
  readonly url: string
  readonly headers: Readonly<Record<string, string>>
  readonly body: unknown
}

/** A scripted gateway MCP endpoint that records each request. */
function endpoint(respond: () => Response) {
  const requests: Recorded[] = []
  const http = HttpClient.make((request) =>
    Effect.sync(() => {
      const body = request.body._tag === "Uint8Array" ? new TextDecoder().decode(request.body.body) : ""
      requests.push({
        url: HttpClientRequest.toUrl(request).pipe(Option.getOrThrow).href,
        headers: request.headers,
        body: JSON.parse(body),
      })
      return HttpClientResponse.fromWeb(request, respond())
    }),
  )
  return { http, requests }
}

const toolResult = (payload: unknown, isError = false) =>
  Response.json({
    jsonrpc: "2.0",
    id: 1,
    result: {
      content: [{ type: "text", text: typeof payload === "string" ? payload : JSON.stringify(payload) }],
      isError,
    },
  })

const provider = (http: HttpClient.HttpClient, maxResults = 8) =>
  make({
    gateway,
    target: "web-search-tool",
    maxResults,
    http,
    credential: Effect.succeed(credential),
    datetime: "20261228T120000Z",
  })

describe("AgentCore WebSearch provider", () => {
  it.effect("sends one signed MCP tools/call and maps the results", () =>
    Effect.gen(function* () {
      const server = endpoint(() =>
        toolResult({
          id: "search-1",
          results: [
            {
              text: "Effect is a TypeScript library",
              url: "https://effect.website",
              title: "Effect",
              publishedDate: "2026-10-01T00:00:00Z",
            },
            { text: "no source", title: "Unlinked" },
            { url: "https://example.com/bare" },
          ],
        }),
      )
      const results = yield* provider(server.http, 5).execute({ query: "effect typescript" })

      expect(results).toEqual([
        {
          url: "https://effect.website",
          title: "Effect",
          content: "Effect is a TypeScript library",
          time: { published: Date.parse("2026-10-01T00:00:00Z") },
        },
        { url: "https://example.com/bare", time: {} },
      ])
      expect(server.requests).toHaveLength(1)
      const [request] = server.requests
      expect(request!.url).toBe(url)
      expect(request!.body).toEqual({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name: "web-search-tool___WebSearch", arguments: { query: "effect typescript", maxResults: 5 } },
      })
      expect(request!.headers["authorization"]).toMatch(
        /^AWS4-HMAC-SHA256 Credential=AKIDEXAMPLE\/20261228\/us-gov-west-1\/bedrock-agentcore\/aws4_request, SignedHeaders=[^,]*host[^,]*, Signature=[0-9a-f]{64}$/,
      )
      expect(request!.headers["x-amz-date"]).toBe("20261228T120000Z")
      expect(request!.headers["x-amz-security-token"]).toBe("session-token")
    }),
  )

  it.effect("reads the result from an SSE body", () =>
    Effect.gen(function* () {
      const message = JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        result: {
          content: [{ type: "text", text: JSON.stringify({ results: [{ url: "https://sse.example.com" }] }) }],
        },
      })
      const server = endpoint(
        () =>
          new Response(`event: message\ndata: ${message}\n\n`, { headers: { "content-type": "text/event-stream" } }),
      )
      expect(yield* provider(server.http).execute({ query: "sse" })).toEqual([
        { url: "https://sse.example.com", time: {} },
      ])
    }),
  )

  it.effect("truncates a long query at a word boundary before sending it", () =>
    Effect.gen(function* () {
      const server = endpoint(() => toolResult({ results: [] }))
      const query = `${"word ".repeat(39)}boundary-crossing-term and more`
      yield* provider(server.http).execute({ query })
      const sent = (server.requests[0]!.body as { params: { arguments: { query: string } } }).params.arguments.query
      expect(sent).toBe("word ".repeat(39).trimEnd())
      expect(sent.length).toBeLessThanOrEqual(200)
    }),
  )

  it("keeps short queries and hard-cuts a query with no word boundary", () => {
    expect(truncate("short query")).toBe("short query")
    expect(truncate("x".repeat(250))).toBe("x".repeat(200))
    expect(Array.from(truncate("\u{1F50E}".repeat(201)))).toHaveLength(200)
  })

  it.effect("surfaces a non-2xx status as an HttpClientError", () =>
    Effect.gen(function* () {
      for (const status of [401, 429]) {
        const server = endpoint(() => new Response("denied", { status }))
        const error = yield* provider(server.http).execute({ query: "denied" }).pipe(Effect.flip)
        expect(HttpClientError.isHttpClientError(error)).toBe(true)
        expect((error as HttpClientError.HttpClientError).response?.status).toBe(status)
      }
    }),
  )

  it.effect("fails with a provider error for an MCP error result", () =>
    Effect.gen(function* () {
      const server = endpoint(() => toolResult("Query exceeds the maximum length", true))
      const error = yield* provider(server.http).execute({ query: "q" }).pipe(Effect.flip)
      expect(error).toMatchObject({
        _tag: "WebSearchAgentCore.ProviderError",
        message: "AgentCore WebSearch failed: Query exceeds the maximum length",
      })
    }),
  )

  it.effect("fails with a provider error for an unreadable body or an oversized response", () =>
    Effect.gen(function* () {
      const garbled = endpoint(() => new Response("<html>gateway</html>"))
      expect(yield* provider(garbled.http).execute({ query: "q" }).pipe(Effect.flip)).toMatchObject({
        _tag: "WebSearchAgentCore.ProviderError",
      })
      const huge = endpoint(() => new Response("x".repeat(256 * 1024 + 1)))
      expect(yield* provider(huge.http).execute({ query: "q" }).pipe(Effect.flip)).toMatchObject({
        message: "AgentCore response exceeded 262144 bytes",
      })
    }),
  )

  it.effect("times out after 25 seconds", () =>
    Effect.gen(function* () {
      const reached = yield* Deferred.make<void>()
      const fiber = yield* provider(
        HttpClient.make(() => Deferred.succeed(reached, undefined).pipe(Effect.andThen(Effect.never))),
      )
        .execute({ query: "slow" })
        .pipe(Effect.flip, Effect.forkChild)
      yield* Deferred.await(reached)
      yield* TestClock.adjust("25 seconds")
      expect(yield* Fiber.join(fiber)).toMatchObject({ message: "AgentCore request timed out" })
    }),
  )
})

describe("AgentCore WebSearch plugin", () => {
  const activate = (options: Record<string, unknown>) => {
    const added: Provider[] = []
    const editor = { add: (provider: Provider) => added.push(provider) } as unknown as Editor
    const context = {
      options,
      websearch: { transform: (callback: (editor: Editor) => void) => Effect.sync(() => callback(editor)) },
    } as unknown as PluginContext
    return AgentCoreWebSearch.effect(context).pipe(
      Effect.exit,
      Effect.map((exit) => ({ exit, added })),
    )
  }

  it.effect("registers the agentcore provider for a gateway URL", () =>
    Effect.gen(function* () {
      const { exit, added } = yield* activate({ gateway: url })
      expect(Exit.isSuccess(exit)).toBe(true)
      expect(added.map((provider) => [provider.id, provider.name])).toEqual([["agentcore", "AWS AgentCore"]])
    }),
  )

  it.effect("registers nothing for gateway off", () =>
    Effect.gen(function* () {
      const { exit, added } = yield* activate({ gateway: "off" })
      expect(Exit.isSuccess(exit)).toBe(true)
      expect(added).toEqual([])
    }),
  )

  const withGatewayEnv = <A, E, R>(value: string | undefined, effect: Effect.Effect<A, E, R>) =>
    Effect.acquireUseRelease(
      Effect.sync(() => {
        const previous = process.env.WEB_SEARCH_GATEWAY_URL
        if (value === undefined) delete process.env.WEB_SEARCH_GATEWAY_URL
        else process.env.WEB_SEARCH_GATEWAY_URL = value
        return previous
      }),
      () => effect,
      (previous) =>
        Effect.sync(() => {
          if (previous === undefined) delete process.env.WEB_SEARCH_GATEWAY_URL
          else process.env.WEB_SEARCH_GATEWAY_URL = previous
        }),
    )

  it.effect("without a gateway option, registers nothing when WEB_SEARCH_GATEWAY_URL is unset", () =>
    Effect.gen(function* () {
      const { exit, added } = yield* withGatewayEnv(undefined, activate({}))
      expect(Exit.isSuccess(exit)).toBe(true)
      expect(added).toEqual([])
    }),
  )

  it.effect("without a gateway option, uses WEB_SEARCH_GATEWAY_URL and validates it", () =>
    Effect.gen(function* () {
      expect((yield* withGatewayEnv(url, activate({}))).added.map((provider) => provider.id)).toEqual(["agentcore"])
      expect((yield* withGatewayEnv("off", activate({}))).added).toEqual([])
      const wrong = yield* withGatewayEnv("https://example.com/mcp", activate({}))
      expect(Exit.isFailure(wrong.exit)).toBe(true)
      // An explicit option wins over the environment.
      expect((yield* withGatewayEnv(url, activate({ gateway: "off" }))).added).toEqual([])
    }),
  )

  it.effect("refuses a URL that is not an AgentCore gateway MCP endpoint", () =>
    Effect.gen(function* () {
      for (const gateway of [
        "",
        "OFF",
        "https://bedrock-runtime.us-gov-west-1.amazonaws.com/mcp",
        "http://web-search-abc123.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com/mcp",
        "https://web-search-abc123.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com.example.com/mcp",
        "https://user@web-search-abc123.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com/mcp",
        `${url}?next=https://example.com`,
      ]) {
        const { exit, added } = yield* activate({ gateway })
        expect(Exit.isFailure(exit), gateway).toBe(true)
        expect(added).toEqual([])
      }
    }),
  )

  it.effect("refuses a region that does not match the gateway", () =>
    Effect.gen(function* () {
      const { exit } = yield* activate({ gateway: url, region: "us-east-1" })
      expect(Exit.isFailure(exit)).toBe(true)
      expect((yield* activate({ gateway: url, region: "us-gov-west-1" })).added).toHaveLength(1)
    }),
  )
})
