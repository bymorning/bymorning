/**
 * AWS Signature Version 4 request signing. Pure: the caller supplies the
 * credential and the final request (URL, headers, exact body bytes); nothing is
 * looked up here and nothing is sent. Credential resolution is the caller's
 * authority (Core's AwsCredential), so this module stays free of cloud SDKs.
 */
export * as SigV4 from "./sigv4.js"

import { AwsV4Signer } from "aws4fetch"
import { Effect, Schema } from "effect"

/** Credential material for one signature. Structurally matches Core's AwsCredential.Value. */
export interface Credential {
  readonly accessKeyId: string
  readonly secretAccessKey: string
  readonly sessionToken?: string
}

export interface Input {
  readonly method: string
  readonly url: string
  readonly headers: Readonly<Record<string, string>>
  /** The exact bytes that will be sent; the signature covers their hash. */
  readonly body: string | Uint8Array
  /** Signing service name, for example "bedrock" or "bedrock-agentcore". */
  readonly service: string
  /** Region of the signing scope; must match the endpoint's region. */
  readonly region: string
  readonly credential: Credential
  /** Fixed X-Amz-Date (`YYYYMMDDTHHMMSSZ`) for deterministic tests; defaults to now. */
  readonly datetime?: string
}

/** The request could not be signed (malformed URL or headers). Carries no request or credential material. */
export class SignError extends Schema.TaggedError<SignError>()("SigV4.SignError", {}) {}

/** Sign one request. Returns the complete header set to send, input headers included. */
export const sign = (input: Input): Effect.Effect<Record<string, string>, SignError> =>
  Effect.tryPromise({
    try: async () => {
      const signed = await new AwsV4Signer({
        method: input.method,
        url: input.url,
        headers: Object.entries(input.headers),
        body: input.body,
        service: input.service,
        region: input.region,
        accessKeyId: input.credential.accessKeyId,
        secretAccessKey: input.credential.secretAccessKey,
        ...(input.credential.sessionToken === undefined ? {} : { sessionToken: input.credential.sessionToken }),
        ...(input.datetime === undefined ? {} : { datetime: input.datetime }),
      }).sign()
      return Object.fromEntries(signed.headers.entries())
    },
    catch: () => new SignError({}),
  })
