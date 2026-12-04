import { HttpApiMiddleware } from "effect/http-api"
import { InvalidRequestError } from "../errors.js"

/** API-wide translation of request schema failures into the declared error contract. */
export class SchemaErrorMiddleware extends HttpApiMiddleware.Service<SchemaErrorMiddleware>()(
  "@bymorning/HttpApiSchemaError",
  { error: InvalidRequestError },
) {}
