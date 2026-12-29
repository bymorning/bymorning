import type { GoogleLocation, GoogleProject } from "@bymorning/schema/google-location"
import type { HttpMiddleware } from "@opencode/ai/route"
import { Effect, Option, Redacted } from "effect"
import { HttpClientRequest } from "effect/http"
import type { VertexConnection } from "../catalog.js"
import { Integration } from "../integration.js"
import { Provider } from "../provider.js"

export interface Input {
  readonly integrations: Integration.Interface
  readonly integration: Integration.ID
  readonly project: GoogleProject
  readonly location: GoogleLocation
  readonly connection: VertexConnection
  readonly canonicalOrigin: string
  readonly plannedOrigin: string
  /** The exact Vertex `streamGenerateContent` path for the selected Model. */
  readonly path: string
}

/** A credential or connection failure, which the Session shows as a Google Vertex AI authentication failure. */
const unauthenticated = (message: string) => new Provider.FailureError({ cause: message, message, category: "auth" })

/** A request this middleware cannot authenticate as built. */
const invalidRequest = (message: string) =>
  new Provider.FailureError({ cause: message, message, category: "invalid-request" })

const staleHeaders = ["authorization", "x-goog-api-key", "x-goog-user-project"] as const

/**
 * Add a Google access token only to the exact canonical Vertex request, after
 * plugin middleware has run. Any other origin or path goes out without one.
 */
export const vertexMiddleware =
  (input: Input): HttpMiddleware =>
  (request, handler) => {
    const physical = HttpClientRequest.toUrl(request)
    if (Option.isNone(physical)) return Effect.fail(invalidRequest("Google Vertex AI request URL is invalid"))
    if (
      input.plannedOrigin !== input.canonicalOrigin ||
      physical.value.origin !== input.canonicalOrigin ||
      request.method !== "POST" ||
      physical.value.pathname !== input.path ||
      physical.value.search !== "?alt=sse"
    )
      return handler(request)

    return Effect.gen(function* () {
      const deployment = input.connection.type === "deployment" ? "allow" : "omit"
      const integration = yield* input.integrations
        .get(input.integration, { deployment })
        .pipe(Effect.mapError(() => unauthenticated("Google Vertex AI integration could not be read")))
      if (!integration) return yield* unauthenticated("Google Vertex AI integration is unavailable")
      const active = yield* input.integrations.connection.active(input.integration, { deployment })
      if (!active || (active.type !== "google-key" && active.type !== "google-deployment"))
        return yield* unauthenticated("Google Vertex AI connection is unavailable")
      const sameConnection =
        input.connection.type === "key"
          ? active.type === "google-key" && active.id === input.connection.id
          : active.type === "google-deployment"
      if (!sameConnection) return yield* unauthenticated("Google Vertex AI connection changed")

      const credential = yield* input.integrations.connection
        .resolve(active)
        .pipe(Effect.mapError(() => unauthenticated("Google Vertex AI credentials could not be resolved")))
      if (
        credential?.type !== "google-token" ||
        credential.project !== input.project ||
        credential.location !== input.location
      )
        return yield* unauthenticated("Google Vertex AI credentials are unavailable")
      const unsigned = staleHeaders.reduce((current, name) => HttpClientRequest.removeHeader(current, name), request)
      return yield* handler(HttpClientRequest.bearerToken(unsigned, Redacted.value(credential.token)))
    })
  }
