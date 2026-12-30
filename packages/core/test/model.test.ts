import { Model } from "@bymorning/core/model"
import { catalog as pinned } from "@bymorning/models/catalog"
import { models as bedrockModels } from "@bymorning/models/generated/amazon-bedrock"
import { models as openAIModels } from "@bymorning/models/generated/openai"
import * as Provider from "@bymorning/schema/provider"
import { Effect } from "effect"
import { describe, expect, test } from "vitest"
import { bedrockCatalog, govCloudProfiles, openAIBindings, openAICatalog } from "../src/model/direct.js"
import { legacyCatalog } from "../src/model/legacy.js"
import { bindings, joinRegistry, registry } from "../src/model/registry.js"

const generatedCatalogFixture = openAICatalog.filter(({ id }) => id === "gpt-5.6")
const isDeprecated = (model: { readonly lifecycle: string }) => model.lifecycle === "deprecated"
/** Bundled Bedrock IDs: `us-gov.` rows for the documented GovCloud profiles lead the pinned rows. */
const bedrockIDs = (models: ReadonlyArray<(typeof bedrockModels)[number]>) => [
  ...govCloudProfiles
    .filter((apiID) => models.some((model) => model.apiID === apiID))
    .map((apiID) => `us-gov.${apiID.slice("us.".length)}`),
  ...models.map(({ local }) => local.id),
]

// The registry order is the default-selection order: the catalog falls back to the first available model.
test("keeps the default-selection order at the head of the registry and the listing", async () => {
  expect(registry.slice(0, 3).map(({ provider, id, apiID }) => [provider, id, apiID])).toEqual([
    ["openai", "gpt-5.4-mini", "gpt-5.4-mini"],
    ["openai", "gpt-5.6", "gpt-5.6"],
    ["anthropic", "claude-sonnet-5", "claude-sonnet-5"],
  ])
  const listed = await Effect.runPromise(Model.Service.use((models) => models.list).pipe(Effect.provide(Model.layer)))
  expect(listed[0]).toMatchObject({ provider: Provider.OpenAI, id: "gpt-5.4-mini" })
})

test("discovers every nondeprecated pinned row without requiring an execution binding", async () => {
  const discovered = await Effect.runPromise(
    Model.Service.use((service) => service.list).pipe(Effect.provide(Model.layer)),
  )
  const identities = new Set(discovered.map((model) => `${model.provider}/${model.apiID}`))
  for (const provider of Object.values(pinned)) {
    for (const model of Object.values(provider.models)) {
      const name = provider.id === "fireworks-ai" ? "fireworks" : provider.id
      // Vertex lists only Gemini; Model Garden partner rows use another package or a path ID.
      const partner =
        provider.id === Provider.GoogleVertex &&
        ((model.provider?.npm ?? provider.npm) !== provider.npm || model.id.includes("/"))
      expect(identities.has(`${name}/${model.id}`)).toBe(model.status !== "deprecated" && !partner)
    }
  }
  expect(Model.publicID({ provider: Provider.Name.make("groq"), id: "shared-name" })).toBe("groq/shared-name")
})

test("keeps every non-deprecated source model in the executable registry", () => {
  const previouslyFiltered = [
    "chatgpt-image-latest",
    "gpt-image-1",
    "gpt-image-1-mini",
    "gpt-image-1.5",
    "gpt-image-2",
    "gpt-realtime-2.1",
    "text-embedding-3-large",
    "text-embedding-3-small",
    "text-embedding-ada-002",
  ]
  expect(
    registry
      .filter(({ provider, id }) => provider === Provider.OpenAI && previouslyFiltered.includes(id))
      .map(({ id }) => id)
      .sort(),
  ).toEqual(
    previouslyFiltered
      .filter((id) => openAIModels.some((model) => model.local.id === id && !isDeprecated(model)))
      .sort(),
  )
})

