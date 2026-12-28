export * as WebSearch from "./websearch.js"

import type { Editor, Provider } from "@bymorning/plugin/effect/websearch"
import { Event, ID, Response, Result, type Input } from "@bymorning/schema/websearch"
import type { Provider as WebSearchProvider } from "@bymorning/schema/websearch"
import { makeWorkspaceNode, type WorkspaceNode } from "@bymorning/util/effect/app-node"
import { Context, Effect, Layer, Schema } from "effect"
import { Bus } from "./bus.js"
import { WorkspaceConfig } from "./config.js"
import { State } from "./state.js"

export class ProviderRequiredError extends Schema.TaggedError<ProviderRequiredError>()(
  "WebSearch.ProviderRequired",
  {},
) {}

export class ProviderNotFoundError extends Schema.TaggedError<ProviderNotFoundError>()("WebSearch.ProviderNotFound", {
  providerID: ID,
}) {}

export class DisabledError extends Schema.TaggedError<DisabledError>()("WebSearch.Disabled", {}) {}

export class RequestError extends Schema.TaggedError<RequestError>()("WebSearch.Request", {
  providerID: ID,
  cause: Schema.Defect(),
}) {}

export type Error = ProviderRequiredError | ProviderNotFoundError | DisabledError | RequestError

export interface Interface extends State.Transformable<Editor> {
  // @effect-diagnostics-next-line lazyEffect:off
  readonly providers: () => Effect.Effect<readonly WebSearchProvider[]>
  // @effect-diagnostics-next-line lazyEffect:off
  readonly default: () => Effect.Effect<WebSearchProvider | undefined, DisabledError>
  readonly query: (input: Input) => Effect.Effect<Response, Error>
}

// @effect-diagnostics-next-line lazyEffect:off
export class Service extends Context.Service<Service, Interface>()("@bymorning/core/WebSearch") {}

interface Data {
  readonly providers: Map<string, Provider>
  selection: string | false
}

export const layer = Layer.effect(
  Service,
  Effect.gen(function* () {
    const bus = yield* Bus.Service
    const config = yield* WorkspaceConfig.Service
    const decodeResults = Schema.decodeUnknownEffect(Schema.Array(Result))
    const state = State.create<Data, Editor>({
      name: "websearch",
      initial: () => ({ providers: new Map(), selection: "random" }),
      editor: (data) => ({
        add: (provider) => data.providers.set(provider.id, provider),
        default: {
          get: () => data.selection,
          set: (selection) => {
            data.selection = selection
          },
        },
      }),
      notify: () => bus.publish(Event.Updated, {}).pipe(Effect.orDie, Effect.asVoid),
    })

    /** The effective (Installation-locked) provider allowlist; undefined is unrestricted. */
    const allowlist = Effect.map(config.get, (info) => (info.websearch === false ? undefined : info.websearch?.allow))
    const allowed = Effect.map(allowlist, (allow) =>
      Array.from(state.get().providers.values()).filter(
        (provider) => allow === undefined || allow.includes(ID.make(provider.id)),
      ),
    )

    const defaultProvider = Effect.fn("WebSearch.default")(function* () {
      const selection = state.get().selection
      if (selection === false || (yield* allowlist)?.length === 0) return yield* new DisabledError()
      const providers = yield* allowed
      if (selection !== "random") {
        const selected = providers.find((provider) => provider.id === selection)
        if (selected) return { id: ID.make(selected.id), name: selected.name }
        // An unregistered selection has no default; a registered one outside the allowlist falls back to random.
        if (!state.get().providers.has(selection)) return undefined
      }
      const provider = providers[Math.floor(Math.random() * providers.length)]
      return provider && { id: ID.make(provider.id), name: provider.name }
    })

    return Service.of({
      transform: state.transform,
      reload: state.reload,
      providers: Effect.fn("WebSearch.providers")(function* () {
        return (yield* allowed)
          .map((provider) => ({ id: ID.make(provider.id), name: provider.name }))
          .toSorted((a, b) => a.name.localeCompare(b.name))
      }),
      default: defaultProvider,
      query: Effect.fn("WebSearch.query")(function* (input) {
        const selected = input.providerID ?? (yield* defaultProvider())?.id
        if (!selected) return yield* new ProviderRequiredError()
        // A provider outside the allowlist is refused exactly as an unregistered one.
        const provider = (yield* allowed).find((candidate) => candidate.id === selected)
        if (!provider) return yield* new ProviderNotFoundError({ providerID: selected })
        const results = yield* provider.execute({ query: input.query }).pipe(
          Effect.flatMap(decodeResults),
          Effect.mapError((cause) => new RequestError({ providerID: ID.make(provider.id), cause })),
        )
        return new Response({
          providerID: ID.make(provider.id),
          results,
        })
      }),
    })
  }),
)

export const workspaceNodes = <E>(
  bus: WorkspaceNode<Bus.Service, E>,
  config: WorkspaceNode<WorkspaceConfig.Service, E>,
) => makeWorkspaceNode({ service: Service, layer, deps: [bus, config] })

export const node = makeWorkspaceNode({ service: Service, layer, deps: [Bus.node, WorkspaceConfig.node] })
