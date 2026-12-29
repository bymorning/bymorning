export * as OAuthClient from "./oauth-client.js"

import { Schema } from "effect"
import { ascending } from "./identifier.js"
import { statics } from "./schema.js"
import { brand } from "./brand.js"

export const ID = Schema.String.check(Schema.isStartingWith("ocl_")).pipe(
  brand("OAuthClient.ID"),
  statics((schema) => ({ create: () => schema.make("ocl_" + ascending()) })),
)
export type ID = typeof ID.Type

/** An absolute redirect URI without a fragment (RFC 6749 section 3.1.2). */
export const RedirectUri = Schema.String.check(
  Schema.makeFilter((value) =>
    URL.canParse(value) && !value.includes("#") ? true : "Expected an absolute URI without a fragment",
  ),
)

/**
 * A Configured Client: an OAuth client the installation declares, with a fixed client ID. Only a Configured Client
 * may request the `api` Audience. Loopback redirect URIs (`http://127.0.0.1/...`, `http://[::1]/...`) match any port.
 */
export const Configured = Schema.Struct({
  // Stored client IDs are at most 30 characters, like the IDs ByMorning generates.
  id: ID.check(
    Schema.makeFilter((value) =>
      value.length <= 30 ? true : `Configured Client ID ${value} is longer than 30 characters`,
    ),
  ),
  name: Schema.NonEmptyString,
  redirectUris: Schema.NonEmptyArray(RedirectUri),
})
export interface Configured extends Schema.Schema.Type<typeof Configured> {}
