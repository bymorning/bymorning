/** Isolated child: no ambient AWS identity can hide a credential-chain regression. */
import assert from "node:assert/strict"
import { mkdtempSync, writeFileSync } from "node:fs"
import { createServer } from "node:http"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { AwsRegion } from "@bymorning/schema/aws-region"
import { Effect } from "effect"
import { chain } from "../../src/credential.js"

// "container" serves ECS-style credentials; "web-identity" serves a fake local
// STS AssumeRoleWithWebIdentity (Kubernetes or Azure projected token, no AWS contact);
// "shared-file" rewrites a shared credentials file between calls (profiles, SSO tools).
const mode = process.env.CREDENTIAL_CHAIN_MODE ?? "container"
const webIdentityToken = "fixture-projected-service-account-token"
const roleARN = "arn:aws:iam::123456789012:role/fixture-bedrock"

await Effect.runPromise(
  Effect.gen(function* () {
    let generation = 1
    let received = 0
    const server = yield* Effect.acquireRelease(
      Effect.promise(
        () =>
          new Promise<ReturnType<typeof createServer>>((resolve) => {
            const server = createServer((request, response) => {
              received++
              if (mode === "web-identity") {
                let body = ""
                request.on("data", (chunk) => (body += chunk))
                request.on("end", () => {
                  const form = new URLSearchParams(body)
                  assert.equal(request.method, "POST")
                  assert.equal(form.get("Action"), "AssumeRoleWithWebIdentity")
                  assert.equal(form.get("RoleArn"), roleARN)
                  assert.equal(form.get("WebIdentityToken"), webIdentityToken)
                  assert.equal(request.headers.authorization, undefined)
                  response.setHeader("content-type", "text/xml")
                  response.end(
                    `<AssumeRoleWithWebIdentityResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/"><AssumeRoleWithWebIdentityResult><Credentials><AccessKeyId>metadata-${generation}</AccessKeyId><SecretAccessKey>metadata-secret</SecretAccessKey><SessionToken>token-${generation}</SessionToken><Expiration>${new Date(Date.now() + 3_600_000).toISOString()}</Expiration></Credentials><AssumedRoleUser><AssumedRoleId>AROAFIXTURE:session</AssumedRoleId><Arn>${roleARN}</Arn></AssumedRoleUser></AssumeRoleWithWebIdentityResult></AssumeRoleWithWebIdentityResponse>`,
                  )
                })
                return
              }
              response.setHeader("content-type", "application/json")
              response.end(
                JSON.stringify({
                  AccessKeyId: `metadata-${generation}`,
                  SecretAccessKey: "metadata-secret",
                  Token: `token-${generation}`,
                  Expiration: new Date(Date.now() + 3_600_000).toISOString(),
                }),
              )
            })
            server.listen(0, "127.0.0.1", () => resolve(server))
          }),
      ),
      (server) => Effect.promise(() => new Promise<void>((resolve) => server.close(() => resolve()))),
    )
    const address = server.address()
    assert(address && typeof address === "object")
    const sharedFile = join(mkdtempSync(join(tmpdir(), "credential-shared-")), "credentials")
    const writeShared = (version: number) =>
      writeFileSync(
        sharedFile,
        `[default]\naws_access_key_id = metadata-${version}\naws_secret_access_key = metadata-secret\naws_session_token = token-${version}\n`,
      )
    if (mode === "shared-file") process.env.AWS_SHARED_CREDENTIALS_FILE = sharedFile
    else if (mode === "web-identity") {
      const file = join(mkdtempSync(join(tmpdir(), "credential-web-identity-")), "token")
      writeFileSync(file, webIdentityToken)
      process.env.AWS_ENDPOINT_URL_STS = `http://127.0.0.1:${address.port}`
      process.env.AWS_ROLE_ARN = roleARN
      process.env.AWS_WEB_IDENTITY_TOKEN_FILE = file
    } else process.env.AWS_CONTAINER_CREDENTIALS_FULL_URI = `http://127.0.0.1:${address.port}/credentials`

    // Each call runs a fresh chain: a rotated credential is visible without a restart.
    for (const version of [1, 2]) {
      generation = version
      if (mode === "shared-file") writeShared(version)
      assert.deepEqual(yield* chain.resolve(AwsRegion.make("eu-west-1")), {
        accessKeyId: `metadata-${version}`,
        secretAccessKey: "metadata-secret",
        sessionToken: `token-${version}`,
      })
    }
    assert.equal(received, mode === "shared-file" ? 0 : 2)

    // With the source gone, the chain fails as UnavailableError and carries no detail.
    server.close()
    delete process.env.AWS_CONTAINER_CREDENTIALS_FULL_URI
    delete process.env.AWS_ROLE_ARN
    delete process.env.AWS_WEB_IDENTITY_TOKEN_FILE
    writeFileSync(sharedFile, "")
    const error = yield* Effect.flip(chain.resolve(AwsRegion.make("eu-west-1")))
    assert.deepEqual({ ...error }, { _tag: "AwsCredential.UnavailableError" })
    console.log("Default chain resolved refreshed credentials and failed closed")
  }).pipe(Effect.scoped),
)
