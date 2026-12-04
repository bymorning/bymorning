/**
 * `Schema.brand` that also records the brand name as the `brand` annotation. Effect 4 keeps brands in TypeScript
 * types only, so the generated clients read this annotation to emit branded types.
 */
import { Schema } from "effect"

export const brand =
  <const B extends string>(identifier: B & Parameters<typeof Schema.brand<B>>[0]) =>
  <S extends Schema.ConstraintRebuildable>(self: S): Schema.brand<S["Rebuild"], B> =>
    Schema.brand<B>(identifier)(self).annotate({ brand: identifier })
