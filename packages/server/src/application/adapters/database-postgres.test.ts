import { Database } from "@bymorning/core/database"
import { TestDatabase } from "@bymorning/testing/database"
import { LayerNode } from "@bymorning/util/effect/layer-node"
import { sql } from "drizzle-orm"
import { Effect, Redacted } from "effect"
import { readFile } from "node:fs/promises"
import { describe, expect, it } from "vitest"
import { Postgres } from "./database-postgres.js"
import { run } from "../../migrator.js"
import { PostgresTLS } from "../../../test/fixtures/postgres-tls.js"
import { localhostCert } from "../../../test/fixtures/tls.js"

describe("Postgres.node", () => {
  // The driver ignores `statement_timeout` in a URL; a lost limit lets one query hold a connection indefinitely.
  it("enforces the statement timeout on application connections", async ({ signal }) => {
    const timeout = await Effect.runPromise(
      Effect.gen(function* () {
        const url = yield* (yield* TestDatabase.shared).create()
        return yield* Database.Service.use((database) =>
          database.use("PostgresTest.timeout", (db) =>
            db.execute<{ statement_timeout: string }>(sql`SHOW statement_timeout`),
          ),
        ).pipe(
          Effect.map((result) => ("rows" in result ? result.rows : result)),
          Effect.provide(LayerNode.compile(Postgres.node({ url }))),
        )
      }).pipe(Effect.scoped),
      { signal },
    )
    expect(timeout).toEqual([{ statement_timeout: "14s" }])
  })
})

describe("Postgres.options", () => {
  it("replaces an operator's URL statement timeout with the application limit", async () => {
    const options = await Effect.runPromise(
      Postgres.options({ url: Redacted.make("postgresql://u:p@db.test:5432/app?statement_timeout=5000") }),
    )
    expect(new URL(Redacted.value(options.url)).searchParams.has("statement_timeout")).toBe(false)
    expect(options.startupParameters).toEqual({ statement_timeout: Postgres.statementTimeout })
  })
})

// What the full-gate image boot proves against a real server, at PR time: each caller hands DATABASE_URL's TLS
// settings and DATABASE_CA to the driver, which verifies the certificate before sending the startup message.
describe("DATABASE_URL TLS reaches the driver", () => {
  const query = (url: string, ca?: string) =>
    Database.Service.use((database) => database.use("PostgresTest.tls", (db) => db.execute(sql`select 1`))).pipe(
      Effect.provide(
        LayerNode.compile(
          Postgres.node({ url: Redacted.make(url), ...(ca === undefined ? {} : { ca: Redacted.make(ca) }) }),
        ),
      ),
      Effect.ignore,
    )
  const migrate = (url: string, ca?: string) =>
    run({ url: Redacted.make(url), ...(ca === undefined ? {} : { ca: Redacted.make(ca) }) }).pipe(Effect.ignore)

  it("verifies against sslrootcert or DATABASE_CA, and refuses an untrusted certificate", async ({ signal }) => {
    const counts = await Effect.runPromise(
      Effect.gen(function* () {
        const stub = yield* PostgresTLS.make()
        const base = `postgresql://gateway:secret@localhost:${stub.port}/bymorning`
        const verified = `${base}?sslmode=verify-full&sslrootcert=${stub.certificate}`
        const observe = (attempt: Effect.Effect<void>) =>
          Effect.gen(function* () {
            const before = { requests: stub.requests(), startups: stub.startups() }
            yield* attempt
            return { requests: stub.requests() - before.requests, startups: stub.startups() - before.startups }
          })
        return {
          applicationRootcert: yield* observe(query(verified)),
          applicationCA: yield* observe(query(`${base}?sslmode=verify-full`, localhostCert)),
          migratorRootcert: yield* observe(migrate(verified)),
          migratorCA: yield* observe(migrate(`${base}?sslmode=verify-full`, localhostCert)),
          noVerify: yield* observe(query(`${base}?sslmode=no-verify`)),
          untrusted: yield* observe(query(`${base}?sslmode=verify-full`)),
        }
      }).pipe(Effect.scoped),
      { signal },
    )
    for (const verified of [
      "applicationRootcert",
      "applicationCA",
      "migratorRootcert",
      "migratorCA",
      "noVerify",
    ] as const)
      expect(counts[verified].startups, verified).toBeGreaterThan(0)
    // The client reached the stub and asked for TLS, then refused its certificate before starting up.
    expect(counts.untrusted.requests).toBeGreaterThan(0)
    expect(counts.untrusted.startups).toBe(0)
  })

  it("refuses a trusted certificate issued for another hostname", async ({ signal }) => {
    const counts = await Effect.runPromise(
      Effect.gen(function* () {
        const stub = yield* PostgresTLS.make("other")
        const url = `postgresql://gateway:secret@localhost:${stub.port}/bymorning?sslmode=verify-full`
        yield* query(`${url}&sslrootcert=${stub.certificate}`)
        yield* migrate(url, yield* Effect.promise(() => readFile(stub.certificate, "utf8")))
        return { requests: stub.requests(), startups: stub.startups() }
      }).pipe(Effect.scoped),
      { signal },
    )
    // Both clients trusted the chain and asked for TLS, then refused the name before starting up.
    expect(counts.requests).toBe(2)
    expect(counts.startups).toBe(0)
  })
})
