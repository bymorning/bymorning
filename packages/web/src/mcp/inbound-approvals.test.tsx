import { ByMorning, type ByMorningClient } from "@bymorning/client"
import * as Workspace from "@bymorning/schema/workspace"
import * as WorkspaceAccess from "@bymorning/schema/workspace-access"
import { cleanup, screen, waitFor, within } from "@solidjs/testing-library"
import userEvent from "@testing-library/user-event"
import { afterEach, expect, it, vi } from "vitest"

import { SDKProvider } from "../context/sdk"
import { WorkspaceScope } from "../context/workspace"
import { Toast, toaster } from "../ui/components/toast"
import { renderForm as render } from "../ui/form-query.test-support"
import { InboundApprovalsSection } from "./inbound-approvals"

const workspace = WorkspaceAccess.Info.make({
  id: Workspace.ID.create(),
  name: "Test",
  status: "active",
  role: "admin",
})

function mount(input: { readonly role?: "admin" | "member"; readonly inbound?: object } = {}) {
  const base = ByMorning.make({ baseUrl: "http://localhost" })
  const get = vi.fn().mockResolvedValue(input.inbound ?? { approvals: "off" })
  const update = vi.fn().mockImplementation(async ({ approvals }) => ({ approvals }))
  vi.spyOn(ByMorning, "make").mockReturnValue({
    ...base,
    mcp: { ...base.mcp, inbound: { get, update } },
  } as unknown as ByMorningClient)
  const current = WorkspaceAccess.Info.make({ ...workspace, role: input.role ?? "admin" })
  render(() => (
    <>
      <Toast.Region />
      <SDKProvider>
        <WorkspaceScope list={[current]} current={current}>
          <InboundApprovalsSection />
        </WorkspaceScope>
      </SDKProvider>
    </>
  ))
  return { get, update }
}

afterEach(() => {
  cleanup()
  toaster.dismiss()
  vi.restoreAllMocks()
})

it("lets an administrator choose where members approve Tools set to Ask", async () => {
  const { get, update } = mount()
  const approvals = within(await screen.findByRole("radiogroup", { name: "Inbound MCP approvals" }))
  expect(get).toHaveBeenCalledWith({ workspace: workspace.id })
  expect(approvals.getByRole("radio", { name: /Off/ })).toBeChecked()
  expect(approvals.getByRole("radio", { name: /In the MCP client/ })).toHaveAccessibleName(
    expect.stringContaining("trusts each MCP client to show the approval"),
  )

  await userEvent.click(approvals.getByRole("radio", { name: /In ByMorning/ }))
  expect(update).toHaveBeenCalledWith({ workspace: workspace.id, approvals: "web" })
  expect(await screen.findByText("Inbound MCP approvals: In ByMorning")).toBeInTheDocument()
  expect(approvals.getByRole("radio", { name: /In ByMorning/ })).toBeChecked()
})

it("disables choices the Installation Policy does not allow", async () => {
  const { update } = mount({ inbound: { approvals: "web", limit: "web" } })
  const approvals = within(await screen.findByRole("radiogroup", { name: "Inbound MCP approvals" }))
  const client = approvals.getByRole("radio", { name: /In the MCP client/ })
  expect(client).toBeDisabled()
  expect(client).toHaveAccessibleName(expect.stringContaining("The Installation Policy does not allow this."))
  expect(approvals.getByRole("radio", { name: /Off/ })).toBeEnabled()
  expect(update).not.toHaveBeenCalled()
})

it("shows members the setting without letting them change it", async () => {
  const { update } = mount({ role: "member", inbound: { approvals: "web" } })
  const approvals = within(await screen.findByRole("radiogroup", { name: "Inbound MCP approvals" }))
  expect(approvals.getByRole("radio", { name: /In ByMorning/ })).toBeChecked()
  for (const radio of approvals.getAllByRole("radio")) expect(radio).toBeDisabled()
  expect(screen.getByText("Only Workspace administrators can change this.")).toBeInTheDocument()
  expect(update).not.toHaveBeenCalled()
})

it("restores the saved choice when the update fails", async () => {
  const { update } = mount()
  update.mockRejectedValueOnce(new Error("The Installation Policy allows inbound MCP approvals up to off"))
  const approvals = within(await screen.findByRole("radiogroup", { name: "Inbound MCP approvals" }))
  await userEvent.click(approvals.getByRole("radio", { name: /In ByMorning/ }))
  expect(await screen.findByText(/allows inbound MCP approvals up to off/)).toBeInTheDocument()
  await waitFor(() => expect(approvals.getByRole("radio", { name: /Off/ })).toBeChecked())
})
