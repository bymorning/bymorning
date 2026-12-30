import { Show, type JSX } from "solid-js"

import { useDialog } from "../context/dialog"
import { useWorkspace } from "../context/workspace"
import { ActionMenu } from "../ui/components/action-menu"
import { ConfirmDialog } from "../ui/components/confirm-dialog"
import { showToast } from "../ui/components/toast"
import {
  MCPServerActionItems,
  createAction,
  mcpServerOperationStatus,
  type MCPServer,
  type MCPServerOperation,
} from "./server-actions"

export function ServerMenu(props: {
  readonly server: MCPServer
  readonly onRefresh: () => void
  /** Removal is confirmation-owned, so failures must reject to keep it open. */
  readonly onRemove: () => Promise<unknown>
  readonly onAuthenticate: () => Promise<unknown>
  readonly canRemove: boolean
}): JSX.Element {
  const action = createAction()
  const workspace = useWorkspace()
  // Owned here, outside the menu's content, so the confirmation outlives the menu closing.
  const dialog = useDialog()
  const confirmRemove = () => {
    const remove = props.onRemove
    const name = props.server.name
    dialog.push(() => <ConfirmDialog title={`Remove ${name}?`} confirmLabel="Remove" danger onConfirm={remove} />)
  }
  const operate = (operation: MCPServerOperation, run: () => Promise<unknown>) => {
    const scope = workspace.current().id
    const refresh = props.onRefresh
    void action.run(operation, run).then(
      (completed) => {
        if (completed && workspace.current().id === scope) {
          if (operation === "test") showToast({ variant: "success", title: "Connection test passed." })
          refresh()
        }
      },
      () => undefined,
    )
  }
  const busy = () => action.pending() !== ""
  return (
    <>
      <ActionMenu label={props.server.name} disabled={busy()}>
        <MCPServerActionItems {...props} pending={action.pending()} onOperate={operate} onRemove={confirmRemove} />
      </ActionMenu>
      <p role="status" aria-live="polite">
        {action.pending() ? mcpServerOperationStatus[action.pending() as MCPServerOperation] : ""}
      </p>
      <Show when={action.error()}>{(message) => <p role="alert">{message()}</p>}</Show>
    </>
  )
}
