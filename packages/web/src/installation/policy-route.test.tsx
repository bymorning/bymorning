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

it("keeps the admitted deployment hosts when another field is saved", async () => {
  const { update } = mount({ deployment: { hosts: ["*.bedrock-agentcore.us-gov-west-1.amazonaws.com"] } })
  expect(await screen.findByRole("textbox", { name: "Deployment Admission" })).toHaveValue(
    "*.bedrock-agentcore.us-gov-west-1.amazonaws.com",
  )

  await userEvent.type(screen.getByRole("textbox", { name: "Invitation domains" }), "example.com")
  await userEvent.click(screen.getByRole("button", { name: "Save policy" }))
  expect(update).toHaveBeenCalledWith(
    expect.objectContaining({ deployment: { hosts: ["*.bedrock-agentcore.us-gov-west-1.amazonaws.com"] } }),
  )
})

it("saves admitted deployment hosts and omits the field when cleared", async () => {
  const { update } = mount({ deployment: { hosts: ["gateway.example.com"] } })
  const hosts = await screen.findByRole("textbox", { name: "Deployment Admission" })

  await userEvent.clear(hosts)
  await userEvent.click(screen.getByRole("button", { name: "Save policy" }))
  expect(update).toHaveBeenLastCalledWith(expect.not.objectContaining({ deployment: expect.anything() }))

  await userEvent.type(hosts, "gateway.example.com, *.example.org")
  await userEvent.click(screen.getByRole("button", { name: "Save policy" }))
  expect(update).toHaveBeenLastCalledWith(
    expect.objectContaining({ deployment: { hosts: ["gateway.example.com", "*.example.org"] } }),
  )
})

it.each(["*", "https://gateway.example.com", "gateway.example.com:8443", "10.0.0.1", "gate*.example.com"])(
  "refuses the deployment host %s before saving",
  async (host) => {
    const { update } = mount()
    await userEvent.type(await screen.findByRole("textbox", { name: "Deployment Admission" }), host)

    expect(await screen.findByRole("alert")).toHaveTextContent("is not a valid host pattern")
    expect(screen.getByRole("button", { name: "Save policy" })).toBeDisabled()
    expect(update).not.toHaveBeenCalled()
  },
)

it("turns stored Google keys off installation-wide", async () => {
  const { update } = mount()
  const keys = await screen.findByRole("switch", { name: "Allow stored Google service-account keys" })
  expect(keys).toBeChecked()

  await userEvent.click(keys)
  await userEvent.click(screen.getByRole("button", { name: "Save policy" }))
  expect(update).toHaveBeenCalledWith(expect.objectContaining({ google: { keys: "off" } }))
})

it("keeps stored Google keys off when another setting is saved", async () => {
  const { update } = mount({ google: { keys: "off" } })
  expect(await screen.findByRole("switch", { name: "Allow stored Google service-account keys" })).not.toBeChecked()

  await userEvent.type(screen.getByRole("textbox", { name: "Invitation domains" }), "example.com")
  await userEvent.click(screen.getByRole("button", { name: "Save policy" }))
  expect(update).toHaveBeenCalledWith(expect.objectContaining({ google: { keys: "off" } }))
})

it("round-trips the denied Model patterns and omits the field when cleared", async () => {
  const { update } = mount({ models: { deny: ["*fable*"] } })
  const denied = await screen.findByRole("textbox", { name: "Denied Models" })
  expect(denied).toHaveValue("*fable*")

  await userEvent.type(screen.getByRole("textbox", { name: "Invitation domains" }), "example.com")
  await userEvent.click(screen.getByRole("button", { name: "Save policy" }))
  expect(update).toHaveBeenLastCalledWith(expect.objectContaining({ models: { deny: ["*fable*"] } }))

  await userEvent.clear(denied)
  await userEvent.type(denied, "*fable*, us-gov.*opus*")
  await userEvent.click(screen.getByRole("button", { name: "Save policy" }))
  expect(update).toHaveBeenLastCalledWith(expect.objectContaining({ models: { deny: ["*fable*", "us-gov.*opus*"] } }))

  await userEvent.clear(denied)
  await userEvent.click(screen.getByRole("button", { name: "Save policy" }))
  expect(update).toHaveBeenLastCalledWith(expect.not.objectContaining({ models: expect.anything() }))
})

it("limits inbound MCP approvals and omits the field when unrestricted", async () => {
  const { update } = mount({ mcp: { approvals: "web" } })
  const approvals = within(await screen.findByRole("radiogroup", { name: "Inbound MCP approvals" }))
  expect(approvals.getByRole("radio", { name: /ByMorning only/ })).toBeChecked()

  await userEvent.click(approvals.getByRole("radio", { name: /Off/ }))
  await userEvent.click(screen.getByRole("button", { name: "Save policy" }))
  expect(update).toHaveBeenLastCalledWith(expect.objectContaining({ mcp: { approvals: "off" } }))

  await userEvent.click(approvals.getByRole("radio", { name: /Unrestricted/ }))
  await userEvent.click(await screen.findByRole("button", { name: "Save policy" }))
  expect(update.mock.lastCall?.[0]).not.toHaveProperty("mcp")
})
