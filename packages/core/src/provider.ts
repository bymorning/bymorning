export * as Provider from "./provider.js"
export * as BedrockMetadata from "./provider/bedrock-metadata.js"

import { Provider } from "@bymorning/schema/provider"
import type { Agent } from "@bymorning/schema/agent"
import type { ID as MessageID } from "@bymorning/schema/message"
import type { Model as ModelSchema } from "@bymorning/schema/model"
import type { Session } from "@bymorning/schema/session"
import type { ModelRequestPurpose } from "@bymorning/plugin/session-hooks"
import { isContextOverflow } from "@opencode/ai"
import type { Message } from "@opencode/ai"
import type { LLMRequestInput } from "@opencode/ai"
import { AI, ai } from "@opencode/ai/effect"
import { RequestExecutor } from "@opencode/ai/route"
import type { HttpHandler, HttpMiddleware } from "@opencode/ai"
import { LanguageModel } from "@opencode/ai"
import { StreamEvent } from "@opencode/ai"
import { AIError } from "@opencode/ai"
import { Context, Effect, Layer, Option, Schema, Stream } from "effect"
import type { HttpClientRequest } from "effect/http"
import type { Model } from "./model.js"
import { Integration } from "./integration.js"
import { displayName, nativeRegistry, registry } from "./provider/registry.js"
import { sourceProviders } from "./provider/source.js"
import { Diagnostics } from "./provider/diagnostics.js"
import { makeGlobalNode } from "@bymorning/util/effect/app-node"

/** A Provider does not exist in the code registry. */
export class NotFoundError extends Schema.TaggedError<NotFoundError>()("Provider.NotFoundError", {
  provider: Provider.Name,
}) {}

/** A physical Provider request or stream failed. */
export class FailureError extends Schema.TaggedError<FailureError>()("Provider.FailureError", {
  cause: Schema.Defect(),
  message: Schema.optionalKey(Schema.String),
  category: Schema.optionalKey(
    Schema.Literals([
      "auth",
      "rate-limit",
      "quota",
      "content-filter",
      "transport",
      "internal",
      "invalid-request",
      "context-overflow",
      "unknown",
    ]),
  ),
  status: Schema.optionalKey(Schema.Number),
  provider: Schema.optionalKey(Schema.String),
  model: Schema.optionalKey(Schema.String),
  requestID: Schema.optionalKey(Schema.String),
  responseBody: Schema.optionalKey(Schema.String),
  bodyTruncated: Schema.optionalKey(Schema.Boolean),
}) {}

/** A Provider rejected the request because its context window was exceeded. */
export class ContextOverflowError extends Schema.TaggedError<ContextOverflowError>()("Provider.ContextOverflowError", {
  cause: Schema.Defect(),
}) {}

export interface RequestContext {
  readonly purpose: ModelRequestPurpose
  readonly sessionID: Session.ID
  readonly messageID?: MessageID
  readonly agent: Agent.ID
  readonly requestedModel: ModelSchema.Ref
  readonly model: ModelSchema.Ref
}

export interface StreamInput {
  readonly context: RequestContext
  readonly selection: Model.Selection
  readonly runtimeModel: LanguageModel
  readonly authentication: HttpMiddleware
  readonly messages: ReadonlyArray<Message>
  readonly system?: LLMRequestInput["system"]
  readonly tools?: LLMRequestInput["tools"]
  readonly toolChoice?: LLMRequestInput["toolChoice"]
  readonly providerOptions?: LLMRequestInput["providerOptions"]
  readonly http: HttpMiddleware
}

/** Code-backed Provider discovery and physical inference. */
export interface Interface {
  readonly get: (provider: Provider.Name) => Effect.Effect<Provider.Info, NotFoundError>
  readonly list: Effect.Effect<ReadonlyArray<Provider.Info>>
  readonly stream: (input: StreamInput) => Stream.Stream<StreamEvent, FailureError | ContextOverflowError>
}

