/**
 * The deployment's own AWS credentials: Integration's "deployment authentication"
 * for a regional deployment Connection. Integration decides whether such a
 * Connection exists; this authority only produces its credentials when the
 * Connection is resolved. The host supplies the source, as it supplies the Cipher
 * backend: the AWS SDK default chain lives in `@bymorning/backend-aws`, so Core
 * never imports a cloud SDK. Signing with the result is `SigV4.sign` in
 * `@bymorning/util/aws/sigv4`.
 */
export * as AwsCredential from "./aws-credential.js"

import type { AwsRegion } from "@bymorning/schema/aws-region"
import { makeGlobalNode, tags } from "@bymorning/util/effect/app-node"
import { LayerNode } from "@bymorning/util/effect/layer-node"
import { Context, Effect, Layer, Schema } from "effect"

/** Temporary or long-lived AWS credentials for one Region's SigV4 scope. */
export interface Value {
  readonly accessKeyId: string
  readonly secretAccessKey: string
  readonly sessionToken?: string
}

/** The deployment's AWS credentials could not be obtained (no source, or the chain failed). */
export class UnavailableError extends Schema.TaggedError<UnavailableError>()("AwsCredential.UnavailableError", {}) {}

/** Deployment AWS credential authority. */
export interface Interface {
  /** Resolve on every use; never cached here. The source decides how long a credential is reused. */
  readonly resolve: (region: AwsRegion) => Effect.Effect<Value, UnavailableError>
}

/** Deployment AWS credential authority. */
export class Service extends Context.Service<Service, Interface>()("@bymorning/core/AwsCredential") {}

/** Host-supplied credential source. Failures carry no detail: no profile, role, or token path reaches a log. */
export interface Source {
  readonly resolve: (region: AwsRegion) => Effect.Effect<Value, UnavailableError>
}

/** A source that is always unavailable: hosts without AWS, and tests. */
export const unavailable = { resolve: () => Effect.fail(new UnavailableError({})) } satisfies Source

/** Build the authority over one host-supplied source. */
export const layer = (source: Source): Layer.Layer<Service> =>
  Layer.succeed(
    Service,
    Service.of({ resolve: (region) => source.resolve(region).pipe(Effect.withSpan("AwsCredential.resolve")) }),
  )

/** Host-selected process-global authority. */
export const node = LayerNode.unbound<Service, Interface, typeof tags.values.global, unknown>(
  Service,
  tags.values.global,
)

/** Bind a host's credential source. */
export const configured = (source: Source) => makeGlobalNode({ service: Service, layer: layer(source), deps: [] })
