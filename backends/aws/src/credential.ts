/**
 * AWS SDK default credential chain as the deployment's AwsCredential source:
 * environment variables, shared config and SSO caches, web identity tokens
 * (Kubernetes and Azure federation), process credentials, and container or
 * instance metadata (ECS task role). A fresh chain runs on every call, and
 * `ignoreCache` bypasses the SDK's per-process file cache, so credentials
 * rotated on disk without an expiration (for example shared-config keys
 * rewritten by a corporate SSO tool, or `aws sso login`) are always re-read.
 * Either alone pins the first read for the process lifetime.
 */
import { fromNodeProviderChain } from "@aws-sdk/credential-providers"
import { AwsCredential } from "@bymorning/core/aws-credential"
import { Data, Effect } from "effect"

/** The SDK error class name when it is one identifier, otherwise `unknown`. */
const errorName = (cause: unknown) =>
  cause instanceof Error && /^[A-Za-z0-9_]+$/.test(cause.name) ? cause.name : "unknown"

/** The chain failed; carries only the SDK error class name. Private: callers see AwsCredential.UnavailableError. */
class ChainError extends Data.TaggedError("ChainError")<{ readonly kind: string }> {}

/**
 * AWS SDK default chain, resolved afresh per call. The chain itself honors
 * AWS_PROFILE, AWS_ROLE_ARN with AWS_WEB_IDENTITY_TOKEN_FILE, and the ECS
 * container-credentials variables, so hosts pass nothing.
 */
export const chain: AwsCredential.Source = {
  resolve: () =>
    Effect.tryPromise({
      try: () => fromNodeProviderChain({ ignoreCache: true })(),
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
