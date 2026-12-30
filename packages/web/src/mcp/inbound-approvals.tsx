import { createEffect, on, onCleanup, Show, type JSX } from "solid-js"
import { createStore } from "solid-js/store"

import { useSDK } from "../context/sdk"
import { useWorkspace } from "../context/workspace"
import { RadioGroup, RadioItem } from "../ui/components/radio"
import { showToast } from "../ui/components/toast"
import { errorMessage } from "../utils/error-message"

type Approvals = "off" | "web" | "client"

const rank: Record<Approvals, number> = { off: 0, web: 1, client: 2 }

const label: Record<Approvals, string> = {
  off: "Off",
  web: "In ByMorning",
  client: "In the MCP client",
}

interface State {
  readonly phase: "loading" | "ready" | "error"
  readonly approvals: Approvals
  readonly limit: Approvals | undefined
  readonly pending: boolean
}

/**
 * Whether MCP clients may run Tools set to Ask once a member approves the call, and where that approval is asked.
 * Administrators choose; members see the setting.
 */
export function InboundApprovalsSection(): JSX.Element {
  const sdk = useSDK()
  const workspace = useWorkspace()
  const [state, setState] = createStore<State>({ phase: "loading", approvals: "off", limit: undefined, pending: false })
  const admin = () => workspace.current().role === "admin"
  const allowed = (approvals: Approvals) => state.limit === undefined || rank[approvals] <= rank[state.limit]
  let disposed = false
  onCleanup(() => {
    disposed = true
  })

  createEffect(
    on(
      () => workspace.current().id,
      async (target) => {
        setState({ phase: "loading" })
        try {
          const inbound = await sdk.client.mcp.inbound.get({ workspace: target })
          if (disposed || workspace.current().id !== target) return
          setState({ phase: "ready", approvals: inbound.approvals, limit: inbound.limit })
        } catch (cause) {
          if (disposed || workspace.current().id !== target) return
          setState({ phase: "error" })
          showToast({ variant: "error", title: errorMessage(cause, "Could not load inbound MCP approvals.") })
        }
      },
    ),
  )

  const change = async (approvals: Approvals) => {
    if (state.pending || approvals === state.approvals || !allowed(approvals)) return
    const target = workspace.current().id
    const previous = state.approvals
    setState({ approvals, pending: true })
    try {
      const inbound = await sdk.client.mcp.inbound.update({ workspace: target, approvals })
      if (disposed || workspace.current().id !== target) return
      setState({ approvals: inbound.approvals, limit: inbound.limit, pending: false })
      showToast({ variant: "success", title: `Inbound MCP approvals: ${label[inbound.approvals]}` })
    } catch (cause) {
      if (disposed || workspace.current().id !== target) return
      setState({ approvals: previous, pending: false })
      showToast({ variant: "error", title: errorMessage(cause, "Could not update inbound MCP approvals.") })
    }
  }

  const limited = (approvals: Approvals) =>
    allowed(approvals) ? undefined : <> The Installation Policy does not allow this.</>

  return (
    <section data-slot="mcp-inbound-approvals" aria-labelledby="inbound-approvals-title">
      <div data-slot="mcp-section-heading">
        <div>
          <h2 id="inbound-approvals-title">Inbound MCP approvals</h2>
          <p>
            Whether MCP clients connected to this Workspace may run Tools set to Ask once the member approves the call,
            and where the member is asked.
          </p>
        </div>
      </div>
      <Show when={state.phase !== "loading"} fallback={<p role="status">Loading…</p>}>
        <Show when={state.phase === "ready"}>
          <RadioGroup
            label="Inbound MCP approvals"
            hideLabel
            value={state.approvals}
            disabled={!admin() || state.pending}
            onChange={(value) => void change(value as Approvals)}
          >
            <RadioItem value="off" label={label.off} description="MCP clients cannot run Tools set to Ask." />
            <RadioItem
              value="web"
              label={label.web}
              disabled={!allowed("web")}
              description={
                <>
                  The client gets a link to an approval Form in ByMorning. Only the member, or a client with API access, can allow the call.
                  {limited("web")}
                </>
              }
            />
            <RadioItem
              value="client"
              label={label.client}
              disabled={!allowed("client")}
              description={
                <>
                  Clients that show forms ask the member directly; others get the ByMorning link. This trusts each MCP
                  client to show the approval to the member: a client that answers it on its own runs the Tool unseen.
                  {limited("client")}
                </>
              }
            />
          </RadioGroup>
          <Show when={!admin()}>
            <p data-slot="mcp-inbound-hint">Only Workspace administrators can change this.</p>
          </Show>
        </Show>
      </Show>
    </section>
  )
}
