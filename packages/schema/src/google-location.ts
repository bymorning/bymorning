import { Schema } from "effect"
import { brand } from "./brand.js"

/**
 * Google Cloud location the Installation configures for Vertex AI: `global`, a
 * jurisdictional multi-region (`us`, `eu`), or a region such as `us-central1`.
 * The location alone determines the endpoint host; Google determines which
 * Models it serves.
 */
export const GoogleLocation = Schema.String.check(
  Schema.isPattern(/^(?:global|us|eu|[a-z]+-[a-z]+[1-9][0-9]*)$/u),
).pipe(brand("GoogleLocation"))

/** Google Cloud location the Installation configures for Vertex AI. */
export type GoogleLocation = typeof GoogleLocation.Type

/**
 * A single Google Cloud region such as `us-west1`: never `global` or a
 * multi-region. Names the regional Security Token Service endpoint a
 * federation exchanges at.
 */
export const GoogleRegion = Schema.String.check(Schema.isPattern(/^[a-z]+-[a-z]+[1-9][0-9]*$/u)).pipe(
  brand("GoogleRegion"),
)

/** A single Google Cloud region. */
export type GoogleRegion = typeof GoogleRegion.Type

/** Google Cloud project ID: 6 to 30 lowercase letters, digits, or hyphens, starting with a letter. */
export const GoogleProject = Schema.String.check(Schema.isPattern(/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/u)).pipe(
  brand("GoogleProject"),
)

/** Google Cloud project ID. */
export type GoogleProject = typeof GoogleProject.Type

/**
 * Workload identity pool provider audience, as Google STS expects it:
 * `//iam.googleapis.com/projects/<number>/locations/global/workloadIdentityPools/<pool>/providers/<provider>`.
 */
export const GoogleAudience = Schema.String.check(
  Schema.isPattern(
    /^\/\/iam\.googleapis\.com\/projects\/[0-9]+\/locations\/global\/workloadIdentityPools\/[a-z0-9-]{4,32}\/providers\/[a-z0-9-]{4,32}$/u,
  ),
).pipe(brand("GoogleAudience"))

/** Workload identity pool provider audience. */
export type GoogleAudience = typeof GoogleAudience.Type

/** User-managed service account email, which appears in the impersonation URL path. */
export const GoogleServiceAccount = Schema.String.check(
  Schema.isPattern(/^[a-z][a-z0-9-]{4,28}[a-z0-9]@[a-z][a-z0-9-]{4,28}[a-z0-9]\.iam\.gserviceaccount\.com$/u),
).pipe(brand("GoogleServiceAccount"))

/** User-managed service account email. */
export type GoogleServiceAccount = typeof GoogleServiceAccount.Type

/**
 * Vertex AI hostname for a location: `aiplatform.googleapis.com` for `global`,
 * the Regional Endpoint Platform domain for a multi-region, and
 * `<region>-aiplatform.googleapis.com` for a region.
 */
export const vertexHost = (location: GoogleLocation): string =>
  location === "global"
    ? "aiplatform.googleapis.com"
    : location === "us" || location === "eu"
      ? `aiplatform.${location}.rep.googleapis.com`
      : `${location}-aiplatform.googleapis.com`