test("uses only code-backed provider adapters without generated transport metadata", () => {
  for (const entry of registry.filter(
    ({ provider }) => provider === Provider.OpenAI || provider === Provider.Anthropic,
  )) {
    expect(entry.options).toEqual({})
    expect(entry.variants).toEqual({})
    expect(JSON.stringify(entry.options)).not.toMatch(/https?:|headers|body|npm|env|apiKey/i)
  }
  const bedrock = registry.filter(({ provider }) => provider === Provider.AmazonBedrock)
  expect(bedrock).toHaveLength(bedrockIDs(bedrockModels.filter((model) => !isDeprecated(model))).length)
  for (const entry of bedrock) expect(entry.options).toEqual({})
})

test("adds a GovCloud profile only for each US profile AWS documents in GovCloud", () => {
  const sonnet = "anthropic.claude-sonnet-5"
  const us = bedrockCatalog.find(({ id }) => id === `us.${sonnet}`)!
  const gov = bedrockCatalog.find(({ id }) => id === `us-gov.${sonnet}`)!
  expect(gov).toEqual({
    ...us,
    id: `us-gov.${sonnet}`,
    apiID: `us-gov.${sonnet}`,
    name: "Claude Sonnet 5 (US GovCloud)",
  })
  const binding = (id: string) => bindings.find((entry) => entry.provider === Provider.AmazonBedrock && entry.id === id)
  expect(binding(`us-gov.${sonnet}`)).toEqual({ ...binding(`us.${sonnet}`), id: `us-gov.${sonnet}` })
  // Every documented profile exists in the pinned source; a dropped one must be noticed, not skipped silently.
  for (const apiID of govCloudProfiles)
    expect(
      bedrockModels.map((model) => model.apiID),
      apiID,
    ).toContain(apiID)
  const sourced = new Set<string>(bedrockModels.map(({ apiID }) => apiID))
  const derived = bedrockCatalog.filter(({ id }) => id.startsWith("us-gov.") && !sourced.has(id))
  expect(derived.map(({ apiID }) => apiID)).toEqual(govCloudProfiles.map((apiID) => `us-gov.${apiID.slice(3)}`))
  // Pinned US profiles GovCloud does not serve get no us-gov. row.
  expect(bedrockCatalog.some(({ id }) => id === "us-gov.anthropic.claude-fable-5")).toBe(false)
  expect(bedrockCatalog.some(({ id }) => id === "us-gov.meta.llama4-scout-17b-instruct-v1:0")).toBe(false)
  expect(derived.every(({ name }) => name.endsWith(" (US GovCloud)") && !name.includes("(US) "))).toBe(true)
  // `us-gov.` rows the source lists itself are kept as they are, beside the derived ones.
  const upstream = bedrockModels.filter(({ apiID }) => apiID.startsWith("us-gov."))
  expect(upstream.length).toBeGreaterThan(0)
  for (const { apiID, metadata } of upstream)
    expect(bedrockCatalog.find(({ id }) => id === apiID)?.name, apiID).toBe(metadata.name)
})

test("maps optional generated pricing lanes without importing unsupported fields", () => {
  const gpt56 = openAICatalog.find(({ id }) => id === "gpt-5.6")
  expect(gpt56?.cost).toEqual({
    input: 5,
    output: 30,
    cache: { read: 0.5, write: 6.25 },
    tiers: [
      {
        input: 10,
        output: 45,
        cache: { read: 1, write: 12.5 },
        tier: { type: "context", size: 272_000 },
      },
    ],
    experimentalOver200K: { input: 10, output: 45, cache: { read: 1, write: 12.5 } },
  })
  expect(gpt56).not.toHaveProperty("source")
  expect(gpt56).not.toHaveProperty("unsupported")
  expect(gpt56?.capabilities).not.toHaveProperty("structuredOutput")
})

test("omits deprecated Models from discovery and refuses direct selection", async () => {
  expect(legacyCatalog.map(({ provider, id }) => [provider, id])).toEqual([["anthropic", "claude-opus-4-1"]])

  await expect(
    Effect.runPromise(
      Model.Service.use((models) => models.get({ provider: Provider.Anthropic, id: "claude-opus-4-1" })).pipe(
        Effect.provide(Model.layer),
      ),
    ),
  ).rejects.toMatchObject({ _tag: "Model.NotFoundError" })
  const listed = await Effect.runPromise(Model.Service.use((models) => models.list).pipe(Effect.provide(Model.layer)))
  expect(listed.some((model) => model.status === "deprecated")).toBe(false)
  expect(listed.some((model) => model.provider === Provider.Name.make("bymorning"))).toBe(false)
})

