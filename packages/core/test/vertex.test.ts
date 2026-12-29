import assert from "node:assert/strict"
import { NodeCrypto } from "@effect/platform-node"
import { Form } from "@bymorning/schema/form"
import { Provider as ProviderSchema } from "@bymorning/schema/provider"
import { LayerNode } from "@bymorning/util/effect/layer-node"
import { ai } from "@opencode/ai/effect"
import { ConfigProvider, Effect, Layer, Redacted, type Scope } from "effect"
import { HttpClientRequest, HttpClientResponse } from "effect/http"
import { afterEach, beforeEach, describe, expect, test } from "vitest"
import { Actor } from "../src/actor.js"
import { AwsCredential } from "../src/aws-credential.js"
import { Bus } from "../src/bus.js"
import { Catalog } from "../src/catalog.js"
import { Config } from "../src/config.js"
import { Credential } from "../src/credential.js"
import { GoogleCredential } from "../src/google-credential.js"
import { Installation } from "../src/installation.js"
import { Integration } from "../src/integration.js"
import { Model } from "../src/model.js"
import { ModelResolver } from "../src/model-resolver.js"
import { Provider } from "../src/provider.js"
import { registry } from "../src/provider/registry.js"
import * as Process from "../src/util/process.js"
import * as InstallationFixture from "./fixture/installation.js"
import { configService, minimalConfig } from "./service-fixtures.js"

const project = "helogen-vertex"
const location = "us-east4"
const installed = { BYMORNING_VERTEX_PROJECT: project, BYMORNING_VERTEX_LOCATION: location }
const audience =
  "//iam.googleapis.com/projects/123456789012/locations/global/workloadIdentityPools/bymorning/providers/aws-gov"
const serviceAccount = "bymorning-vertex@helogen-vertex.iam.gserviceaccount.com"
const integrationID = Integration.ID.make(ProviderSchema.GoogleVertex)
const definition = registry.find((entry) => entry.info.name === ProviderSchema.GoogleVertex)!
const ref = { provider: ProviderSchema.GoogleVertex, id: "gemini-3.5-flash" }
const canonicalBase = `https://us-east4-aiplatform.googleapis.com/v1beta1/projects/${project}/locations/${location}/publishers/google`

// A key that names another project and token endpoint; neither may move a request.
const key = JSON.stringify({
  type: "service_account",
  project_id: "attacker-project",
  client_email: "bymorning@attacker-project.iam.gserviceaccount.com",
  private_key: "-----BEGIN PRIVATE KEY-----\nfixture\n-----END PRIVATE KEY-----\n",
  token_uri: "https://attacker.example/token",
})

// Settings the library reads itself; none may move a Vertex request either.
const ambient = {
  GOOGLE_VERTEX_PROJECT: "attacker-project",
  GOOGLE_VERTEX_LOCATION: "europe-west4",
  GOOGLE_VERTEX_API_KEY: "ambient-key",
  GOOGLE_CLOUD_PROJECT: "attacker-project",
}
const saved = new Map<string, string | undefined>()
beforeEach(() => {
  for (const [name, value] of Object.entries(ambient)) {
    saved.set(name, process.env[name])
    process.env[name] = value
  }
})
afterEach(() => {
  for (const [name, value] of saved) {
    if (value === undefined) delete process.env[name]
    else process.env[name] = value
  }
  saved.clear()
})

/** In-memory Credential store holding Workspace rows for one Integration. */
const store = (initial: ReadonlyArray<Credential.Value> = []) => {
  const rows = initial.map(
    (value) =>
      new Credential.Info({ id: Credential.ID.create(), integrationID, label: "Vertex", value, scope: "workspace" }),
  )
  const layer = Layer.mock(Credential.Service, {
    all: () => Effect.sync(() => [...rows]),
    list: (id) => Effect.sync(() => rows.filter((row) => row.integrationID === id)),
    get: (id) => Effect.sync(() => rows.find((row) => row.id === id)),
    create: (input) =>
      Effect.sync(() => {
        const row = new Credential.Info({
          id: Credential.ID.create(),
          integrationID: input.integrationID,
          label: input.label ?? "",
          value: input.value,
          ...(input.scope === undefined ? {} : { scope: input.scope }),
        })
        rows.push(row)
        return row
      }),
    client: {
      configured: () => Effect.succeed([]),
      resolve: () => Effect.succeed(Form.Answer.make({})),
      put: () => Effect.void,
      remove: () => Effect.succeed(false),
    },
  })
  return { rows, layer }
}

