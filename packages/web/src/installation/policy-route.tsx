import type { ByMorningClient } from "@bymorning/client"
import { AuthProvider } from "@bymorning/schema/auth-provider"
import { HostPattern } from "@bymorning/schema/host-pattern"
import type { Provider } from "@bymorning/schema/provider"
import type { WebSearch } from "@bymorning/schema/websearch"
import { Option, Schema } from "effect"
import { Match, Show, Switch, createMemo, onCleanup, onMount, type JSX } from "solid-js"
import { createStore } from "solid-js/store"

import { useLeaveGuard } from "../console/leave-guard"
import { useSDK } from "../context/sdk"
import { WorkspacePage } from "../home/workspace-page"
import { Button } from "../ui/components/button"
import { Empty } from "../ui/components/empty"
import { RadioGroup, RadioItem } from "../ui/components/radio"
import { Switch as Toggle } from "../ui/components/switch"
import { TextInput } from "../ui/components/text-input"
import { showToast } from "../ui/components/toast"
import { errorMessage } from "../utils/error-message"
import { useInstallation } from "./model"
import "./route.css"

type PolicyData = Awaited<ReturnType<ByMorningClient["installation"]["policy"]["get"]>>
type PolicyInput = Parameters<ByMorningClient["installation"]["policy"]["update"]>[0]

type Mode = "unrestricted" | "off" | "allowlist"

/** How far a Workspace may open inbound MCP approvals. */
type ApprovalsMode = "unrestricted" | "web" | "off"

/** The most permissive limit, client, is the same as no limit. */
const approvalsMode = (limit: "off" | "web" | "client" | undefined): ApprovalsMode =>
  limit === undefined || limit === "client" ? "unrestricted" : limit

interface State {
  readonly phase: "loading" | "ready" | "error"
  readonly provisioning: "invite-only" | "open"
  readonly share: boolean
  readonly googleKeys: boolean
  readonly websearchMode: Mode
  readonly websearchAllow: string
  readonly providersAllow: string
  readonly modelsDeny: string
  readonly pluginsMode: Mode
  readonly pluginsAllow: string
  readonly invitationDomains: string
  readonly deploymentHosts: string
  readonly mcpApprovals: ApprovalsMode
  readonly pending: boolean
  /** Serialized form values last loaded or saved, to tell whether the form changed. */
  readonly saved: string
}

const snapshot = (state: State) =>
  JSON.stringify([
    state.provisioning,
    state.share,
    state.googleKeys,
    state.websearchMode,
    state.websearchMode === "allowlist" ? (list(state.websearchAllow) ?? []) : [],
    list(state.providersAllow) ?? [],
    list(state.modelsDeny) ?? [],
    state.pluginsMode,
    state.pluginsMode === "allowlist" ? (list(state.pluginsAllow) ?? []) : [],
    list(state.invitationDomains) ?? [],
    list(state.deploymentHosts) ?? [],
    state.mcpApprovals,
  ])

/** The first Invitation domain that is not a valid email domain, if any. */
const invalidDomain = (text: string) =>
  (list(text) ?? []).find((value) => Option.isNone(Schema.decodeUnknownOption(AuthProvider.Domain)(value)))

/** The first Deployment Admission host that is not a valid host pattern, if any. */
const invalidHost = (text: string) =>
  (list(text) ?? []).find((value) => Option.isNone(Schema.decodeUnknownOption(HostPattern)(value)))

/** Parse a comma-separated allowlist; an empty text means the field carries no restriction. */
const list = (text: string): ReadonlyArray<string> | undefined => {
  const values = text
    .split(",")
    .map((value) => value.trim())
    .filter((value) => value !== "")
  return values.length === 0 ? undefined : values
}

/** Console → Installation Policy: the mandatory installation restriction document. */
export function InstallationPolicyRoute(): JSX.Element {
  return <InstallationPolicyPage leave={useLeaveGuard} />
}

