import { Database } from "@bymorning/core/database"
import { ConfigProvider, Effect, Layer } from "effect"
import { expect, test } from "vitest"
import { LayerNode } from "@bymorning/util/effect/layer-node"
import { sql } from "drizzle-orm"
import { PostgresTLS } from "../../server/test/fixtures/postgres-tls.js"

test.each(["https://user:password@example.com/database", "postgresql://user:password@example.com"])(
  "rejects an invalid PostgreSQL DATABASE_URL without exposing it",
  async (url) => {
    const configProvider = ConfigProvider.fromUnknown({ DATABASE_URL: url })

    const error = await Effect.runPromise(
      Layer.build(LayerNode.compile(Database.configured)).pipe(
        Effect.scoped,
        Effect.provide(ConfigProvider.layer(configProvider)),
        Effect.flip,
      ),
    )

    expect(error._tag).toBe("ConfigError")
    expect(String(error)).not.toContain(url)
    expect(String(error)).not.toContain("password")
  },
)

test("rejects non-positive database connection limits", async () => {
  const configProvider = ConfigProvider.fromUnknown({
    DATABASE_URL: "postgresql://user:password@example.test/database",
    DATABASE_MAX_CONNECTIONS: "0",
  })

  const error = await Effect.runPromise(
    Layer.build(LayerNode.compile(Database.configured)).pipe(
      Effect.scoped,
      Effect.provide(ConfigProvider.layer(configProvider)),
      Effect.flip,
    ),
  )

  expect(error._tag).toBe("ConfigError")
  expect(String(error)).toContain("DATABASE_MAX_CONNECTIONS")
  expect(String(error)).not.toContain("password")
})

// The full-gate image boot proves this against a real server; this catches Core's client dropping the
// URL's TLS settings at PR time.
test("Core's configured client verifies the DATABASE_URL sslrootcert before starting up", async ({ signal }) => {
  const counts = await Effect.runPromise(
    Effect.gen(function* () {
      const stub = yield* PostgresTLS.make()
      const base = `postgresql://gateway:secret@localhost:${stub.port}/bymorning`
      const attempt = (url: string) =>
        Database.Service.use((database) => database.use("tls", (db) => db.execute(sql`select 1`))).pipe(
          Effect.provide(
            LayerNode.compile(Database.configured).pipe(
              Layer.provide(ConfigProvider.layer(ConfigProvider.fromUnknown({ DATABASE_URL: url }))),
            ),
          ),
          Effect.ignore,
        )
      yield* attempt(`${base}?sslmode=verify-full&sslrootcert=${stub.certificate}`)
      const trusted = stub.startups()
      yield* attempt(`${base}?sslmode=verify-full`)
      return { trusted, untrusted: stub.startups() - trusted, requests: stub.requests() }
    }).pipe(Effect.scoped),
    { signal },
  )
  expect(counts.trusted).toBeGreaterThan(0)
  expect(counts.untrusted).toBe(0)
  expect(counts.requests).toBeGreaterThan(counts.trusted)
})
