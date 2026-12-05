/**
 * Connection options for `@effect/sql-pg` from a libpq-style DATABASE_URL.
 *
 * The 4.x driver parses only `host`, `port`, `user`, `password`, `dbname`,
 * `application_name`, `options`, `connect_timeout` and `sslmode`, and silently
 * ignores every other query parameter. Installations wrote their URLs for
 * node-postgres, so TLS is resolved by node-postgres's own parser
 * (`pg-connection-string`) and handed to the driver as explicit options:
 * `sslmode`, the `ssl` flag, `sslrootcert`/`sslcert`/`sslkey`, `uselibpqcompat`,
 * repeated parameters, their precedence, and the `PGSSLMODE` fallback all behave
 * as before.
 * Session timeouts the driver ignores are sent as startup parameters.
 */
export * as PostgresURL from "./url.js"

import { Effect, Redacted, Schema } from "effect"
import type { ConnectionOptions } from "node:tls"
import { parse } from "pg-connection-string"

export interface Input {
  /** Explicit TLS setting; `false` disables TLS (PGlite sockets). Wins over the URL. */
  readonly ssl?: boolean
  /** PEM CA certificate verifying the server (the host's DATABASE_CA). Wins over everything else. */
  readonly ca?: Redacted.Redacted<string>
}

export interface Options {
  /** The URL without its TLS and session-timeout parameters. */
  readonly url: Redacted.Redacted<string>
  readonly ssl?: boolean | ConnectionOptions
  readonly startupParameters: Readonly<Record<string, string>>
}

/** A certificate file named in DATABASE_URL could not be read. Names the parameter and errno code, never the URL. */
export class CertificateError extends Schema.TaggedError<CertificateError>()("PostgresURL.CertificateError", {
  parameter: Schema.String,
  code: Schema.String,
}) {
  override get message() {
    return `DATABASE_URL ${this.parameter} could not be read (${this.code})`
  }
}

/**
 * DATABASE_URL does not parse (`parameter` is `url`), or sets a TLS parameter in a way the driver cannot honor
 * or node-postgres refused.
 */
export class UnsupportedError extends Schema.TaggedError<UnsupportedError>()("PostgresURL.UnsupportedError", {
  parameter: Schema.String,
}) {
  override get message() {
    return this.parameter === "url"
      ? "DATABASE_URL is not a valid URL"
      : `DATABASE_URL ${this.parameter} cannot be used as given`
  }
}

const files = ["sslrootcert", "sslcert", "sslkey"] as const
const tlsParameters = ["ssl", "sslmode", ...files, "uselibpqcompat", "sslnegotiation"] as const
const startup = ["statement_timeout", "lock_timeout", "idle_in_transaction_session_timeout"] as const

const last = (params: URLSearchParams, name: string) => params.getAll(name).at(-1)

/** Resolve driver options for one DATABASE_URL. */
export const resolve = (
  url: Redacted.Redacted<string>,
  input: Input = {},
): Effect.Effect<Options, CertificateError | UnsupportedError> =>
  Effect.gen(function* () {
    const driver = yield* Effect.try({
      try: () => new URL(Redacted.value(url)),
      catch: () => new UnsupportedError({ parameter: "url" }),
    })
    const params = driver.searchParams
    // The driver always negotiates with an SSLRequest; it cannot open TLS directly.
    if (last(params, "sslnegotiation") === "direct") return yield* new UnsupportedError({ parameter: "sslnegotiation" })

    // node-postgres's reading of the URL, without the files DATABASE_CA or a TLS opt-out would discard.
    const reference = new URL(driver.href)
    if (input.ssl === false) for (const name of files) reference.searchParams.delete(name)
    else if (input.ca !== undefined) reference.searchParams.delete("sslrootcert")
    const parsed = yield* Effect.try({
      try: () => parse(reference.href),
      catch: (cause) => refusal(cause, reference.searchParams),
    })
    // node-postgres mapped `ssl=no-verify` itself, and failed to connect with any other unrecognized `ssl` value.
    // The spread keeps the `checkServerIdentity` that uselibpqcompat's verify-ca adds.
    const tls: boolean | string | ConnectionOptions | undefined =
      parsed.ssl === "no-verify"
        ? { rejectUnauthorized: false }
        : typeof parsed.ssl === "object"
          ? { ...parsed.ssl, cert: parsed.ssl.cert ?? undefined }
          : parsed.ssl
    if (typeof tls === "string") return yield* new UnsupportedError({ parameter: "ssl" })

    const startupParameters: Record<string, string> = {}
    for (const name of startup) {
      const value = last(params, name)
      if (value !== undefined) startupParameters[name] = value
    }
    for (const name of [...tlsParameters, ...startup]) params.delete(name)
    const ssl = select(input, tls)
    return { url: Redacted.make(driver.href), ...(ssl === undefined ? {} : { ssl }), startupParameters }
  })

/** A file the parser could not read becomes a CertificateError; node-postgres's own refusals stay refusals. */
const refusal = (cause: unknown, params: URLSearchParams): CertificateError | UnsupportedError => {
  const error = cause as { code?: unknown; path?: unknown } | null
  if (typeof error?.code === "string") {
    const parameter = files.find((name) => last(params, name) === error.path) ?? "sslrootcert"
    return new CertificateError({ parameter, code: error.code })
  }
  // `uselibpqcompat=true&sslmode=verify-ca` without `sslrootcert` is the parser's only refusal.
  return new UnsupportedError({ parameter: "sslmode" })
}

/** node-postgres's fallback when the URL sets no TLS parameter; the driver does not read PGSSLMODE. */
const environment = (mode: string | undefined): boolean | ConnectionOptions | undefined => {
  switch (mode) {
    case "disable":
      return false
    case "prefer":
    case "require":
    case "verify-ca":
    case "verify-full":
      return true
    case "no-verify":
      return { rejectUnauthorized: false }
    default:
      return undefined
  }
}

/** DATABASE_CA wins and always verifies; then an explicit `false`; then node-postgres's reading of the URL. */
const select = (
  input: Input,
  ssl: boolean | ConnectionOptions | undefined,
): boolean | ConnectionOptions | undefined => {
  if (input.ca !== undefined) {
    // The URL's client certificate still applies; its verification settings do not.
    const client = typeof ssl === "object" ? { cert: ssl.cert, key: ssl.key } : {}
    return defined({ ...client, ca: Redacted.value(input.ca) })
  }
  if (input.ssl === false) return false
  if (ssl === undefined) return input.ssl ?? environment(process.env.PGSSLMODE)
  if (typeof ssl === "boolean") return ssl
  return defined(ssl)
}

/** Drop unset fields so they cannot override the driver's TLS defaults. */
const defined = (options: ConnectionOptions): ConnectionOptions =>
  Object.fromEntries(Object.entries(options).filter(([, value]) => value !== undefined && value !== null))
