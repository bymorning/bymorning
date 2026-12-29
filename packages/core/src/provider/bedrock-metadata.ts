/**
 * Amazon Bedrock request metadata: the ByMorning identities of one inference, which Bedrock writes
 * to the top-level `requestMetadata` field of its model invocation log record. That record names
 * the task role as the caller, so the metadata is what ties it to a member, a Service Account, a
 * Workspace and the Usage record. Converse takes it as a body field, InvokeModel as a signed
 * header. The bedrock-mantle endpoint takes none.
 */
export * as BedrockMetadata from "./bedrock-metadata.js"

import type { Principal } from "@bymorning/schema/usage"

/** The InvokeModel header that carries the metadata as a JSON object. It must be signed. */
export const header = "x-amzn-bedrock-request-metadata"

/** The identities of one inference. */
export interface Attribution {
  /** The request ID the Usage record keeps. */
  readonly requestID: string
  readonly workspaceID: string
  readonly principal: Principal
  /** The member's email; Service Accounts have none. */
  readonly email?: string | undefined
  /** The Session, for Session steps. */
  readonly sessionID?: string | undefined
}

/** Bedrock's value pattern for request metadata (alphanumerics, whitespace and `:_@$#=/+,-.`), at most 256 characters. */
const allowed = /^[a-zA-Z0-9\s:_@$#=/+,.-]{0,256}$/

/**
 * The request metadata for one inference. A value Bedrock would refuse, such as an email with
 * other characters, is left out rather than altered, so the request still goes.
 */
export const make = (attribution: Attribution): Readonly<Record<string, string>> => {
  const principal = attribution.principal
  const entries: ReadonlyArray<readonly [string, string | undefined]> = [
    ["bymorning_request_id", attribution.requestID],
    ["bymorning_workspace", attribution.workspaceID],
    [
      "bymorning_principal",
      principal.type === "user" ? `user:${principal.userID}` : `service_account:${principal.serviceAccountID}`,
    ],
    ["bymorning_email", principal.type === "user" ? attribution.email : undefined],
    ["bymorning_session", attribution.sessionID],
  ]
  const metadata: Record<string, string> = {}
  for (const [key, value] of entries) if (value !== undefined && allowed.test(value)) metadata[key] = value
  return metadata
}