test("keeps absent and default variant selection equivalent for every model", async () => {
  await Effect.runPromise(
    Model.Service.use((models) =>
      Effect.forEach(registry, (entry) => {
        if (!entry.capabilities.input.includes("text") || !entry.capabilities.output.includes("text"))
          return Effect.all([
            models.get({ provider: entry.provider, id: entry.id }).pipe(Effect.flip, Effect.orDie),
            models.get({ provider: entry.provider, id: entry.id, variant: "default" }).pipe(Effect.flip, Effect.orDie),
          ]).pipe(
            Effect.tap((errors) =>
              Effect.sync(() =>
                expect(errors.map((error) => error._tag)).toEqual(["Model.NotFoundError", "Model.NotFoundError"]),
              ),
            ),
            Effect.asVoid,
          )
        return Effect.all([
          models.get({ provider: entry.provider, id: entry.id }),
          models.get({ provider: entry.provider, id: entry.id, variant: "default" }),
        ]).pipe(
          Effect.tap(([implicit, explicit]) => Effect.sync(() => expect(explicit).toEqual(implicit))),
          Effect.asVoid,
        )
      }),
    ).pipe(Effect.provide(Model.layer)),
  )
})

test("resolves provider format defaults and model binding overrides", async () => {
  const direct = await Effect.runPromise(
    Model.Service.use((models) => models.get({ provider: Provider.OpenAI, id: "gpt-5.6" })).pipe(
      Effect.provide(Model.layer),
    ),
  )
  expect(direct.format).toBe("openai")

  const [binding] = openAIBindings.filter(({ id }) => id === "gpt-5.6")
  const overridden = joinRegistry(generatedCatalogFixture, [{ ...binding!, format: "anthropic" }])
  const selected = await Effect.runPromise(
    Model.Service.use((models) => models.get({ provider: Provider.OpenAI, id: "gpt-5.6" })).pipe(
      Effect.provide(Model.makeLayer(overridden)),
    ),
  )
  expect(selected.format).toBe("anthropic")
})

test("fails unknown models and variants before execution", async () => {
  const missing = { provider: Provider.Name.make("missing-provider"), id: "missing" }
  const missingError = await Effect.runPromise(
    Model.Service.use((models) => models.get(missing)).pipe(Effect.provide(Model.layer), Effect.flip),
  )
  expect(missingError).toEqual(new Model.NotFoundError({ model: missing }))

  const variant = { provider: Provider.OpenAI, id: "gpt-5.6", variant: "high" }
  const variantError = await Effect.runPromise(
    Model.Service.use((models) => models.get(variant)).pipe(Effect.provide(Model.layer), Effect.flip),
  )
  expect(variantError).toEqual(new Model.NotFoundError({ model: variant }))
})

describe("joinRegistry", () => {
  test("rejects duplicate catalog rows, duplicate bindings, and bindings without catalog metadata", () => {
    const binding = openAIBindings.filter(({ id }) => id === "gpt-5.6")
    expect(() => joinRegistry([...generatedCatalogFixture, ...generatedCatalogFixture], binding)).toThrow(
      "Duplicate catalog entry: openai/gpt-5.6",
    )
    expect(() => joinRegistry(generatedCatalogFixture, [...binding, ...binding])).toThrow(
      "Duplicate execution binding: openai/gpt-5.6",
    )
    expect(() => joinRegistry([], binding)).toThrow("Execution binding has no catalog entry: openai/gpt-5.6")
    expect(joinRegistry(generatedCatalogFixture, [])).toEqual([])
  })

  test("accepts generated normalized metadata without changing execution bindings", () => {
    const binding = openAIBindings.filter(({ id }) => id === "gpt-5.6")
    const joined = joinRegistry(generatedCatalogFixture, binding)
    expect(joined).toEqual(registry.filter(({ provider, id }) => provider === Provider.OpenAI && id === "gpt-5.6"))
    expect(joined[0]?.options).toBe(binding[0]?.options)
    expect(bindings.find(({ provider, id }) => provider === Provider.OpenAI && id === "gpt-5.6")).toBe(binding[0])
  })
})
