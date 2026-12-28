import { Effect } from "effect"
import { expect, test } from "vitest"
import { decode, references } from "./configuration.js"

test("decodes JSONC installation declarations and resolves non-secret resource references", async () => {
  const entry = await Effect.runPromise(
    decode(
      `{
    // Resource values are provided by the installation.
    "plugins": [{ "package": "example", "options": { "identifier": { "env": "RESOURCE" } } }],
    "code_interpreter": { "implementation": "example" },
  }`,
      "/installation/bymorning.jsonc",
      { RESOURCE: "resource-123" },
    ),
  )
  expect(entry.path).toBe("/installation/bymorning.jsonc")
  expect(entry.info.plugins).toEqual([{ package: "example", options: { identifier: "resource-123" } }])
  expect(entry.info.code_interpreter).toEqual({ implementation: "example" })
})

test("refuses malformed JSONC and unresolved references without exposing values", async () => {
  for (const text of ["{invalid", '{"plugins":[{"package":"example","options":{"identifier":{"env":"MISSING"}}}]}']) {
    const result = await Effect.runPromise(decode(text, "/installation/bymorning.jsonc", {}).pipe(Effect.flip))
    expect(result._tag).toBe("Application.ConfigError")
  }
})

const optional = (value: unknown) =>
  JSON.stringify({ plugins: [{ package: "example", options: { gateway: value } }] })

const options = async (text: string, environment: Readonly<Record<string, string | undefined>>) => {
  const entry = await Effect.runPromise(decode(text, "/installation/bymorning.jsonc", environment))
  return (entry.info.plugins?.[0] as { readonly options?: unknown }).options
}

test("an optional reference resolves to its default when the name is unset, and to the set value otherwise", async () => {
  const text = optional({ env: "GATEWAY", default: "off" })
  expect(await options(text, {})).toEqual({ gateway: "off" })
  expect(await options(text, { GATEWAY: "https://gateway.example/mcp" })).toEqual({
    gateway: "https://gateway.example/mcp",
  })
  expect(references(text)).toEqual(["GATEWAY"])
})

test("refuses a default that is not a string, even when the name is set", async () => {
  for (const fallback of [false, 0, null, { value: "off" }, ["off"]]) {
    const text = optional({ env: "GATEWAY", default: fallback })
    for (const environment of [{}, { GATEWAY: "set" }]) {
      const result = await Effect.runPromise(decode(text, "/installation/bymorning.jsonc", environment).pipe(Effect.flip))
      expect(result._tag).toBe("Application.ConfigError")
      expect(result.message).toBe("Invalid installation configuration: /installation/bymorning.jsonc")
    }
  }
})

test("an object with env and any other key is not a reference", async () => {
  const value = { env: "GATEWAY", fallback: "off" }
  expect(await options(optional(value), { GATEWAY: "set" })).toEqual({ gateway: value })
  expect(references(optional(value))).toEqual([])
})
