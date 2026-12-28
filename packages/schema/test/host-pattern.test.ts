import { AwsRegion } from "@bymorning/schema/aws-region"
import { ConfigMCP } from "@bymorning/schema/config/mcp"
import { HostPattern, matchesHost } from "@bymorning/schema/host-pattern"
import { Installation } from "@bymorning/schema/installation"
import { Schema } from "effect"
import { describe, expect, it } from "vitest"

const gateways = HostPattern.make("*.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com")

describe("HostPattern", () => {
  const accepts = Schema.is(HostPattern)

  it.each(["api.example.com", "*.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com", "*.amazonaws.com", "a-1.b2.io"])(
    "accepts the DNS name or one-label wildcard %s",
    (value) => expect(accepts(value)).toBe(true),
  )

  it.each([
    "*",
    "*.com",
    "localhost",
    "API.example.com",
    "*.*.example.com",
    "a.*.example.com",
    "*example.com",
    "api.example.com:443",
    "https://api.example.com",
    "api.example.com/mcp",
    "10.0.0.1",
    "[::1]",
    "-api.example.com",
    "api-.example.com",
    "api..example.com",
    "api.example.com.",
    `${"a".repeat(63)}.${"b".repeat(63)}.${"c".repeat(63)}.${"d".repeat(63)}.com`,
  ])("refuses %s", (value) => expect(accepts(value)).toBe(false))

  it("matches a wildcard against exactly one label", () => {
    expect(matchesHost(gateways, "abc-123.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com")).toBe(true)
    expect(matchesHost(gateways, "a.b.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com")).toBe(false)
    expect(matchesHost(gateways, "gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com")).toBe(false)
    expect(matchesHost(gateways, "abcgateway.bedrock-agentcore.us-gov-west-1.amazonaws.com")).toBe(false)
    expect(matchesHost(gateways, "abc.gateway.bedrock-agentcore.us-gov-east-1.amazonaws.com")).toBe(false)
  })

  it("matches an exact name only itself", () => {
    const exact = HostPattern.make("api.example.com")
    expect(matchesHost(exact, "api.example.com")).toBe(true)
    expect(matchesHost(exact, "x.api.example.com")).toBe(false)
    expect(matchesHost(exact, "api.example.com.evil.test")).toBe(false)
  })
})

describe("Deployment Admission", () => {
  const policy: Installation.Policy = { deployment: { hosts: [gateways] } }
  const host = "abc-123.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com"

  it("admits an HTTPS URL on the default port whose hostname matches", () => {
    expect(Installation.admitsDeployment(policy, new URL(`https://${host}/mcp`))).toBe(true)
    expect(Installation.admitsDeployment(policy, new URL(`https://${host}:443/mcp`))).toBe(true)
  })

  it("admits nothing by default, over plain HTTP, or on another port", () => {
    expect(Installation.admitsDeployment({}, new URL(`https://${host}/mcp`))).toBe(false)
    expect(Installation.admitsDeployment(policy, new URL(`http://${host}/mcp`))).toBe(false)
    expect(Installation.admitsDeployment(policy, new URL(`https://${host}:8443/mcp`))).toBe(false)
  })

  it("decodes as part of the Installation Policy and refuses an invalid pattern", () => {
    const decode = Schema.decodeUnknownSync(Installation.Policy)
    expect(decode({ deployment: { hosts: ["*.example.com"] } })).toEqual({ deployment: { hosts: ["*.example.com"] } })
    expect(() => decode({ deployment: { hosts: ["*"] } })).toThrow()
  })
})

describe("SigV4 region", () => {
  const service = "bedrock-agentcore"

  it("prefers the configured region", () => {
    const region = AwsRegion.make("us-gov-east-1")
    expect(ConfigMCP.sigv4Region(`https://a.gateway.${service}.us-gov-west-1.amazonaws.com/mcp`, { service, region })).toBe(region)
  })

  it("infers the one hostname label that is an AWS Region", () => {
    expect(ConfigMCP.sigv4Region(`https://a.gateway.${service}.us-gov-west-1.amazonaws.com/mcp`, { service })).toBe(
      "us-gov-west-1",
    )
    expect(ConfigMCP.sigv4Region("https://abc.lambda-url.eu-west-1.on.aws/", { service: "lambda" })).toBe("eu-west-1")
  })

  it("infers nothing when no label or more than one label is an AWS Region", () => {
    expect(ConfigMCP.sigv4Region("https://api.example.com/mcp", { service })).toBeUndefined()
    expect(ConfigMCP.sigv4Region(`https://my-gw-1.gateway.${service}.us-gov-west-1.amazonaws.com/mcp`, { service })).toBeUndefined()
  })
})
