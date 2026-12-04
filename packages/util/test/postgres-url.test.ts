import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { Effect, Redacted } from "effect"
import { afterAll, beforeAll, describe, expect, it } from "vitest"
import { PostgresURL } from "../src/postgres/url.js"

const host = "postgresql://gateway:secret@aurora.example.us-gov-west-1.rds.amazonaws.com:5432/bymorning"
const pem = (name: string) => `-----BEGIN CERTIFICATE-----\n${name}\n-----END CERTIFICATE-----\n`
let directory: string
const file: Record<"ca" | "wrong" | "cert" | "key", string> = { ca: "", wrong: "", cert: "", key: "" }

beforeAll(async () => {
  directory = await mkdtemp(join(tmpdir(), "postgres-url-"))
  for (const name of Object.keys(file) as Array<keyof typeof file>) {
    file[name] = join(directory, `${name}.pem`)
    await writeFile(file[name], pem(name))
  }
})
afterAll(() => rm(directory, { recursive: true, force: true }))

const resolve = (query: string, input?: PostgresURL.Input) =>
  Effect.runPromise(PostgresURL.resolve(Redacted.make(`${host}?${query}`), input))
const refusal = (query: string, input?: PostgresURL.Input) =>
  Effect.runPromise(Effect.flip(PostgresURL.resolve(Redacted.make(`${host}?${query}`), input)))
const remaining = (options: PostgresURL.Options) => [...new URL(Redacted.value(options.url)).searchParams.keys()]

describe("PostgresURL.resolve", () => {
  // Deployment contract: the AWS installer ships this URL. A driver that ignores sslrootcert verifies
  // against Node's default store and fails every RDS connection.
  it("loads the installer's sslrootcert bundle and keeps verification on", async () => {
    const options = await resolve(`sslmode=verify-full&sslrootcert=${file.ca}`)
    expect(options.ssl).toEqual({ ca: pem("ca") })
    // TLS reaches the driver only as options; it never parses these parameters itself.
    expect(remaining(options)).toEqual([])
  })

  // node-postgres semantics, including the cases where the driver alone would fall back to plaintext,
  // leave TLS off, or skip verification. `{}` is TLS required and verified against Node's store.
  it.each([
    ["sslmode=prefer", {}],
    ["sslmode=allow", {}],
    ["sslmode=no-verify", { rejectUnauthorized: false }],
    ["ssl=true", true],
    ["ssl=1", true],
    ["ssl=0", false],
    ["ssl=no-verify", { rejectUnauthorized: false }],
    ["sslmode=disable&ssl=true", false],
    // A certificate file makes TLS verified whatever the `ssl` flag says.
    [`ssl=0&sslrootcert=CA`, { ca: pem("ca") }],
    [`ssl=no-verify&sslrootcert=WRONG`, { ca: pem("wrong") }],
    // The last of a repeated parameter wins.
    ["sslmode=require&sslmode=prefer", {}],
    ["sslmode=no-verify&sslmode=verify-full", {}],
    [`sslrootcert=WRONG&sslrootcert=CA`, { ca: pem("ca") }],
    // libpq semantics on request: require without a root certificate does not verify.
    ["uselibpqcompat=true&sslmode=require", { rejectUnauthorized: false }],
  ] as const)("resolves %s as node-postgres did", async (query, expected) => {
    const options = await resolve(query.replace("CA", file.ca).replace("WRONG", file.wrong))
    expect(options.ssl).toEqual(expected)
  })

  it("reads a client certificate and key", async () => {
    const options = await resolve(`sslmode=verify-full&sslcert=${file.cert}&sslkey=${file.key}`)
    expect(options.ssl).toEqual({ cert: pem("cert"), key: pem("key") })
  })

  it("moves session timeouts the driver ignores into startup parameters, last value winning", async () => {
    const options = await resolve(
      "statement_timeout=1&statement_timeout=5000&lock_timeout=1000&idle_in_transaction_session_timeout=60000&application_name=gateway",
    )
    expect(options.startupParameters).toEqual({
      statement_timeout: "5000",
      lock_timeout: "1000",
      idle_in_transaction_session_timeout: "60000",
    })
    expect(remaining(options)).toEqual(["application_name"])
  })

  it("prefers DATABASE_CA, always verifying, then an explicit TLS setting, then the URL", async () => {
    const supplied = Redacted.make(pem("supplied"))
    expect((await resolve(`sslmode=no-verify&sslrootcert=${file.ca}`, { ca: supplied })).ssl).toEqual({
      ca: pem("supplied"),
    })
    expect((await resolve(`sslmode=verify-full&sslrootcert=${file.ca}`, { ssl: false })).ssl).toBe(false)
    expect((await resolve("", { ssl: true })).ssl).toBe(true)
    // DATABASE_CA still wins over an opt-out, as it did before.
    expect((await resolve("sslmode=disable", { ssl: false, ca: supplied })).ssl).toEqual({ ca: pem("supplied") })
  })

  it("does not read certificate files that DATABASE_CA or a TLS opt-out discards", async () => {
    const missing = join(directory, "absent.pem")
    const supplied = Redacted.make(pem("supplied"))
    expect((await resolve(`sslmode=verify-full&sslrootcert=${missing}`, { ca: supplied })).ssl).toEqual({
      ca: pem("supplied"),
    })
    expect((await resolve(`sslmode=verify-full&sslcert=${missing}&sslkey=${missing}`, { ssl: false })).ssl).toBe(false)
  })

  it("fails naming the unreadable parameter and its errno, never the URL", async () => {
    const missing = join(directory, "absent.pem")
    const error = await refusal(`sslmode=verify-full&sslrootcert=${file.ca}&sslkey=${missing}`)
    expect(error).toEqual(new PostgresURL.CertificateError({ parameter: "sslkey", code: "ENOENT" }))
    expect(error.message).not.toContain("secret")
  })

  it.each([
    ["sslnegotiation=direct", "sslnegotiation"],
    ["ssl=false", "ssl"],
    ["uselibpqcompat=true&sslmode=verify-ca", "sslmode"],
  ] as const)("refuses %s, which node-postgres refused or the driver cannot honor", async (query, parameter) => {
    expect(await refusal(query)).toEqual(new PostgresURL.UnsupportedError({ parameter }))
  })

  it("fails a URL that does not parse as a typed error, not a crash", async () => {
    const error = await Effect.runPromise(
      Effect.flip(PostgresURL.resolve(Redacted.make("postgresql://gateway:secret@db.test:99999/app"))),
    )
    expect(error).toEqual(new PostgresURL.UnsupportedError({ parameter: "url" }))
    expect(error.message).not.toContain("secret")
  })
})
