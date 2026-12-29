/**
 * Google access tokens for Vertex AI, and the Installation's Vertex settings.
 *
 * Integration decides which Connection applies; this authority only mints a
 * token for the selected one. The host supplies the source, as it does for
 * `AwsCredential`: `google-auth-library` lives in `@bymorning/backend-google`, so
 * Core never imports it. The source alone caches tokens and shares an exchange
 * in flight.
 *
 * The Installation owns the project, the location and the federation. They are
 * host settings the installer writes, never Workspace input, so no Workspace can
 * reach a project or location the Installation has not configured.
 */
export * as GoogleCredential from "./google-credential.js"

import { AwsRegion } from "@bymorning/schema/aws-region"
import {
  GoogleAudience,
  GoogleLocation,
  GoogleProject,
  GoogleRegion,
  GoogleServiceAccount,
} from "@bymorning/schema/google-location"
import { makeGlobalNode, tags } from "@bymorning/util/effect/app-node"
import { LayerNode } from "@bymorning/util/effect/layer-node"
import { Config, Context, Effect, Layer, Option, Redacted, Schema } from "effect"
import type { AwsCredential } from "./aws-credential.js"

/** Host settings naming the Installation's Vertex project, location and federation. */
export const settingNames = {
  project: "BYMORNING_VERTEX_PROJECT",
  location: "BYMORNING_VERTEX_LOCATION",
  audience: "BYMORNING_VERTEX_AUDIENCE",
  serviceAccount: "BYMORNING_VERTEX_SERVICE_ACCOUNT",
  stsLocation: "BYMORNING_VERTEX_STS_LOCATION",
} as const

/** The Installation's Vertex configuration. */
export interface Settings {
  readonly project: GoogleProject
  readonly location: GoogleLocation
  /** Present when the deployment's own identity is federated to Google. */
  readonly federation?: {
    readonly audience: GoogleAudience
    /** Present when the federated identity impersonates a service account. */
    readonly serviceAccount?: GoogleServiceAccount
    /** Present when the exchange uses the regional Security Token Service endpoint of this region instead of the global one. */
    readonly stsLocation?: GoogleRegion
    /** The deployment's AWS Region, from `AWS_REGION` or `AWS_DEFAULT_REGION`, which the AWS proof is signed for. */
    readonly region: AwsRegion
  }
}

/** A Vertex host setting is invalid, or set without the settings it depends on. */
export class SettingsError extends Schema.TaggedError<SettingsError>()("GoogleCredential.SettingsError", {
  setting: Schema.String,
  reason: Schema.String,
}) {}

const read = (name: string) =>
  Config.option(Config.String(name)).pipe(
    Effect.map(Option.getOrUndefined),
    Effect.map((value) => (value === undefined || value.trim().length === 0 ? undefined : value.trim())),
    Effect.mapError(() => new SettingsError({ setting: name, reason: "could not be read" })),
  )

const decode = <S extends Schema.Top & { readonly DecodingServices: never }>(
  schema: S,
  setting: string,
  value: string,
  reason: string,
) =>
  Schema.decodeUnknownEffect(schema)(value).pipe(Effect.mapError(() => new SettingsError({ setting, reason })))

const withFederation = (base: Omit<Settings, "federation">, federation?: Settings["federation"]): Settings =>
  federation === undefined ? base : { ...base, federation }

/**
 * Read the Installation's Vertex settings. `undefined` when none is set; a
 * partial or invalid set fails, so the host refuses to start with it. A
 * federation also needs the deployment's AWS Region: without one it fails
 * rather than signing for a default Region, which is wrong in GovCloud.
 */
