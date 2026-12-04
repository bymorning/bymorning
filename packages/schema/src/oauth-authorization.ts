export * as OAuthAuthorization from "./oauth-authorization.js"

import { Schema } from "effect"
import { ascending } from "./identifier.js"
import { statics } from "./schema.js"
import { brand } from "./brand.js"

export const ID = Schema.String.check(Schema.isStartingWith("oau_")).pipe(
  brand("OAuthAuthorization.ID"),
  statics((schema) => ({ create: () => schema.make("oau_" + ascending()) })),
)
export type ID = typeof ID.Type