/** Code-backed Provider discovery and physical inference. */
export class Service extends Context.Service<Service, Interface>()("@bymorning/core/Provider") {}

/** Register bundled Provider authentication methods with the current Integration authority. */
export const integrationLayer = Layer.effectDiscard(
  Integration.Service.use((service) => service.transform((editor) => {
    for (const definition of [...registry, ...nativeRegistry]) {
      const integrationID = Integration.ID.make(definition.info.name)
      editor.update(
        integrationID,
        (integration) => (integration.name = definition.info.displayName ?? definition.info.name),
      )
      for (const method of definition.integration.methods) {
        if (method.type === "key")
          editor.method.update({ integrationID, method: Integration.KeyMethod.make(method) })
        else if (method.type === "env")
          editor.method.update({
            integrationID,
            method: Integration.EnvMethod.make({ type: "env", names: [...method.names] }),
          })
        else if (method.type === "aws-sigv4") editor.method.update({ integrationID, method })
        else if (method.type === "command") editor.method.update({ integrationID, method })
        else if (method.type === "env-group") editor.method.update({ integrationID, method })
        else if (method.type === "google-key") editor.method.update({ integrationID, method })
        else throw new Error("Bundled Provider integrations cannot register OAuth methods")
      }
    }
  })),
)

/** The one AI operation Provider uses; tests supply it without the media clients. */
type Client = Pick<AI.Interface, "stream">

const make = (client: Client) =>
  Effect.gen(function* () {
    const bundled = [...registry, ...nativeRegistry].map((definition): Provider.Info => ({
      ...definition.info,
      execution: Schema.decodeUnknownSync(Provider.Execution)({
        package: definition.package,
        settings: Object.fromEntries(Object.entries(definition.settings).filter(([key]) => key !== "baseURL")),
        authentication: {
          type: "key",
          integration: definition.info.name,
          header: definition.authentication === "bearer" ? "authorization" : definition.authentication === "google-api-key" ? "x-goog-api-key" : "x-api-key",
          ...(definition.authentication === "bearer" ? { prefix: "Bearer " } : {}),
        },
      }),
    }))
    const infos = [...bundled, ...sourceProviders.filter((provider) => !bundled.some((entry) => entry.name === provider.name))]
    const get = Effect.fn("Provider.get")(function* (provider: Provider.Name) {
      const info = infos.find((candidate) => candidate.name === provider)
      if (!info) return yield* new NotFoundError({ provider })
      return info
    })
    const list = Effect.succeed(infos).pipe(Effect.withSpan("Provider.list"))
    const stream = (input: StreamInput) => Stream.suspend(() => {
      const diagnostics = Diagnostics.make()
      const runtimeModel = openAIChatCompatibility(input.runtimeModel)
      return Stream.unwrap(
        Effect.try({
          try: () => {
            const http = (request: HttpClientRequest.HttpClientRequest, handler: HttpHandler) =>
              input.http(request, (hooked) => input.authentication(hooked, (authenticated) => {
                diagnostics.capture(authenticated)
                return handler(authenticated)
              }).pipe(Effect.mapError((error) => error instanceof FailureError ? authenticationFailure(error, input) : error)))
            return client.stream(
              ai.request({
                model: runtimeModel,
                messages: input.messages,
                ...(input.system === undefined ? {} : { system: input.system }),
                ...(input.tools === undefined ? {} : { tools: input.tools }),
                ...(input.toolChoice === undefined ? {} : { toolChoice: input.toolChoice }),
                ...(input.providerOptions === undefined ? {} : { providerOptions: input.providerOptions }),
              }),
              { http },
            )
          },
          catch: () =>
            new FailureError({
              cause: "Provider request could not be constructed",
              message: "Provider request could not be constructed",
              category: "invalid-request",
              provider: input.selection.info.provider,
              model: input.selection.info.apiID,
            }),
        }),
      ).pipe(
        Stream.map((event): StreamEvent => normalizeFinish(event, runtimeModel)),
        Stream.map(stepFraming()),
        Stream.flattenIterable,
        Stream.mapError((cause) => {
          if (cause instanceof FailureError || cause instanceof ContextOverflowError) return cause
          // The AI layer reports a failure raised by request middleware as a Transport error caused by it. Take that
          // failure before redaction, which drops the cause.
          const failure = cause instanceof AIError
            ? cause.reason.cause instanceof FailureError ? cause.reason.cause : diagnostics.error(cause)
            : cause
          return isContextOverflow(failure) ? new ContextOverflowError({ cause: failure }) : providerFailure(
            failure, input, cause instanceof AIError && diagnostics.truncated(cause),
          )
        }),
        Stream.tapError((cause) =>
          Effect.logError("Provider execution failed").pipe(
            Effect.annotateLogs(
              cause instanceof FailureError
                ? {
                    provider: cause.provider,
                    model: cause.model,
                    error: cause.category,
                    ...(cause.message === undefined ? {} : { message: cause.message }),
                    ...(cause.status === undefined ? {} : { status: cause.status }),
                    ...(cause.requestID === undefined ? {} : { requestID: cause.requestID }),
                  }
                : { provider: input.selection.info.provider, model: input.selection.info.apiID, error: "Unknown" },
            ),
          ),
        ),
      )
    })
    return Service.of({ get, list, stream })
  })