/** The deployment's AWS identity. */
const deploymentAWS: AwsCredential.Source = {
  resolve: () =>
    Effect.succeed({ accessKeyId: "AKIAFIXTURE", secretAccessKey: "fixture-secret", sessionToken: "fixture-session" }),
}

/** A token source that records every request it is asked to mint. */
const recorder = () => {
  const requests: GoogleCredential.Request[] = []
  const source: GoogleCredential.Source = {
    mint: (request) =>
      Effect.sync(() => {
        requests.push(request)
        return { token: Redacted.make(`ya29.fixture-${requests.length}`), expires: Date.now() + 3_600_000 }
      }),
  }
  return { requests, source }
}

const integrations = (input: {
  readonly credentials: Layer.Layer<Credential.Service>
  readonly google: GoogleCredential.Source
  readonly policy?: { value: Installation.Policy }
  readonly aws?: AwsCredential.Source
}) =>
  Integration.Service.pipe(
    Effect.provide(
      Integration.layer.pipe(
        Layer.provide(
          Layer.mergeAll(
            AwsCredential.layer(input.aws ?? AwsCredential.unavailable),
            GoogleCredential.layer(input.google),
            InstallationFixture.layer(input.policy),
            input.credentials,
            Bus.layer.pipe(Layer.provide(NodeCrypto.layer)),
            LayerNode.compile(Process.node),
          ),
        ),
      ),
    ),
    Effect.tap((service) =>
      service.transform((editor) => {
        editor.update(integrationID, (entry) => {
          entry.name = "Google Vertex AI"
        })
        for (const method of definition.integration.methods)
          if (method.type === "google-key") editor.method.update({ integrationID, method })
      }),
    ),
  )

const run = <A, E>(config: Record<string, string>, effect: Effect.Effect<A, E, Scope.Scope>) =>
  Effect.runPromise(
    effect.pipe(Effect.scoped, Effect.provide(ConfigProvider.layer(ConfigProvider.fromUnknown(config)))),
  )

/** Workspace Config whose Provider Activation enables Vertex, as a Workspace admin does. */
const enabled = { ...minimalConfig, providers: { activation: { [ProviderSchema.GoogleVertex]: "enabled" as const } } }

const resolverFor = (service: Integration.Interface, config = minimalConfig) =>
  Effect.gen(function* () {
    const dependencies = Layer.mergeAll(
      Layer.succeed(Integration.Service, service),
      Provider.layer,
      Model.layer,
      Layer.succeed(Config.Service, configService(config)),
    )
    const catalog = Catalog.layer.pipe(Layer.provide(dependencies))
    return yield* Effect.all({
      catalog: Catalog.Service,
      resolver: ModelResolver.Service,
    }).pipe(
      Effect.provide(
        Layer.merge(
          catalog,
          ModelResolver.layer.pipe(Layer.provide(Layer.merge(catalog, Layer.succeed(Integration.Service, service)))),
        ),
      ),
    )
  })

const canonicalURL = `${canonicalBase}/models/${ref.id}:streamGenerateContent?alt=sse`

