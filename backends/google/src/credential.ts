/**
 * `google-auth-library` as the deployment's GoogleCredential source: a
 * service-account key through the JWT bearer grant, or the deployment's AWS
 * identity through workload identity federation (Google STS, then IAM
 * Credentials when a service account is impersonated).
 *
 * Every endpoint is fixed: the JWT grant always posts to
 * `oauth2.googleapis.com` (a key's `token_uri` is never read), the exchange to
 * `sts.googleapis.com` or, with an STS location, to that validated region's
 * `sts.<region>.rep.googleapis.com`, impersonation to
 * `iamcredentials.googleapis.com`, and the signed AWS proof names the
 * library's fixed regional AWS STS URL. No setting, Workspace input, or key
 * field can send a signed assertion or AWS proof anywhere else.
 *
 * This module is the only cache. A token is reused while it is more than
 * `refreshMargin` from expiry, and callers that arrive while an exchange is in
 * flight share it. Entries are keyed by audience, service account and Region,
 * or by a SHA-256 of the key; the raw key is never a map key or a log field.
 */
import { createHash } from "node:crypto"
import { GoogleCredential } from "@bymorning/core/google-credential"
import type { GoogleRegion } from "@bymorning/schema/google-location"
import { Data, Effect, Redacted } from "effect"
import { AwsClient, JWT } from "google-auth-library"

/** OAuth scope for Vertex AI. */
const scope = "https://www.googleapis.com/auth/cloud-platform"

/**
 * Google STS token exchange endpoint: the global one, or the regional one of a
 * validated region. Data boundaries such as Assured Workloads ITAR cover only
 * the regional endpoints.
 */
export const tokenURL = (stsLocation?: GoogleRegion) =>
  stsLocation === undefined
    ? "https://sts.googleapis.com/v1/token"
    : `https://sts.${stsLocation}.rep.googleapis.com/v1/token`

/** IAM Credentials impersonation endpoint for one validated service account. */
export const impersonationURL = (serviceAccount: string) =>
  `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${serviceAccount}:generateAccessToken`

/** A token this close to its expiry is refreshed before use. */
const refreshMargin = 5 * 60_000

/** Lifetime assumed when Google reports no expiry: shorter than any token Google issues. */
const assumedLifetime = 30 * 60_000

/** The exchange failed; carries only the error class name. Private: callers see GoogleCredential.UnavailableError. */
class ExchangeError extends Data.TaggedError("ExchangeError")<{ readonly kind: string }> {}

/** The error class name when it is one identifier, otherwise `unknown`. */
const errorName = (cause: unknown) =>
  cause instanceof Error && /^[A-Za-z0-9_]+$/.test(cause.name) ? cause.name : "unknown"

/** The fields a service-account key must carry. Anything else in the JSON is ignored. */
interface ServiceAccountKey {
  readonly client_email: string
  readonly private_key: string
  readonly private_key_id?: string
}

/** Parse a service-account key, or `undefined` when it is not one. */
export const parseKey = (json: string): ServiceAccountKey | undefined => {
  try {
    const value: unknown = JSON.parse(json)
    if (typeof value !== "object" || value === null) return undefined
    const key = value as Record<string, unknown>
    if (key.type !== "service_account") return undefined
    if (typeof key.client_email !== "string" || key.client_email.length === 0) return undefined
    if (typeof key.private_key !== "string" || key.private_key.length === 0) return undefined
    return {
      client_email: key.client_email,
      private_key: key.private_key,
      ...(typeof key.private_key_id === "string" ? { private_key_id: key.private_key_id } : {}),
    }
  } catch {
    return undefined
  }
}

/** The cache key for a request: never contains the raw key. */
export const cacheKey = (request: GoogleCredential.Request): string =>
  request.type === "key"
    ? `key:${createHash("sha256").update(Redacted.value(request.key)).digest("hex")}`
    : `federation:${request.audience}:${request.serviceAccount ?? ""}:${request.subject.region}`

interface Minted {
  readonly token: string
  readonly expires: number
}

/** One client per exchange, so the library keeps no token of its own between calls. */
const client = (request: GoogleCredential.Request) => {
  if (request.type === "key") {
    const key = parseKey(Redacted.value(request.key))
    if (key === undefined) throw new TypeError("not a service-account key")
    return new JWT({
      email: key.client_email,
      key: key.private_key,
      ...(key.private_key_id === undefined ? {} : { keyId: key.private_key_id }),
      scopes: [scope],
    })
  }
  const { subject } = request
  return new AwsClient({
    type: "external_account",
    audience: request.audience,
    subject_token_type: "urn:ietf:params:aws:token-type:aws4_request",
    token_url: tokenURL(request.stsLocation),
    ...(request.serviceAccount === undefined
      ? {}
      : { service_account_impersonation_url: impersonationURL(request.serviceAccount) }),
    scopes: [scope],
    aws_security_credentials_supplier: {
      getAwsRegion: async () => subject.region,
      getAwsSecurityCredentials: async () => {
        const credential = await Effect.runPromise(subject.credential())
        return {
          accessKeyId: credential.accessKeyId,
          secretAccessKey: credential.secretAccessKey,
          ...(credential.sessionToken === undefined ? {} : { token: credential.sessionToken }),
        }
      },
    },
  })
}

const exchange = async (request: GoogleCredential.Request): Promise<Minted> => {
  const minter = client(request)
  const { token } = await minter.getAccessToken()
  if (typeof token !== "string" || token.length === 0) throw new TypeError("empty access token")
  const expiry = minter.credentials.expiry_date
  return { token, expires: typeof expiry === "number" ? expiry : Date.now() + assumedLifetime }
}

/** Build a source with its own cache. Hosts use `source`; tests build one each. */
export const make = (): GoogleCredential.Source => {
  const current = new Map<string, Minted>()
  const pending = new Map<string, Promise<Minted>>()
  const mint = (request: GoogleCredential.Request): Promise<Minted> => {
    const key = cacheKey(request)
    const cached = current.get(key)
    if (cached !== undefined && cached.expires - Date.now() > refreshMargin) return Promise.resolve(cached)
    const inFlight = pending.get(key)
    if (inFlight !== undefined) return inFlight
    const started = exchange(request)
      .then(
        (minted) => {
          current.set(key, minted)
          return minted
        },
        (cause: unknown) => {
          current.delete(key)
          throw cause
        },
      )
      .finally(() => pending.delete(key))
    pending.set(key, started)
    return started
  }
  return {
    mint: (request) =>
      Effect.tryPromise({
        try: () => mint(request),
        catch: (cause) => new ExchangeError({ kind: errorName(cause) }),
      }).pipe(
        // One trace naming the error class; the key, email, audience and message stay out of the log.
        Effect.tapError((error) => Effect.logWarning("Google token exchange failed", { name: error.kind })),
        Effect.mapError(() => new GoogleCredential.UnavailableError({})),
        Effect.map((minted) => ({ token: Redacted.make(minted.token), expires: minted.expires })),
      ),
  }
}

/** The process-wide source hosts bind. */
export const source: GoogleCredential.Source = make()
