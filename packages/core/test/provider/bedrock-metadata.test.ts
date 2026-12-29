import { ServiceAccount } from "@bymorning/schema/service-account"
import { User } from "@bymorning/schema/user"
import { describe, expect, it } from "vitest"
import { BedrockMetadata } from "../../src/provider/bedrock-metadata.js"

const userID = User.ID.create()
const serviceAccountID = ServiceAccount.ID.create()

describe("BedrockMetadata.make", () => {
  it("names the request, Workspace, member, email and Session", () => {
    expect(
      BedrockMetadata.make({
        requestID: "6f1c2b8e-4d3a-4c55-9f0e-2a7b1c9d8e01",
        workspaceID: "wrk_1",
        principal: { type: "user", userID },
        email: "first.last+ai@example.com",
        sessionID: "ses_1",
      }),
    ).toEqual({
      bymorning_request_id: "6f1c2b8e-4d3a-4c55-9f0e-2a7b1c9d8e01",
      bymorning_workspace: "wrk_1",
      bymorning_principal: `user:${userID}`,
      bymorning_email: "first.last+ai@example.com",
      bymorning_session: "ses_1",
    })
  })

  it("gives a Service Account no email, even if one is supplied", () => {
    expect(
      BedrockMetadata.make({
        requestID: "request",
        workspaceID: "wrk_1",
        principal: { type: "service_account", serviceAccountID },
        email: "owner@example.com",
      }),
    ).toEqual({
      bymorning_request_id: "request",
      bymorning_workspace: "wrk_1",
      bymorning_principal: `service_account:${serviceAccountID}`,
    })
  })

  it("leaves out an email Bedrock would refuse, instead of altering it", () => {
    for (const email of ["o'brien@example.com", "jörg@example.com", `${"a".repeat(245)}@example.com`])
      expect(
        BedrockMetadata.make({
          requestID: "request",
          workspaceID: "wrk_1",
          principal: { type: "user", userID },
          email,
        }),
      ).not.toHaveProperty("bymorning_email")
  })
})
