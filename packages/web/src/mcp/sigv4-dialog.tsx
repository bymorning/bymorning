import type { ByMorningClient } from "@bymorning/client"
import type { Integration } from "@bymorning/schema/integration"
import type { Workspace } from "@bymorning/schema/workspace"

import type { useDialog } from "../context/dialog"
import { IntegrationDialog } from "../integration/dialog/dialog"

/**
 * Open the AWS credential form of an AWS SigV4 server's Integration. A
 * Workspace administrator may store the shared credential; a member stores
 * their own. The dialog reconnects the server once one is stored, so its
 * status shows whether the signature is accepted.
 */
export async function openSigV4Dialog(input: {
  readonly dialog: ReturnType<typeof useDialog>
  readonly client: ByMorningClient
  readonly workspace: Workspace.ID
  readonly integrationID: Integration.ID
  readonly onComplete: () => void
}) {
  const info = await input.client.integration.get({ integrationID: input.integrationID, workspace: input.workspace })
  if (info === undefined) throw new Error("The server's AWS integration is unavailable")
  input.dialog.show(() => (
    <IntegrationDialog
      initialIntegration={info}
      onChange={(reason) => {
        if (reason === "connect") input.onComplete()
      }}
    />
  ))
}
