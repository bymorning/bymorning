import { ByMorning } from "@bymorning/client"
import { cleanup, screen, within } from "@solidjs/testing-library"
import userEvent from "@testing-library/user-event"
import { afterEach, expect, it, vi } from "vitest"

import { SDKProvider } from "../context/sdk"
import { Toast, toaster } from "../ui/components/toast"
import { renderForm as render } from "../ui/form-query.test-support"
import { InstallationProvider } from "./model"
import { InstallationPolicyPage } from "./policy-route"

function mount(policy: object = {}) {
  const base = ByMorning.make({ baseUrl: "http://localhost" })
  const update = vi.fn().mockImplementation(async (policy: unknown) => policy)
  vi.spyOn(ByMorning, "make").mockReturnValue({
    ...base,
    installation: {
      ...base.installation,
      self: vi.fn().mockResolvedValue({ admin: true }),
      policy: { ...base.installation.policy, get: vi.fn().mockResolvedValue(policy), update },
    },
  })
  render(() => (
    <SDKProvider>
      <InstallationProvider>
        <InstallationPolicyPage />
      </InstallationProvider>
      <Toast.Region />
    </SDKProvider>
  ))
  return { update }
}

afterEach(() => {
  cleanup()
  toaster.dismiss()
  vi.restoreAllMocks()
})

it("keeps Save policy disabled until something changes", async () => {
  const { update } = mount()
  const save = await screen.findByRole("button", { name: "Save policy" })
  expect(save).toBeDisabled()

  await userEvent.type(screen.getByRole("textbox", { name: "Invitation domains" }), "example.com")
  expect(save).toBeEnabled()
  await userEvent.click(save)
  expect(update).toHaveBeenCalledOnce()
  expect(await screen.findByRole("button", { name: "Save policy" })).toBeDisabled()
})

it("rejects an invalid invitation domain before saving", async () => {
  const { update } = mount()
  await userEvent.type(await screen.findByRole("textbox", { name: "Invitation domains" }), "not a domain!!")

  expect(await screen.findByRole("alert")).toHaveTextContent("is not a valid email domain")
  expect(screen.getByRole("button", { name: "Save policy" })).toBeDisabled()
  expect(update).not.toHaveBeenCalled()
})

it("warns that an empty plugin allowlist blocks every plugin", async () => {
  mount()
  const plugins = within(await screen.findByRole("radiogroup", { name: "Plugins" }))
  await userEvent.click(plugins.getByRole("radio", { name: /Allowlist/ }))

  expect(await screen.findByRole("alert")).toHaveTextContent("An empty allowlist blocks every Plugin")
  await userEvent.type(screen.getByRole("textbox", { name: "Plugin allowlist" }), "@bymorning/plugin-share")
  expect(screen.queryByRole("alert")).not.toBeInTheDocument()
})

it("saves a web search provider allowlist", async () => {
  const { update } = mount()
  const websearch = within(await screen.findByRole("radiogroup", { name: "Web search" }))
  await userEvent.click(websearch.getByRole("radio", { name: /Allowlist/ }))
  expect(await screen.findByRole("alert")).toHaveTextContent("An empty allowlist disables web search")

  await userEvent.type(screen.getByRole("textbox", { name: "Web search provider allowlist" }), "exa, tavily")
  expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole("button", { name: "Save policy" }))
  expect(update).toHaveBeenCalledWith(expect.objectContaining({ websearch: { allow: ["exa", "tavily"] } }))
})

it("keeps a loaded web search allowlist when another setting is saved", async () => {
  const { update } = mount({ websearch: { allow: ["exa"] } })
  expect(await screen.findByRole("textbox", { name: "Web search provider allowlist" })).toHaveValue("exa")

  await userEvent.type(screen.getByRole("textbox", { name: "Invitation domains" }), "example.com")
  await userEvent.click(screen.getByRole("button", { name: "Save policy" }))
  expect(update).toHaveBeenCalledWith(expect.objectContaining({ websearch: { allow: ["exa"] } }))
})
