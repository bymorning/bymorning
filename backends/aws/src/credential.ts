/**
 * AWS SDK default credential chain as the deployment's AwsCredential source:
 * environment variables, shared config and SSO caches, web identity tokens
 * (Kubernetes and Azure federation), process credentials, and container or
 * instance metadata (ECS task role).
 *
 * The last result is reused while its expiration is more than
 * `refreshMargin` away, so a web-identity host makes one STS round trip per
 * credential lifetime instead of one per request. A result without an
 * expiration (static keys from the environment or the shared credentials
 * file) is never reused: the chain runs again on the next call, and
 * `ignoreCache` bypasses the SDK's per-process file cache, so keys rotated on
 * disk (for example by a corporate SSO tool, or `aws sso login`) are re-read.
 */
import { fromNodeProviderChain } from "@aws-sdk/credential-providers"
import { AwsCredential } from "@bymorning/core/aws-credential"
import { Data, Effect } from "effect"

/** The SDK error class name when it is one identifier, otherwise `unknown`. */
const errorName = (cause: unknown) =>
  cause instanceof Error && /^[A-Za-z0-9_]+$/.test(cause.name) ? cause.name : "unknown"

/** The chain failed; carries only the SDK error class name. Private: callers see AwsCredential.UnavailableError. */
class ChainError extends Data.TaggedError("ChainError")<{ readonly kind: string }> {}

/** What one chain run returns: keys, optional session token, optional expiration. */
type Identity = Awaited<ReturnType<ReturnType<typeof fromNodeProviderChain>>>

/** A credential this close to its expiration is refreshed before use. */
const refreshMargin = 5 * 60_000

/** The last credential the chain returned, and the chain run in flight. Process-wide, like the chain itself. */
let current: Identity | undefined
let pending: Promise<Identity> | undefined

/**
 * The current credential while it is still valid past the margin, otherwise
 * one chain run shared by every caller that arrives while it is in flight. A
 * failed run fails each of those callers and leaves nothing new to reuse.
 */
const identity = (): Promise<Identity> => {
  if (current?.expiration !== undefined && current.expiration.getTime() - Date.now() > refreshMargin)
    return Promise.resolve(current)
  pending ??= fromNodeProviderChain({ ignoreCache: true })()
    .then((identity) => (current = identity))
    .finally(() => (pending = undefined))
  return pending
}

/**
 * AWS SDK default chain, reused until near expiry. The chain itself honors
 * AWS_PROFILE, AWS_ROLE_ARN with AWS_WEB_IDENTITY_TOKEN_FILE, and the ECS
 * container-credentials variables, so hosts pass nothing.
 */
export const chain: AwsCredential.Source = {
  resolve: () =>
    Effect.tryPromise({
      try: identity,
      catch: (cause) => new ChainError({ kind: errorName(cause) }),
    }).pipe(
      // One trace naming the SDK error class (`CredentialsProviderError`, a
      // network error name); the message, profile, role, and token path stay
      // out of the log.
      Effect.tapError((error) => Effect.logWarning("AWS credential chain failed", { name: error.kind })),
      Effect.mapError(() => new AwsCredential.UnavailableError({})),
      Effect.map((identity) => ({
        accessKeyId: identity.accessKeyId,
        secretAccessKey: identity.secretAccessKey,
        ...(identity.sessionToken === undefined ? {} : { sessionToken: identity.sessionToken }),
      })),
    ),
}
