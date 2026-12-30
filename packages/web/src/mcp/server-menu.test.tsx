import * as Workspace from "@bymorning/schema/workspace"
import * as WorkspaceAccess from "@bymorning/schema/workspace-access"
import { QueryClientProvider } from "@tanstack/solid-query"
import { cleanup, render, screen, waitFor } from "@solidjs/testing-library"
import userEvent from "@testing-library/user-event"
import { afterEach, expect, it, vi } from "vitest"
import { SDKProvider } from "../context/sdk"
import { WorkspaceScope } from "../context/workspace"
import { DialogProvider } from "../context/dialog"
import { createQuery } from "../runtime/server/query"
import { ServerMenu } from "./server-menu"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it("keeps the Remove confirmation open after the menu's content unmounts, and removes on confirm", async () => {
  const admin = WorkspaceAccess.Info.make({ id: Workspace.ID.create(), name: "Main", role: "admin", status: "active" })
  const remove = vi.fn(async () => undefined)
  render(() => (
    <QueryClientProvider client={createQuery()}>
      <SDKProvider>
        <DialogProvider>
          <WorkspaceScope list={[admin]} current={admin}>
            <ServerMenu
              server={{ name: "plane", enabled: true, status: "connected" }}
              onRefresh={() => undefined}
              onRemove={remove}
              onAuthenticate={async () => undefined}
              canRemove
            />
          </WorkspaceScope>
        </DialogProvider>
      </SDKProvider>
    </QueryClientProvider>
  ))
  await userEvent.click(screen.getByRole("button", { name: "Actions for plane" }))
  await userEvent.click(
    screen.getAllByRole("menuitem", { hidden: true }).find((item) => item.textContent === "Remove")!,
  )
  expect(screen.getByText("Remove plane?")).toBeTruthy()

  // A browser unmounts the menu's content when its close animation ends; jsdom runs no animation, so end it here.
  const content = document.querySelector('[data-slot="action-menu-content"]')!
  content.dispatchEvent(Object.assign(new Event("animationend"), { animationName: "" }))
  await waitFor(() => expect(document.querySelector('[data-slot="action-menu-content"]')).toBeNull())
  expect(screen.getByText("Remove plane?")).toBeTruthy()

  await userEvent.click(screen.getByRole("button", { name: "Remove" }))
  await waitFor(() => expect(remove).toHaveBeenCalledTimes(1))
})
