import { execFile } from "node:child_process"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"
import { expect, test } from "vitest"

for (const mode of ["container", "web-identity", "shared-file"])
  test(`the default chain reuses ${mode} credentials only while they are far from expiry`, async ({ signal }) => {
    const environment = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("AWS_")))
    const { stdout } = await promisify(execFile)(
      "bun",
      [fileURLToPath(new URL("./fixtures/credential-chain.ts", import.meta.url))],
      {
        signal,
        env: {
          ...environment,
          CREDENTIAL_CHAIN_MODE: mode,
          AWS_REGION: "eu-west-1",
          AWS_EC2_METADATA_DISABLED: "true",
          AWS_CONFIG_FILE: "/dev/null",
          AWS_SHARED_CREDENTIALS_FILE: "/dev/null",
        },
      },
    )
    expect(stdout).toContain("Default chain reused, refreshed, and failed closed")
  }, 30_000)
