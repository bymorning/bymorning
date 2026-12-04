import { Database } from "@bymorning/core/database"
import { makeGlobalNode } from "@bymorning/util/effect/app-node"
import { PostgresURL } from "@bymorning/util/postgres/url"
import { PgClient } from "@effect/sql-pg"
import { Effect, Layer, Redacted } from "effect"

/** Server-side limit on one statement, sent at connection startup. */
export const statementTimeout = "14000"

/**
 * PgClient options for one DATABASE_URL: URL TLS files and timeouts mapped by
 * `PostgresURL`, the host's DATABASE_CA, and the statement timeout.
 */
export const options = (input: {
  readonly url: Redacted.Redacted<string>
  readonly ssl?: boolean
  /** PEM CA certificate verifying the server, from the host's DATABASE_CA. */
  readonly ca?: Redacted.Redacted<string>
}) =>
  PostgresURL.resolve(input.url, {
    ...(input.ssl === undefined ? {} : { ssl: input.ssl }),
    ...(input.ca === undefined ? {} : { ca: input.ca }),
  }).pipe(
    Effect.map((resolved) => ({
      ...resolved,
      startupParameters: { ...resolved.startupParameters, statement_timeout: statementTimeout },
    })),
  )

export const node = (config: {
  readonly url: Redacted.Redacted<string>
  readonly maxConnections?: number
  readonly ssl?: boolean
  /** PEM CA certificate verifying the server, from the host's DATABASE_CA. */
  readonly ca?: Redacted.Redacted<string>
}) => {
  const client = makeGlobalNode({
    service: PgClient.PgClient,
    layer: Layer.unwrap(
      Effect.map(options(config), (resolved) =>
        PgClient.layer({
          ...resolved,
          maxConnections: config.maxConnections ?? 10,
          connectTimeout: "5 seconds",
          idleTimeout: "30 seconds",
        }),
      ),
    ),
    deps: [],
  })
  return makeGlobalNode({ service: Database.Service, layer: Database.layer, deps: [client] })
}
export * as Postgres from "./database-postgres.js"
