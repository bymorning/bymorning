import type { Provider } from "@bymorning/plugin/effect/websearch"
import type { WebSearch } from "@bymorning/schema/websearch"
import { SigV4 } from "@bymorning/util/aws/sigv4"
import { Duration, Effect, Schema, Stream } from "effect"
import { HttpClient, HttpClientRequest } from "effect/http"

/** AgentCore refuses longer queries. */
export const MAX_QUERY_LENGTH = 200
/** The same response cap and timeout the built-in MCP providers use. */
export const MAX_RESPONSE_BYTES = 256 * 1024
const TIMEOUT = Duration.seconds(25)

const GATEWAY = /^https:\/\/[a-z0-9-]+\.gateway\.bedrock-agentcore\.([a-z0-9-]+)\.amazonaws\.com\/mcp$/

export class ProviderError extends Schema.TaggedError<ProviderError>()("WebSearchAgentCore.ProviderError", {
  message: Schema.String,
}) {}

/** A gateway MCP URL and the region its hostname names. */
export interface Gateway {
  readonly url: string
  readonly host: string
  readonly region: string
}

/**
 * Accept only an AgentCore gateway MCP URL, so the deployment's AWS credentials
 * are never used to sign requests to anything else.
 */
export const parseGateway = (url: string): Gateway | undefined => {
  const region = GATEWAY.exec(url)?.[1]
  return region === undefined ? undefined : { url, host: new URL(url).host, region }
}

/** Shorten a query to AgentCore's limit, at a word boundary when one exists. */
export const truncate = (query: string): string => {
  const characters = Array.from(query)
  if (characters.length <= MAX_QUERY_LENGTH) return query
  const cut = characters.slice(0, MAX_QUERY_LENGTH).join("")
  const boundary = cut.search(/\s+\S*$/)
  return (boundary > 0 ? cut.slice(0, boundary) : cut).trimEnd()
}

const ToolResult = Schema.Struct({
  content: Schema.Array(Schema.Struct({ type: Schema.String, text: Schema.optionalKey(Schema.String) })),
  isError: Schema.optionalKey(Schema.Boolean),
})

const RpcResponse = Schema.Struct({
  result: Schema.optionalKey(ToolResult),
  error: Schema.optionalKey(Schema.Struct({ message: Schema.String })),
})

const SearchResults = Schema.fromJsonString(
  Schema.Struct({
    results: Schema.Array(
      Schema.Struct({
        text: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
        title: Schema.optionalKey(Schema.String),
        publishedDate: Schema.optionalKey(Schema.String),
      }),
    ),
  }),
)

const decodeRpc = Schema.decodeUnknownEffect(Schema.fromJsonString(RpcResponse))
const decodeResults = Schema.decodeUnknownEffect(SearchResults)

/** The JSON-RPC response from a plain JSON body or the first JSON `data:` event of an SSE body. */
const parseRpc = (body: string) => {
  const trimmed = body.trim()
  const payloads = trimmed.startsWith("{")
    ? [trimmed]
    : body
        .split("\n")
        .filter((line) => line.startsWith("data: "))
        .map((line) => line.slice(6).trim())
        .filter((data) => data.startsWith("{"))
  const payload = payloads[0]
  if (payload === undefined) return Effect.fail(new ProviderError({ message: "AgentCore returned no MCP response" }))
  return decodeRpc(payload).pipe(
    Effect.mapError(() => new ProviderError({ message: "AgentCore returned an unreadable MCP response" })),
  )
}

/** Read the body, failing as soon as it exceeds the cap. */
const readCapped = (stream: Stream.Stream<Uint8Array, unknown>) =>
  Effect.gen(function* () {
    const chunks: Uint8Array[] = []
    let size = 0
    yield* Stream.runForEach(stream, (chunk) => {
      size += chunk.byteLength
      if (size > MAX_RESPONSE_BYTES)
        return Effect.fail(new ProviderError({ message: `AgentCore response exceeded ${MAX_RESPONSE_BYTES} bytes` }))
      chunks.push(chunk)
      return Effect.void
    })
    return Buffer.concat(chunks).toString("utf8")
  })

const toResult = (item: (typeof SearchResults.Type.results)[number]): WebSearch.Result[] => {
  if (!item.url) return []
  const published = item.publishedDate === undefined ? undefined : Date.parse(item.publishedDate)
  return [
    {
      url: item.url,
      ...(item.title ? { title: item.title } : {}),
      ...(item.text ? { content: item.text } : {}),
      time: published !== undefined && Number.isFinite(published) ? { published } : {},
    },
  ]
}

export interface Options {
  readonly gateway: Gateway
  readonly target: string
  readonly maxResults: number
  readonly http: HttpClient.HttpClient
  /** Resolves the credential for each request; failures carry no credential material. */
  readonly credential: Effect.Effect<SigV4.Credential, ProviderError>
  /** Fixed X-Amz-Date for deterministic tests. */
  readonly datetime?: string
}

/** The AgentCore WebSearch provider: one SigV4-signed MCP `tools/call` per query. */
export const make = (options: Options): Provider => ({
  id: "agentcore",
  name: "AWS AgentCore",
  execute: Effect.fn("WebSearchAgentCore.execute")(function* (input) {
    const body = JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: {
        name: `${options.target}___WebSearch`,
        arguments: { query: truncate(input.query), maxResults: options.maxResults },
      },
    })
    const credential = yield* options.credential
    const headers = yield* SigV4.sign({
      method: "POST",
      url: options.gateway.url,
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
      body,
      service: "bedrock-agentcore",
      region: options.gateway.region,
      credential,
      ...(options.datetime === undefined ? {} : { datetime: options.datetime }),
    }).pipe(Effect.mapError(() => new ProviderError({ message: "Could not sign the AgentCore request" })))
    const request = HttpClientRequest.post(options.gateway.url).pipe(
      HttpClientRequest.setHeaders(headers),
      HttpClientRequest.bodyText(body, "application/json"),
    )
    const response = yield* Effect.gen(function* () {
      const response = yield* HttpClient.filterStatusOk(options.http).execute(request)
      return yield* parseRpc(yield* readCapped(response.stream))
    }).pipe(
      Effect.timeoutOrElse({
        duration: TIMEOUT,
        orElse: () => Effect.fail(new ProviderError({ message: "AgentCore request timed out" })),
      }),
    )
    if (response.error) return yield* new ProviderError({ message: `AgentCore error: ${response.error.message}` })
    const text = response.result?.content.find((item) => item.type === "text")?.text
    if (response.result?.isError)
      return yield* new ProviderError({ message: `AgentCore WebSearch failed: ${text ?? "no detail"}` })
    if (text === undefined) return []
    const results = yield* decodeResults(text).pipe(
      Effect.mapError(() => new ProviderError({ message: "AgentCore returned unreadable search results" })),
    )
    return results.results.flatMap(toResult)
  }),
})