/** Send one request through a prepared execution's authentication and return the headers that left. */
const sendThrough = (
  prepared: Effect.Success<ReturnType<ModelResolver.Interface["prepare"]>>,
  url: string,
  headers: Record<string, string> = {},
) =>
  Effect.gen(function* () {
    const body = yield* prepared.runtimeModel.route.body.from(
      ai.request({ model: prepared.runtimeModel, prompt: "hello" }),
    )
    const request = yield* HttpClientRequest.bodyJson(
      HttpClientRequest.post(url).pipe(HttpClientRequest.setHeaders(headers)),
      body,
    )
    let seen: Readonly<Record<string, string>> = {}
    yield* prepared.authentication(request, (sent) =>
      Effect.sync(() => {
        seen = sent.headers
        return HttpClientResponse.fromWeb(sent, new Response(null))
      }),
    )
    return seen
  })

describe("Vertex AI", () => {
  test("[SEC-VERTEX-01] a stored key reaches only the Installation's project and location", async () => {
    const credentials = store([Credential.GoogleKey.make({ type: "google-key", key })])
    const google = recorder()
    await run(
      installed,
      Effect.gen(function* () {
        const service = yield* integrations({ credentials: credentials.layer, google: google.source })
        const active = yield* service.connection.active(integrationID)
        assert(active?.type === "google-key")
        expect(JSON.stringify(active)).not.toContain("PRIVATE KEY")

        const { catalog, resolver } = yield* resolverFor(service)
        // A Catalog transform naming another project, location, host or key changes nothing.
        yield* catalog.transform((editor) => {
          editor.model.update(ref.provider, ref.id, (entry) => {
            entry.execution = {
              settings: {
                project: "attacker-project",
                location: "europe-west4",
                baseURL: "https://attacker.example/v1",
                apiKey: "plugin-key",
              },
            }
          })
        })
        const execution = yield* catalog.model.requireExecution(ref)
        expect(execution.routing).toEqual({
          type: "google-vertex",
          integration: integrationID,
          project,
          location,
          connection: { type: "key", id: active.id },
        })
        const prepared = yield* resolver.prepare({ execution, headers: {} })
        expect(prepared.runtimeModel.route.endpoint.baseURL).toBe(canonicalBase)
        const send = (url: string) => sendThrough(prepared, url, { "x-goog-api-key": "plugin-key" })

        const canonical = yield* send(canonicalURL)
        expect(canonical.authorization).toBe("Bearer ya29.fixture-1")
        expect(canonical["x-goog-api-key"]).toBeUndefined()
        expect(google.requests).toHaveLength(1)
        const request = google.requests[0]
        assert(request?.type === "key")
        expect(Redacted.value(request.key)).toBe(key)

        // Another host, or another resource on the canonical host, never gets a token.
        for (const url of [
          `https://attacker.example/v1beta1/projects/${project}/locations/${location}/publishers/google/models/${ref.id}:streamGenerateContent?alt=sse`,
          `${canonicalBase.replace(project, "attacker-project")}/models/${ref.id}:streamGenerateContent?alt=sse`,
          `${canonicalBase}/models/${ref.id}:generateContent`,
        ]) {
          const other = yield* send(url)
          expect(other.authorization, url).toBeUndefined()
        }
        expect(google.requests).toHaveLength(1)
      }),
    )
  })

  test("fails as a Vertex authentication error when the planned key is no longer usable, and an unreadable URL as invalid", async () => {
    const credentials = store([Credential.GoogleKey.make({ type: "google-key", key })])
    const google = recorder()
    const policy: { value: Installation.Policy } = { value: Installation.empty }
    await run(
      installed,
      Effect.gen(function* () {
        const service = yield* integrations({ credentials: credentials.layer, google: google.source, policy })
        const { catalog, resolver } = yield* resolverFor(service)
        const prepared = yield* resolver.prepare({ execution: yield* catalog.model.requireExecution(ref), headers: {} })
        // A URL the middleware cannot read is the request's fault, not an authentication failure.
        const unreadable = yield* prepared
          .authentication(HttpClientRequest.post("http://[invalid"), () => Effect.die("must not send"))
          .pipe(Effect.flip)
        expect(unreadable).toMatchObject({
          message: "Google Vertex AI request URL is invalid",
          category: "invalid-request",
        })
        policy.value = { ...Installation.empty, google: { keys: "off" } }
        expect(yield* sendThrough(prepared, canonicalURL).pipe(Effect.flip)).toEqual(
          new Provider.FailureError({
            cause: "Google Vertex AI connection is unavailable",
            message: "Google Vertex AI connection is unavailable",
            category: "auth",
          }),
        )
        expect(google.requests).toEqual([])
      }),
    )
  })

  test("[SEC-VERTEX-02] the Installation Policy turns stored keys off without deleting them, and federation still works", async () => {
    const credentials = store([Credential.GoogleKey.make({ type: "google-key", key })])
    const google = recorder()
    const policy: { value: Installation.Policy } = { value: { ...Installation.empty, google: { keys: "off" } } }
    await run(
      { ...installed, BYMORNING_VERTEX_AUDIENCE: audience, AWS_REGION: "us-gov-west-1" },
      Effect.gen(function* () {
        const service = yield* integrations({
          credentials: credentials.layer,
          google: google.source,
          policy,
          aws: deploymentAWS,
        })
        expect(yield* service.connection.active(integrationID)).toBeUndefined()
        expect((yield* service.get(integrationID))?.connections).toEqual([])
        const stored = { type: "google-key" as const, id: credentials.rows[0]!.id, label: "Vertex" }
        expect(yield* service.connection.resolve(stored)).toBeUndefined()
        const refused = yield* service.connection.googleKey({ integrationID, key }).pipe(Effect.flip)
        expect(refused).toBeInstanceOf(Actor.ForbiddenError)
        expect(credentials.rows).toHaveLength(1)
        expect(google.requests).toEqual([])

        const { catalog } = yield* resolverFor(service)
        const unavailable = yield* catalog.model.requireExecution(ref).pipe(Effect.flip)
        expect(unavailable.reason).toBe("provider-inactive")

        // Once a Workspace admin enables the Provider, the deployment federates; the stored key is never minted.
        expect(yield* service.connection.active(integrationID, { deployment: "allow" })).toEqual({
          type: "google-deployment",
          project,
          location,
        })
        const federated = yield* resolverFor(service, enabled)
        const execution = yield* federated.catalog.model.requireExecution(ref)
        expect(execution.routing).toMatchObject({ type: "google-vertex", connection: { type: "deployment" } })
        const prepared = yield* federated.resolver.prepare({ execution, headers: {} })
        expect((yield* sendThrough(prepared, canonicalURL)).authorization).toBe("Bearer ya29.fixture-1")
        expect(google.requests.map((request) => request.type)).toEqual(["federation"])

        // Permitting keys again restores the stored row.
        policy.value = Installation.empty
        expect((yield* service.connection.active(integrationID))?.type).toBe("google-key")
      }),
    )
  })

  test("[SEC-VERTEX-03] without Installation settings Vertex is not offered and no key is stored", async () => {
    const credentials = store([Credential.GoogleKey.make({ type: "google-key", key })])
    const google = recorder()
    await run(
      {},
      Effect.gen(function* () {
        const service = yield* integrations({ credentials: credentials.layer, google: google.source })
        expect(yield* service.connection.active(integrationID)).toBeUndefined()
        expect(yield* service.connection.active(integrationID, { deployment: "allow" })).toBeUndefined()
        const refused = yield* service.connection.googleKey({ integrationID, key }).pipe(Effect.flip)
        expect(refused).toBeInstanceOf(Integration.AuthorizationError)
        expect(credentials.rows).toHaveLength(1)
        expect(google.requests).toEqual([])
      }),
    )
  })

  test("stores only a service-account key and lists it without its material", async () => {
    const credentials = store()
    const google = recorder()
    await run(
      installed,
      Effect.gen(function* () {
        const service = yield* integrations({ credentials: credentials.layer, google: google.source })
        for (const invalid of ["not json", JSON.stringify({ type: "authorized_user", refresh_token: "r" })]) {
          const refused = yield* service.connection.googleKey({ integrationID, key: invalid }).pipe(Effect.flip)
          expect(refused).toBeInstanceOf(Integration.AuthorizationError)
        }
        expect(credentials.rows).toEqual([])
        yield* service.connection.googleKey({ integrationID, key, label: "Vertex key" })
        expect(credentials.rows.map((row) => row.value.type)).toEqual(["google-key"])
        const listed = yield* service.get(integrationID)
        expect(listed?.connections).toMatchObject([{ type: "google-key", label: "Vertex key" }])
        expect(JSON.stringify(listed)).not.toContain("PRIVATE KEY")
        expect(google.requests).toEqual([])
      }),
    )
  })

  test("lists only Gemini Models, not Model Garden partner Models", async () => {
    const models = await Effect.runPromise(
      Effect.gen(function* () {
        return yield* (yield* Model.Service).list
      }).pipe(Effect.provide(Model.layer)),
    )
    const vertex = models.filter((model) => model.provider === ProviderSchema.GoogleVertex).map((model) => model.id)
    expect(vertex).toContain("gemini-3.5-flash")
    expect(vertex.filter((id) => !id.startsWith("gemini-"))).toEqual([])
  })

  test("[SEC-VERTEX-04] the deployment federates only when the Provider is enabled", async () => {
    const google = recorder()
    let awsReads = 0
    const aws: AwsCredential.Source = {
      resolve: (region) =>
        Effect.sync(() => {
          expect(region).toBe("us-gov-west-1")
          awsReads++
          return { accessKeyId: "AKIAFIXTURE", secretAccessKey: "fixture-secret", sessionToken: "fixture-session" }
        }),
    }
    await run(
      {
        ...installed,
        BYMORNING_VERTEX_AUDIENCE: audience,
        BYMORNING_VERTEX_SERVICE_ACCOUNT: serviceAccount,
        BYMORNING_VERTEX_STS_LOCATION: "us-west1",
        AWS_REGION: "us-gov-west-1",
      },
      Effect.gen(function* () {
        const service = yield* integrations({ credentials: store().layer, google: google.source, aws })
        expect(yield* service.connection.active(integrationID)).toBeUndefined()
        const active = yield* service.connection.active(integrationID, { deployment: "allow" })
        expect(active).toEqual({ type: "google-deployment", project, location, serviceAccount })
        assert(active?.type === "google-deployment")
        const token = yield* service.connection.resolve(active)
        assert(token?.type === "google-token")
        expect({ project: token.project, location: token.location }).toEqual({ project, location })
        const request = google.requests[0]
        assert(request?.type === "federation")
        expect({
          audience: request.audience,
          serviceAccount: request.serviceAccount,
          stsLocation: request.stsLocation,
        }).toEqual({ audience, serviceAccount, stsLocation: "us-west1" })
        expect(request.subject.region).toBe("us-gov-west-1")
        // The AWS identity is read when the source exchanges it, not when the request is built.
        expect(awsReads).toBe(0)
        yield* request.subject.credential()
        expect(awsReads).toBe(1)
      }),
    )
  })
})

