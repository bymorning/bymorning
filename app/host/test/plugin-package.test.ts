/**
 * Vendor plugins the host ships resolve from its own packages. The image sets
 * `installPackage: false` and has no bun, so a Workspace plugin entry for a
 * package the host does not bundle cannot load.
 */
import { PluginPackage } from "@bymorning/core/plugin/package"
import { it } from "@effect/vitest"
import { Effect } from "effect"
import { describe, expect } from "vitest"

describe("bundled plugin packages", () => {
  it.effect("the Google Workspace MCP plugin resolves and loads without installing a package", () =>
    Effect.gen(function* () {
      const packages = yield* PluginPackage.Service
      const entrypoint = yield* packages.resolve("@bymorning/plugin-google-mcp")
      const module = yield* Effect.promise(() => import(entrypoint))
      expect(module.default).toMatchObject({ id: "google.workspace-mcp" })
    }).pipe(Effect.provide(PluginPackage.configured({ install: false }))),
  )
})
