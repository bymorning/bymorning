/** Installation documents use the normal Config / Plugin activation path. */
import { Config } from "@bymorning/schema/config"
import { AbsolutePath } from "@bymorning/schema/schema"
import { Effect, Schema } from "effect"
import { parse, type ParseError } from "jsonc-parser"
import { readFile } from "node:fs/promises"
import path from "node:path"

const Input = Schema.Struct({
  plugins: Config.Info.fields.plugins,
  code_interpreter: Config.Info.fields.code_interpreter,
})

export class ConfigError extends Schema.TaggedError<ConfigError>()("Application.ConfigError", {
  message: Schema.String,
}) {}

/** Read an installation document's text; the failure names the path, never the content. */
export const read = (file: string) =>
  Effect.tryPromise({
    try: () => readFile(file, "utf8"),
    catch: () => new ConfigError({ message: `Unable to read installation configuration: ${file}` }),
  })

/** Environment references are resolved only in installation documents; options contain no credentials. */
export const load = (file: string, environment: Readonly<Record<string, string | undefined>>) =>
  Effect.gen(function* () {
    const text = yield* read(file)
    return yield* decode(text, file, environment)
  })

/**
 * An environment reference: `{ "env": NAME }` for a required input, or
 * `{ "env": NAME, "default": VALUE }` for an optional one. Any other object,
 * including one with further keys, is not a reference and passes through.
 */
const reference = (
  node: object,
): { readonly name: string; readonly optional: boolean; readonly fallback: unknown } | undefined => {
  if (!("env" in node) || typeof node.env !== "string") return undefined
  const keys = Object.keys(node)
  if (keys.length === 1) return { name: node.env, optional: false, fallback: undefined }
  if (keys.length === 2 && "default" in node) return { name: node.env, optional: true, fallback: node.default }
  return undefined
}

/**
 * Names the document references, with or without a default, in document
 * order, so a host can resolve them from its own configuration source before
 * substitution. Malformed JSONC yields no names; `decode` reports it.
 */
export const references = (text: string): ReadonlyArray<string> => {
  const errors: ParseError[] = []
  const value = parse(text, errors, { allowTrailingComma: true }) as unknown
  if (errors.length) return []
  const names: string[] = []
  const walk = (node: unknown): void => {
    if (Array.isArray(node)) return node.forEach(walk)
    if (node === null || typeof node !== "object") return
    const found = reference(node)
    if (found !== undefined) {
      if (!names.includes(found.name)) names.push(found.name)
      return
    }
    Object.values(node).forEach(walk)
  }
  walk(value)
  return names
}

export const decode = (text: string, file: string, environment: Readonly<Record<string, string | undefined>>) =>
  Effect.gen(function* () {
    const input = yield* Effect.try({
      try: () => {
        const errors: ParseError[] = []
        const value = parse(text, errors, { allowTrailingComma: true }) as unknown
        if (errors.length) throw new Error("Invalid JSONC")
        return substitute(value, environment)
      },
      // The reference is a variable name, never a value; naming it tells the
      // deployer which setting the document needs.
      catch: (cause) =>
        new ConfigError({
          message:
            cause instanceof MissingReference
              ? `Invalid installation configuration: ${file} references ${cause.name}, which is not set`
              : `Invalid installation configuration: ${file}`,
        }),
    })
    const decoded = yield* Schema.decodeUnknownEffect(Input)(input).pipe(
      Effect.flatMap(Schema.decodeUnknownEffect(Config.Info)),
      Effect.mapError(() => new ConfigError({ message: `Invalid plugin configuration: ${file}` })),
    )
    return Config.Document.make({ type: "document", path: AbsolutePath.make(path.resolve(file)), info: decoded })
  })

class MissingReference extends Error {
  constructor(readonly name: string) {
    super(`Missing environment reference: ${name}`)
  }
}

function substitute(value: unknown, environment: Readonly<Record<string, string | undefined>>): unknown {
  if (Array.isArray(value)) return value.map((entry) => substitute(entry, environment))
  if (value === null || typeof value !== "object") return value
  const found = reference(value)
  if (found !== undefined) {
    // A default is document text, never a secret, and a string like every resolved value.
    if (found.optional && typeof found.fallback !== "string") throw new Error("Invalid reference default")
    const resolved = environment[found.name]
    if (resolved !== undefined) return resolved
    if (found.optional) return found.fallback
    throw new MissingReference(found.name)
  }
  return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, substitute(entry, environment)]))
}