const serviceLayer = Layer.effect(Service, Effect.flatMap(AI.Service, make))

const routedLayer = Layer.provide<AI.Service, never, Service, RequestExecutor.Service, never, AI.Service>(
  serviceLayer,
  AI.layer,
)
const productionLayer = Layer.provide<RequestExecutor.Service, never, Service, never, never, RequestExecutor.Service>(
  routedLayer,
  RequestExecutor.fetchLayer,
)

/** Build Provider inference with an explicit client for request-parity tests. */
export const layerWith = (client: Client): Layer.Layer<Service, never, never> => Layer.effect(Service, make(client))

/** Build Provider inference with an explicit physical request executor. */
export const layerWithExecutor = (executor: RequestExecutor.Interface): Layer.Layer<Service, never, never> =>
  Layer.provide<RequestExecutor.Service, never, Service, never, never, RequestExecutor.Service>(
    routedLayer,
    Layer.succeed(RequestExecutor.Service, RequestExecutor.Service.of(executor)),
  )

/** Production Provider Layer. */
export const layer = ((value: Layer.Layer<Service, never, never>) => value)(productionLayer)

export const defaultLayer = layer

export const node = makeGlobalNode({ service: Service, layer, deps: [] })

const categories = {
  Authentication: "auth",
  RateLimit: "rate-limit",
  QuotaExceeded: "quota",
  ContentPolicy: "content-filter",
  Transport: "transport",
  ProviderInternal: "internal",
  InvalidRequest: "invalid-request",
  InvalidProviderOutput: "unknown",
  UnknownProvider: "unknown",
  UnsupportedOperation: "invalid-request",
  Timeout: "transport",
} as const satisfies Record<AIError["reason"]["_tag"], typeof FailureError.fields.category.Type>

const ProviderErrorBody = Schema.fromJsonString(
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    error: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Struct({ message: Schema.optionalKey(Schema.String) })]),
    ),
  }),
)

/**
 * Request authentication failed before the Provider was reached. It is an `auth` failure unless the middleware
 * classified it. When the middleware gave no message, its "Provider ..." cause becomes the message, naming the
 * Provider.
 */
function authenticationFailure(failure: FailureError, input: StreamInput) {
  const name = displayName(input.selection.info.provider)
  return new FailureError({
    cause: failure.cause,
    // An unset message reads as the empty Error message.
    message: failure.message || (typeof failure.cause === "string"
      ? failure.cause.replace(/^Provider\b/, name)
      : `${name} credentials are unavailable`),
    category: failure.category ?? "auth",
  })
}

