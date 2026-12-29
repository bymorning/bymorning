import { Account } from "@bymorning/core/account"
import { AccountActor } from "@bymorning/schema/actor"
import { Effect, Option, Stream } from "effect"
import { HttpServerRequest, HttpServerResponse } from "effect/http"
import { HttpApiBuilder } from "effect/http-api"
import type { Actor } from "@bymorning/schema/actor"
import { CurrentActor, CurrentBudget, CurrentReservation, GatewayApi, principal } from "../contract.js"
import { LLMGateway } from "../llm-gateway.js"

export const layer = HttpApiBuilder.group(GatewayApi, "llm-gateway", (handlers) =>
  handlers
    .handleRaw("llm-gateway.models", () => list("openai-chat"))
    .handleRaw("llm-gateway.anthropicModels", () => list("anthropic-messages"))
    .handleRaw("llm-gateway.openaiChat", ({ request }) => invoke("openai-chat", request))
    .handleRaw("llm-gateway.openaiResponses", ({ request }) => invoke("openai-responses", request))
    .handleRaw("llm-gateway.anthropicMessages", ({ request }) => invoke("anthropic-messages", request))
    .handleRaw("llm-gateway.anthropicCountTokens", ({ request }) => count(request))
    .handleRaw("llm-gateway.googleGenerate", ({ request }) => invoke("google-generate", request)),
)

const list = Effect.fn("LLMGatewayHandler.list")(function* (protocol: LLMGateway.Protocol) {
  const gateway = yield* LLMGateway.Service
  const actor = yield* CurrentActor
  return respond(yield* gateway.list({ protocol, workspaceID: actor.properties.workspaceID }))
})

const count = Effect.fn("LLMGatewayHandler.count")(function* (request: HttpServerRequest.HttpServerRequest) {
  const gateway = yield* LLMGateway.Service
  const actor = yield* CurrentActor
  return respond(
    yield* gateway.count({ request, workspaceID: actor.properties.workspaceID, principal: principal(actor) }),
  )
})

const invoke = Effect.fn("LLMGatewayHandler.invoke")(function* (
  protocol: LLMGateway.Protocol,
  request: HttpServerRequest.HttpServerRequest,
) {
  const gateway = yield* LLMGateway.Service
  const actor = yield* CurrentActor
  const reservation = yield* CurrentReservation
  const budget = yield* CurrentBudget
  // Read at most once, and only if the Gateway sends Amazon Bedrock request metadata.
  const email = yield* Effect.cached(memberEmail(yield* Account.Service, actor))
  const search = yield* Effect.serviceOption(LLMGateway.Search.Service)
  return respond(
    yield* gateway.invoke({
      protocol,
      request,
      workspaceID: actor.properties.workspaceID,
      // Usage accounting is attributed to the authenticated caller principal.
      principal: principal(actor),
      email,
      // Settlement failure after a committed Provider reply is an accounting
      // defect, never a caller-facing error.
      settle: (amount) => reservation.settle(amount).pipe(Effect.orDie),
      reserve: budget.reserve,
      // Web search runs with the caller's own member graph, so only user callers search. Every caller
      // has the key, so a resent result is verified whoever sends it.
      ...(Option.isSome(search)
        ? {
            webSearch: {
              key: search.value.key,
              ...(actor.type === "user" ? { member: search.value.acquire(actor) } : {}),
            },
          }
        : {}),
    }),
  )
})

/**
 * A member caller's account email, for Amazon Bedrock request metadata. A Service Account has none,
 * and an unreadable account leaves it out: attribution never blocks inference.
 */
const memberEmail = (accounts: Account.Interface, actor: Actor.Caller) =>
  actor.type !== "user"
    ? Effect.succeed(undefined)
    : accounts.get(new AccountActor({ type: "account", properties: { accountID: actor.properties.accountID } })).pipe(
        Effect.map((profile) => profile.email ?? undefined),
        Effect.orElseSucceed(() => undefined),
      )

const respond = (reply: LLMGateway.Reply) =>
  HttpServerResponse.stream(reply.body.pipe(Stream.orDie), { status: reply.status, headers: reply.headers })