export const settings = Effect.gen(function* () {
  const project = yield* read(settingNames.project)
  const location = yield* read(settingNames.location)
  const audience = yield* read(settingNames.audience)
  const serviceAccount = yield* read(settingNames.serviceAccount)
  const stsLocation = yield* read(settingNames.stsLocation)
  if (
    project === undefined &&
    location === undefined &&
    audience === undefined &&
    serviceAccount === undefined &&
    stsLocation === undefined
  )
    return undefined
  if (project === undefined)
    return yield* new SettingsError({ setting: settingNames.project, reason: "is required with any Vertex setting" })
  if (location === undefined)
    return yield* new SettingsError({ setting: settingNames.location, reason: "is required with any Vertex setting" })
  if (serviceAccount !== undefined && audience === undefined)
    return yield* new SettingsError({ setting: settingNames.audience, reason: "is required with a service account" })
  if (stsLocation !== undefined && audience === undefined)
    return yield* new SettingsError({ setting: settingNames.audience, reason: "is required with an STS location" })
  const base = {
    project: yield* decode(GoogleProject, settingNames.project, project, "must be a Google Cloud project ID"),
    location: yield* decode(GoogleLocation, settingNames.location, location, "must be a Google Cloud location"),
  }
  if (audience === undefined) return withFederation(base)
  const federation = {
    audience: yield* decode(
      GoogleAudience,
      settingNames.audience,
      audience,
      "must be a workload identity pool provider audience",
    ),
    ...(serviceAccount === undefined
      ? {}
      : {
          serviceAccount: yield* decode(
            GoogleServiceAccount,
            settingNames.serviceAccount,
            serviceAccount,
            "must be a user-managed service account email",
          ),
        }),
    ...(stsLocation === undefined
      ? {}
      : {
          stsLocation: yield* decode(
            GoogleRegion,
            settingNames.stsLocation,
            stsLocation,
            "must be a single Google Cloud region",
          ),
        }),
  }
  // Resolved as for Bedrock's deployment Connection, without its us-east-1 default.
  const primary = yield* read("AWS_REGION")
  const regionSetting = primary === undefined ? "AWS_DEFAULT_REGION" : "AWS_REGION"
  const region = primary ?? (yield* read("AWS_DEFAULT_REGION"))
  if (region === undefined)
    return yield* new SettingsError({
      setting: "AWS_REGION",
      reason: `is required with ${settingNames.audience} (or AWS_DEFAULT_REGION)`,
    })
  return withFederation(base, {
    ...federation,
    region: yield* decode(AwsRegion, regionSetting, region, "must be an AWS Region in a supported partition"),
  })
})

/** A Google access token and its expiry, in epoch milliseconds. */
export interface Token {
  readonly token: Redacted.Redacted<string>
  readonly expires: number
}

/**
 * The identity a federation exchanges with Google STS. Only the deployment's
 * AWS identity today; another identity source (such as an Azure managed
 * identity) is a new member here, and nothing else changes.
 */
export type Subject = {
  readonly type: "aws"
  /** The deployment's AWS Region, which selects the regional AWS STS endpoint the proof is signed for. */
  readonly region: AwsRegion
  /** Called on every exchange; `AwsCredential` decides how long a credential is reused. */
  readonly credential: () => Effect.Effect<AwsCredential.Value, AwsCredential.UnavailableError>
}

/** What to mint a token from. */
export type Request =
  | { readonly type: "key"; readonly key: Redacted.Redacted<string> }
  | {
      readonly type: "federation"
      readonly audience: GoogleAudience
      readonly serviceAccount?: GoogleServiceAccount
      /** The regional Security Token Service endpoint to exchange at; the global endpoint when absent. */
      readonly stsLocation?: GoogleRegion
      readonly subject: Subject
    }

/** No token could be minted (no source, an invalid key, or a refused exchange). */
export class UnavailableError extends Schema.TaggedError<UnavailableError>()("GoogleCredential.UnavailableError", {}) {}

/** Google access token authority. */
export interface Interface {
  /** Mint on every use; never cached here. The source decides how long a token is reused. */
  readonly mint: (request: Request) => Effect.Effect<Token, UnavailableError>
}

/** Google access token authority. */
export class Service extends Context.Service<Service, Interface>()("@bymorning/core/GoogleCredential") {}

/** Host-supplied token source. Failures carry no detail: no key, email, or audience reaches a log. */
export interface Source {
  readonly mint: (request: Request) => Effect.Effect<Token, UnavailableError>
}

/** A source that is always unavailable: hosts without Google, and tests. */
export const unavailable = { mint: () => Effect.fail(new UnavailableError({})) } satisfies Source

/** Build the authority over one host-supplied source. */
export const layer = (source: Source): Layer.Layer<Service> =>
  Layer.succeed(
    Service,
    Service.of({ mint: (request) => source.mint(request).pipe(Effect.withSpan("GoogleCredential.mint")) }),
  )

/** Host-selected process-global authority. */
export const node = LayerNode.unbound<Service, Interface, typeof tags.values.global, unknown>(
  Service,
  tags.values.global,
)

/** Bind a host's token source. */
export const configured = (source: Source) => makeGlobalNode({ service: Service, layer: layer(source), deps: [] })