function providerFailure(cause: unknown, input: StreamInput, bodyTruncated = false) {
  // Request middleware failed before the Provider was reached: keep its own message and category.
  if (cause instanceof FailureError)
    return new FailureError({
      cause: cause.cause,
      ...(cause.message ? { message: cause.message } : {}),
      ...(cause.category === undefined ? {} : { category: cause.category }),
      provider: input.selection.info.provider,
      model: input.selection.info.apiID,
    })
  if (!(cause instanceof AIError))
    return new FailureError({
      cause,
      message: cause instanceof Error ? cause.message : String(cause),
      category: "unknown",
      provider: input.selection.info.provider,
      model: input.selection.info.apiID,
    })

  const http = cause.reason.http
  const body = cause.reason.body
  const decoded =
    body === undefined ? undefined : Option.getOrUndefined(Schema.decodeUnknownOption(ProviderErrorBody)(body))
  const extracted = typeof decoded?.error === "string" ? decoded.error : (decoded?.error?.message ?? decoded?.message)
  // Keep a local cap on persisted provider diagnostics.
  const responseBody = body === undefined ? undefined : body.slice(0, 16_384)
  const requestID = http === undefined ? undefined :
    http.headers["x-request-id"] ?? http.headers["request-id"] ?? http.headers["x-amzn-requestid"] ??
    http.headers["x-amz-request-id"] ?? http.headers["x-goog-request-id"] ?? http.headers["cf-ray"]
  return new FailureError({
    cause,
    message: extracted ?? cause.reason.message,
    category: categories[cause.reason._tag],
    provider: input.selection.info.provider,
    model: input.selection.info.apiID,
    ...(http === undefined ? {} : { status: http.status }),
    ...(requestID === undefined ? {} : { requestID }),
    ...(responseBody === undefined ? {} : { responseBody }),
    ...(bodyTruncated || (body !== undefined && body.length > 16_384) ? { bodyTruncated: true } : {}),
  })
}

/**
 * OpenAI Chat omits a finish reason on a truncated SSE response. The beta
 * mapper supplies its default `stop` in that case; retain the prior unknown
 * result, but only for that public route protocol and only when no raw reason
 * was supplied by the provider.
 */
function normalizeFinish(
  event: StreamEvent,
  model: LanguageModel,
): StreamEvent {
  if (model.route.protocol === "openai-chat" &&
    (event.type === "step-finish" || event.type === "finish") &&
    event.reason === "stop" &&
    event.raw === undefined) {
    return { ...event, reason: "unknown" }
  }
  return event
}

/**
 * One provider call is one model step. @opencode/ai 2.x protocols no longer emit `step-start`/`step-finish` (only its
 * multi-turn loop does), so frame the call as step 0: a start before the first event and a finish, carrying the
 * reason and usage, just before `finish`. A stream that frames its own steps passes through unchanged.
 */
function stepFraming() {
  let framed = false
  let started = false
  return (event: StreamEvent): ReadonlyArray<StreamEvent> => {
    if (event.type === "step-start" || event.type === "step-finish") {
      framed = true
      return [event]
    }
    if (framed) return [event]
    const start = started ? [] : [StreamEvent.stepStart({ index: 0 })]
    started = true
    if (event.type !== "finish") return [...start, event]
    return [
      ...start,
      StreamEvent.stepFinish({
        index: 0,
        reason: event.reason,
        ...(event.detail === undefined ? {} : { detail: event.detail }),
        ...(event.raw === undefined ? {} : { raw: event.raw }),
        ...(event.usage === undefined ? {} : { usage: event.usage }),
      }),
      event,
    ]
  }
}

/** OpenAI Chat can legitimately close an SSE stream without a finish reason. */
function openAIChatCompatibility(model: LanguageModel) {
  if (model.route.protocol !== "openai-chat" || model.compatibility?.requireFinishReason === false) return model
  return LanguageModel.update(model, {
    compatibility: { ...model.compatibility, requireFinishReason: false },
  })
}
