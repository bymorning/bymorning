import { fromNodeProviderChain } from "@aws-sdk/credential-providers"
import { Plugin } from "@bymorning/plugin/effect"
import { Effect, Schema } from "effect"
import { FetchHttpClient, HttpClient } from "effect/http"
import { make, parseGateway, ProviderError } from "./search.js"

export { make, parseGateway, truncate, ProviderError } from "./search.js"

const Options = Schema.Struct({
  /**
   * The gateway MCP URL, or "off" to register no provider. An installation
   * document that serves installations with and without a gateway sets it to
   * `{ "env": "WEB_SEARCH_GATEWAY_URL", "default": "off" }`.
   */
  gateway: Schema.NonEmptyString,
  target: Schema.optionalKey(Schema.NonEmptyString),
  region: Schema.optionalKey(Schema.String),
  maxResults: Schema.optionalKey(Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 25 }))),
})

/**
 * Options come only from the installation document (no Workspace
 * `configuration`), so the operator alone chooses which gateway the
 * deployment's AWS credentials sign requests for.
 */
export default Plugin.define({
  id: "agentcore.websearch",
  effect: (context) =>
    Effect.gen(function* () {
      const options = yield* Schema.decodeUnknownEffect(Options)(context.options).pipe(Effect.orDie)
      if (options.gateway === "off") return
      const gateway = parseGateway(options.gateway)
      if (gateway === undefined)
        return yield* Effect.die(
          new Error("gateway must be https://<id>.gateway.bedrock-agentcore.<region>.amazonaws.com/mcp"),
        )
      if (options.region && options.region !== gateway.region)
        return yield* Effect.die(new Error(`region ${options.region} does not match the gateway's ${gateway.region}`))
      if (process.env.AWS_USE_FIPS_ENDPOINT === "true")
        yield* Effect.logWarning(
          `AWS_USE_FIPS_ENDPOINT=true: AgentCore has no FIPS-designated endpoint for gateway traffic; web search continues to use ${gateway.host}`,
        )
      const chain = fromNodeProviderChain()
      const http = yield* HttpClient.HttpClient
      const provider = make({
        gateway,
        target: options.target ?? "web-search-tool",
        maxResults: options.maxResults ?? 8,
        http,
        credential: Effect.tryPromise({
          try: () => chain(),
          catch: () => new ProviderError({ message: "AWS credentials are unavailable" }),
        }),
      })
      yield* context.websearch.transform((editor) => editor.add(provider))
    }).pipe(Effect.provide(FetchHttpClient.layer)),
})