/** Installation Policy management. */
export function InstallationPolicyPage(props: {
  /** Registers a guard that confirms before navigation discards unsaved changes. */
  readonly leave?: (dirty: () => boolean) => void
}): JSX.Element {
  const sdk = useSDK()
  const installation = useInstallation()
  const [state, setState] = createStore<State>({
    phase: "loading",
    provisioning: "invite-only",
    share: true,
    googleKeys: true,
    websearchMode: "unrestricted",
    websearchAllow: "",
    providersAllow: "",
    modelsDeny: "",
    pluginsMode: "unrestricted",
    pluginsAllow: "",
    invitationDomains: "",
    deploymentHosts: "",
    mcpApprovals: "unrestricted",
    pending: false,
    saved: "",
  })
  const dirty = createMemo(() => snapshot(state) !== state.saved)
  props.leave?.(dirty)
  const domainError = createMemo(() => {
    const bad = invalidDomain(state.invitationDomains)
    return bad === undefined ? undefined : `"${bad}" is not a valid email domain, such as example.com.`
  })
  const hostError = createMemo(() => {
    const bad = invalidHost(state.deploymentHosts)
    return bad === undefined
      ? undefined
      : `"${bad}" is not a valid host pattern, such as gateway.example.com or *.example.com.`
  })
  const invalid = () => domainError() !== undefined || hostError() !== undefined
  const emptyAllowlist = () => state.pluginsMode === "allowlist" && list(state.pluginsAllow) === undefined
  const emptyWebSearchAllowlist = () => state.websearchMode === "allowlist" && list(state.websearchAllow) === undefined
  let disposed = false
  onCleanup(() => {
    disposed = true
  })

  onMount(async () => {
    try {
      const policy = await sdk.client.installation.policy.get()
      if (disposed) return
      const loaded: Omit<State, "pending" | "saved"> = {
        phase: "ready",
        provisioning: policy.provisioning ?? "invite-only",
        share: policy.share !== "off",
        googleKeys: policy.google?.keys !== "off",
        websearchMode:
          policy.websearch === undefined ? "unrestricted" : policy.websearch === "off" ? "off" : "allowlist",
        websearchAllow:
          policy.websearch === undefined || policy.websearch === "off" ? "" : policy.websearch.allow.join(", "),
        providersAllow: (policy.providers?.allow ?? []).join(", "),
        modelsDeny: (policy.models?.deny ?? []).join(", "),
        pluginsMode: policy.plugins === undefined ? "unrestricted" : policy.plugins === "off" ? "off" : "allowlist",
        pluginsAllow: policy.plugins === undefined || policy.plugins === "off" ? "" : policy.plugins.allow.join(", "),
        invitationDomains: (policy.invitations?.domains ?? []).join(", "),
        deploymentHosts: (policy.deployment?.hosts ?? []).join(", "),
        mcpApprovals: approvalsMode(policy.mcp?.approvals),
      }
      setState({ ...loaded, saved: snapshot({ ...state, ...loaded }) })
    } catch (cause) {
      if (disposed) return
      setState({ phase: "error" })
      showToast({ variant: "error", title: errorMessage(cause, "Could not load the Installation Policy.") })
    }
  })

  const save = async () => {
    if (state.pending || !dirty()) return
    if (invalid()) return
    // What is sent is what becomes saved; edits made while the request is in flight stay dirty.
    const sent = snapshot(state)
    setState({ pending: true })
    const providersAllow = list(state.providersAllow)
    const modelsDeny = list(state.modelsDeny)
    const pluginsAllow = list(state.pluginsAllow)
    const websearchAllow = list(state.websearchAllow)
    const invitationDomains = list(state.invitationDomains)
    const deploymentHosts = list(state.deploymentHosts)
    const policy: PolicyInput = {
      provisioning: state.provisioning,
      ...(state.share ? {} : { share: "off" as const }),
      ...(state.googleKeys ? {} : { google: { keys: "off" as const } }),
      ...(state.websearchMode === "unrestricted"
        ? {}
        : state.websearchMode === "off"
          ? { websearch: "off" as const }
          : { websearch: { allow: (websearchAllow ?? []) as ReadonlyArray<WebSearch.ID> } }),
      ...(providersAllow === undefined ? {} : { providers: { allow: providersAllow as ReadonlyArray<Provider.Name> } }),
      ...(modelsDeny === undefined ? {} : { models: { deny: modelsDeny } }),
      ...(state.pluginsMode === "unrestricted"
        ? {}
        : state.pluginsMode === "off"
          ? { plugins: "off" as const }
          : { plugins: { allow: [...(pluginsAllow ?? [])] } }),
      ...(invitationDomains === undefined ? {} : { invitations: { domains: invitationDomains } }),
      ...(deploymentHosts === undefined
        ? {}
        : { deployment: { hosts: deploymentHosts as ReadonlyArray<HostPattern> } }),
      ...(state.mcpApprovals === "unrestricted" ? {} : { mcp: { approvals: state.mcpApprovals } }),
    }
    try {
      await sdk.client.installation.policy.update(policy)
      if (disposed) return
      setState({ pending: false, saved: sent })
      showToast({ variant: "success", title: "Installation Policy updated" })
    } catch (cause) {
      if (disposed) return
      setState({ pending: false })
      showToast({ variant: "error", title: errorMessage(cause, "Could not update the Installation Policy.") })
    }
  }

  return (
    <WorkspacePage
      title="Installation Policy"
      description="Mandatory restrictions every Workspace operates under. A Workspace may tighten further, never loosen."
    >
      <div data-component="installation-region">
        <Switch>
          <Match when={installation.loading() || state.phase === "loading"}>
            <p role="status" aria-label="Loading Installation Policy" data-slot="installation-status">
              Loading Installation Policy…
            </p>
          </Match>
          <Match when={!installation.admin()}>
            <Empty variant="panel">An Installation Admin grant is required to manage the Installation Policy.</Empty>
          </Match>
          <Match when={state.phase === "error"}>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setState({ phase: "loading" })
                window.location.reload()
              }}
            >
              Try again
            </Button>
          </Match>
          <Match when={state.phase === "ready"}>
            <form
              data-slot="policy-form"
              onSubmit={(event) => {
                event.preventDefault()
                void save()
              }}
            >
              <RadioGroup
                label="Account provisioning"
                value={state.provisioning}
                onChange={(value) => setState({ provisioning: value as State["provisioning"] })}
              >
                <RadioItem
                  value="invite-only"
                  label="Invite-only"
                  description="A first login requires an invitation."
                />
                <RadioItem
                  value="open"
                  label="Open"
                  description="A first login from an admitted domain provisions a new Workspace."
                />
              </RadioGroup>
              <div data-slot="policy-field">
                <Toggle checked={state.share} onChange={(checked) => setState({ share: checked })}>
                  Allow public Session sharing
                </Toggle>
                <p data-slot="policy-hint">Disabled installation-wide removes the share Tool from every Workspace.</p>
              </div>
              <div data-slot="policy-field">
                <Toggle checked={state.googleKeys} onChange={(checked) => setState({ googleKeys: checked })}>
                  Allow stored Google service-account keys
                </Toggle>
                <p data-slot="policy-hint">
                  Disabled hides stored keys in every Workspace and never uses them; the keys stay stored. Google Vertex
                  AI then runs only through the deployment's workload identity federation.
                </p>
              </div>
              <RadioGroup
                label="Web search"
                value={state.websearchMode}
                onChange={(value) => setState({ websearchMode: value as Mode })}
              >
                <RadioItem value="unrestricted" label="Unrestricted" />
                <RadioItem value="off" label="Off" description="No Workspace may use web search." />
                <RadioItem
                  value="allowlist"
                  label="Allowlist"
                  description="Only the listed providers may serve searches."
                />
              </RadioGroup>
              <Show when={state.websearchMode === "allowlist"}>
                <div data-slot="policy-field">
                  <label for="policy-websearch-allow">Web search provider allowlist</label>
                  <TextInput
                    id="policy-websearch-allow"
                    placeholder="exa"
                    value={state.websearchAllow}
                    onInput={(event) => setState({ websearchAllow: event.currentTarget.value })}
                  />
                  <p data-slot="policy-hint">
                    Comma-separated web search provider IDs. Workspaces cannot exceed this list.
                  </p>
                  <Show when={emptyWebSearchAllowlist()}>
                    <p role="alert" data-slot="policy-warning">
                      An empty allowlist disables web search in every Workspace. Add provider IDs, or choose Off.
                    </p>
                  </Show>
                </div>
              </Show>
              <div data-slot="policy-field">
                <label for="policy-providers-allow">Provider allowlist</label>
                <TextInput
                  id="policy-providers-allow"
                  placeholder="Every Provider (unrestricted)"
                  value={state.providersAllow}
                  onInput={(event) => setState({ providersAllow: event.currentTarget.value })}
                />
                <p data-slot="policy-hint">Comma-separated Provider names. Workspaces cannot exceed this list.</p>
              </div>
              <div data-slot="policy-field">
                <label for="policy-models-deny">Denied Models</label>
                <TextInput
                  id="policy-models-deny"
                  placeholder="No Model is denied"
                  aria-describedby="policy-models-deny-hint"
                  value={state.modelsDeny}
                  onInput={(event) => setState({ modelsDeny: event.currentTarget.value })}
                />
                <p id="policy-models-deny-hint" data-slot="policy-hint">
                  Comma-separated upstream model names, such as *fable*. * matches any characters and case is ignored.
                  No Workspace may offer or run a matching Model, however it was added.
                </p>
              </div>
              <RadioGroup
                label="Plugins"
                value={state.pluginsMode}
                onChange={(value) => setState({ pluginsMode: value as Mode })}
              >
                <RadioItem value="unrestricted" label="Unrestricted" />
                <RadioItem value="off" label="Off" description="No Workspace may run Plugins." />
                <RadioItem value="allowlist" label="Allowlist" description="Only the listed package names may run." />
              </RadioGroup>
              <Show when={state.pluginsMode === "allowlist"}>
                <div data-slot="policy-field">
                  <label for="policy-plugins-allow">Plugin allowlist</label>
                  <TextInput
                    id="policy-plugins-allow"
                    placeholder="@bymorning/plugin-share"
                    value={state.pluginsAllow}
                    onInput={(event) => setState({ pluginsAllow: event.currentTarget.value })}
                  />
                  <p data-slot="policy-hint">Comma-separated Plugin package names.</p>
                  <Show when={emptyAllowlist()}>
                    <p role="alert" data-slot="policy-warning">
                      An empty allowlist blocks every Plugin in every Workspace. Add package names, or choose
                      Unrestricted.
                    </p>
                  </Show>
                </div>
              </Show>
              <div data-slot="policy-field">
                <label for="policy-invitation-domains">Invitation domains</label>
                <TextInput
                  id="policy-invitation-domains"
                  placeholder="Default: Auth Provider domains"
                  invalid={domainError() !== undefined}
                  aria-describedby="policy-invitation-domains-hint"
                  value={state.invitationDomains}
                  onInput={(event) => setState({ invitationDomains: event.currentTarget.value })}
                />
                <p id="policy-invitation-domains-hint" data-slot="policy-hint">
                  Comma-separated email domains. Replaces the Auth Provider domain union.
                </p>
                <Show when={domainError()}>
                  {(message) => (
                    <p role="alert" data-slot="policy-warning">
                      {message()}
                    </p>
                  )}
                </Show>
              </div>
              <div data-slot="policy-field">
                <label for="policy-deployment-hosts">Deployment Admission</label>
                <TextInput
                  id="policy-deployment-hosts"
                  placeholder="No host (deployment credentials never sign)"
                  invalid={hostError() !== undefined}
                  aria-describedby="policy-deployment-hosts-hint"
                  value={state.deploymentHosts}
                  onInput={(event) => setState({ deploymentHosts: event.currentTarget.value })}
                />
                <p id="policy-deployment-hosts-hint" data-slot="policy-hint">
                  Comma-separated HTTPS hosts whose AWS SigV4 MCP servers may sign with the deployment's own AWS
                  credentials. *.example.com matches one label.
                </p>
                <Show when={hostError()}>
                  {(message) => (
                    <p role="alert" data-slot="policy-warning">
                      {message()}
                    </p>
                  )}
                </Show>
              </div>
              <RadioGroup
                label="Inbound MCP approvals"
                value={state.mcpApprovals}
                onChange={(value) => setState({ mcpApprovals: value as ApprovalsMode })}
              >
                <RadioItem
                  value="unrestricted"
                  label="Unrestricted"
                  description="A Workspace may let members approve Tools set to Ask in ByMorning or in their MCP client."
                />
                <RadioItem
                  value="web"
                  label="ByMorning only"
                  description="Members approve Tools set to Ask in ByMorning. No MCP client is trusted to show the approval."
                />
                <RadioItem
                  value="off"
                  label="Off"
                  description="MCP clients cannot run Tools set to Ask in any Workspace."
                />
              </RadioGroup>
              <div>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={state.pending || !dirty() || invalid()}
                >
                  {state.pending ? "Saving…" : "Save policy"}
                </Button>
              </div>
            </form>
          </Match>
        </Switch>
      </div>
    </WorkspacePage>
  )
}
