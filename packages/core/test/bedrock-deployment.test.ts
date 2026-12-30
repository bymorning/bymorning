import assert from "node:assert/strict"
import { ai } from "@opencode/ai/effect"
import { NodeCrypto } from "@effect/platform-node"
import { ConfigProvider, Effect, Layer } from "effect"
import { HttpClientRequest, HttpClientResponse } from "effect/http"
import { expect, test } from "vitest"
import { AwsCredential } from "../src/aws-credential.js"
import { GoogleCredential } from "../src/google-credential.js"
import { Integration } from "../src/integration.js"
import { Credential } from "../src/credential.js"
import { Bus } from "../src/bus.js"
import { Model } from "../src/model.js"
import { ModelResolver } from "../src/model-resolver.js"
import { Catalog } from "../src/catalog.js"
import { Provider } from "../src/provider.js"
import { registry } from "../src/provider/registry.js"
import * as Process from "../src/util/process.js"
import { LayerNode } from "@bymorning/util/effect/layer-node"
import { Form } from "@bymorning/schema/form"
import { packages } from "../src/catalog/transport.js"

const region = ConfigProvider.layer(ConfigProvider.fromUnknown({ AWS_REGION: "eu-west-1" }))
const provider = registry.find((entry) => entry.info.name === "amazon-bedrock")!
const integrationID = Integration.ID.make("amazon-bedrock")

const integrations = (source: AwsCredential.Source) =>
  Integration.Service.pipe(
    Effect.provide(
      Integration.layer.pipe(
        Layer.provide(
          Layer.mergeAll(
            AwsCredential.layer(source),
            GoogleCredential.layer(GoogleCredential.unavailable),
            Layer.mock(Credential.Service, {
              all: () => Effect.succeed([]),
              list: () => Effect.succeed([]),
              client: {
                configured: () => Effect.succeed([]),
                resolve: () => Effect.succeed(Form.Answer.make({})),
                put: () => Effect.void,
                remove: () => Effect.succeed(false),
              },
            }),
            Bus.layer.pipe(Layer.provide(NodeCrypto.layer)),
            LayerNode.compile(Process.node),
          ),
        ),
      ),
    ),
    Effect.tap((service) =>
      service.transform((editor) => {
        editor.update(integrationID, (entry) => {
          entry.name = "Amazon Bedrock"
        })
        for (const method of provider.integration.methods)
          if (method.type === "aws-sigv4") editor.method.update({ integrationID, method })
      }),
    ),
  )

test("Integration selects deployment credentials and resolves them afresh for each native signature", async ({
  signal,
}) => {
  let generation = 1
  let resolved = 0
  const source: AwsCredential.Source = {
    resolve: (requested) =>
      Effect.sync(() => {
        assert.equal(requested, "eu-west-1")
        resolved++
        return {
          accessKeyId: `metadata-${generation}`,
          secretAccessKey: "metadata-secret",
          sessionToken: `token-${generation}`,
        }
      }),
  }
  await Effect.runPromise(
    Effect.gen(function* () {
      const service = yield* integrations(source)
      assert.equal(yield* service.connection.active(integrationID), undefined)
      const active = yield* service.connection.active(integrationID, { deployment: "allow" })
      assert.deepEqual(active, { type: "regional-deployment", authKind: "sigv4", region: "eu-west-1" })
      assert(active?.type === "regional-deployment")
      const models = yield* Model.Service.pipe(Effect.provide(Model.layer))
      const resolver = yield* ModelResolver.Service.pipe(
        Effect.provide(
          ModelResolver.layer.pipe(
            Layer.provide(
              Layer.mergeAll(
                Layer.succeed(Integration.Service, service),
                Provider.layer,
                Layer.mock(Catalog.Service, {
                  provider: { get: unused, all: unused, available: unused, directory: unused, update: unused },
                  model: {
                    get: unused,
                    all: unused,
                    available: unused,
                    visible: unused,
                    requireAvailable: unused,
                    requireExecution: unused,
                    toggle: unused,
                    setDefault: unused,
                    create: unused,
                    update: unused,
                    delete: unused,
                    default: unused,
                  },
                }),
              ),
            ),
          ),
        ),
      )
      for (const id of ["amazon.nova-pro-v1:0", "openai.gpt-5.4"]) {
        const selection = yield* models.get({ id, provider: provider.info.name })
        const implementation = packages[selection.package]
        assert(implementation)
        const prepared = yield* resolver.prepare({
          execution: {
            implementation,
            authentication: { type: "key", integration: provider.info.name, header: "authorization", prefix: "Bearer " },
            selection,
            package: selection.package,
            settings: selection.settings,
            routing: {
              type: "aws-bedrock",
              integration: integrationID,
              region: active.region,
              connection: { type: "deployment", authKind: "sigv4" },
            },
          },
          headers: {},
        })
        const canonical = ai.request({ model: prepared.runtimeModel, prompt: "hello" })
        const body = yield* prepared.runtimeModel.route.body.from(canonical)
        const url = id.startsWith("amazon.")
          ? `https://bedrock-runtime.eu-west-1.amazonaws.com/model/${encodeURIComponent(id)}/converse-stream`
          : "https://bedrock-mantle.eu-west-1.api.aws/v1/responses"
        const physical = yield* HttpClientRequest.bodyJson(HttpClientRequest.post(url), body)
        for (const version of [1, 2]) {
          generation = version
          yield* prepared.authentication(physical, (signed) =>
            Effect.sync(() => {
              assert(signed.headers.authorization?.includes(`Credential=metadata-${version}/`))
              assert(
                signed.headers.authorization?.includes(
                  `/eu-west-1/${id.startsWith("amazon.") ? "bedrock" : "bedrock-mantle"}/aws4_request`,
                ),
              )
              assert.equal(signed.headers["x-amz-security-token"], `token-${version}`)
              assert(!JSON.stringify(active).includes("metadata-secret"))
              return HttpClientResponse.fromWeb(signed, new Response(null))
            }),
          )
        }
      }
    }).pipe(Effect.scoped, Effect.provide(region)),
    { signal },
  )
  // Two models, two generations each: one source read per signature, none cached.
  expect(resolved).toBe(4)
})

test("Integration reports an unavailable deployment source as the existing authorization error", async ({
  signal,
}) => {
  const error = await Effect.runPromise(
    Effect.gen(function* () {
      const service = yield* integrations(AwsCredential.unavailable)
      const active = yield* service.connection.active(integrationID, { deployment: "allow" })
      assert(active?.type === "regional-deployment")
      return yield* Effect.flip(service.connection.resolve(active))
    }).pipe(Effect.scoped, Effect.provide(region)),
    { signal },
  )
  expect(error).toBeInstanceOf(Integration.AuthorizationError)
  expect(error).toMatchObject({ cause: "AWS deployment credentials unavailable" })
})

function unused(): Effect.Effect<never> {
  return Effect.die("Unused Catalog operation")
}