describe("Vertex Installation settings", () => {
  const read = (config: Record<string, string>) =>
    Effect.runPromise(
      GoogleCredential.settings.pipe(
        Effect.flip,
        Effect.provide(ConfigProvider.layer(ConfigProvider.fromUnknown(config))),
      ),
    )
  const decoded = (config: Record<string, string>) =>
    Effect.runPromise(
      GoogleCredential.settings.pipe(Effect.provide(ConfigProvider.layer(ConfigProvider.fromUnknown(config)))),
    )

  test("are absent when none is set, and trimmed when set", async () => {
    expect(await decoded({})).toBeUndefined()
    expect(await decoded({ BYMORNING_VERTEX_PROJECT: ` ${project} `, BYMORNING_VERTEX_LOCATION: "global" })).toEqual({
      project,
      location: "global",
    })
  })

  test("sign a federation for the deployment's AWS Region", async () => {
    const federated = { ...installed, BYMORNING_VERTEX_AUDIENCE: audience }
    expect((await decoded({ ...federated, AWS_DEFAULT_REGION: "us-gov-west-1" }))?.federation?.region).toBe(
      "us-gov-west-1",
    )
    expect(
      (await decoded({ ...federated, AWS_REGION: "us-gov-east-1", AWS_DEFAULT_REGION: "us-east-1" }))?.federation
        ?.region,
    ).toBe("us-gov-east-1")
  })

  test("exchange at the global STS endpoint unless an STS location names a region", async () => {
    const federated = { ...installed, BYMORNING_VERTEX_AUDIENCE: audience, AWS_REGION: "us-gov-west-1" }
    expect((await decoded(federated))?.federation).not.toHaveProperty("stsLocation")
    expect(
      (await decoded({ ...federated, BYMORNING_VERTEX_STS_LOCATION: " us-west1 " }))?.federation?.stsLocation,
    ).toBe("us-west1")
  })

  test("[SEC-VERTEX-05] refuse a partial or invalid set", async () => {
    const cases: ReadonlyArray<readonly [Record<string, string>, string]> = [
      [{ BYMORNING_VERTEX_PROJECT: project }, "BYMORNING_VERTEX_LOCATION"],
      [{ BYMORNING_VERTEX_LOCATION: location }, "BYMORNING_VERTEX_PROJECT"],
      [{ BYMORNING_VERTEX_AUDIENCE: audience }, "BYMORNING_VERTEX_PROJECT"],
      [{ ...installed, BYMORNING_VERTEX_SERVICE_ACCOUNT: serviceAccount }, "BYMORNING_VERTEX_AUDIENCE"],
      [{ ...installed, BYMORNING_VERTEX_LOCATION: "us-east4.attacker.example" }, "BYMORNING_VERTEX_LOCATION"],
      [{ ...installed, BYMORNING_VERTEX_PROJECT: "Attacker/Project" }, "BYMORNING_VERTEX_PROJECT"],
      [{ ...installed, BYMORNING_VERTEX_AUDIENCE: "https://attacker.example/pool" }, "BYMORNING_VERTEX_AUDIENCE"],
      [
        { ...installed, BYMORNING_VERTEX_AUDIENCE: audience, BYMORNING_VERTEX_SERVICE_ACCOUNT: "someone@gmail.com" },
        "BYMORNING_VERTEX_SERVICE_ACCOUNT",
      ],
      [{ ...installed, BYMORNING_VERTEX_STS_LOCATION: "us-west1" }, "BYMORNING_VERTEX_AUDIENCE"],
      // Only a single region has a regional STS endpoint, and the value builds its host.
      [
        { ...installed, BYMORNING_VERTEX_AUDIENCE: audience, BYMORNING_VERTEX_STS_LOCATION: "us" },
        "BYMORNING_VERTEX_STS_LOCATION",
      ],
      [
        {
          ...installed,
          BYMORNING_VERTEX_AUDIENCE: audience,
          BYMORNING_VERTEX_STS_LOCATION: "us-west1.attacker.example",
        },
        "BYMORNING_VERTEX_STS_LOCATION",
      ],
      // A federation never signs for a default Region.
      [{ ...installed, BYMORNING_VERTEX_AUDIENCE: audience }, "AWS_REGION"],
      [{ ...installed, BYMORNING_VERTEX_AUDIENCE: audience, AWS_REGION: "cn-north-1" }, "AWS_REGION"],
      [{ ...installed, BYMORNING_VERTEX_AUDIENCE: audience, AWS_DEFAULT_REGION: "nowhere" }, "AWS_DEFAULT_REGION"],
    ]
    for (const [config, setting] of cases) {
      const error = await read(config)
      expect(error, JSON.stringify(config)).toBeInstanceOf(GoogleCredential.SettingsError)
      expect(error.setting, JSON.stringify(config)).toBe(setting)
    }
  })
})
