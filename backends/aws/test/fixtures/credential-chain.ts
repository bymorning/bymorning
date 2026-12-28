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
    // Inside the source's 5-minute refresh margin first, then a normal hour.
    let lifetime = 2 * 60_000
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
                    `<AssumeRoleWithWebIdentityResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/"><AssumeRoleWithWebIdentityResult><Credentials><AccessKeyId>metadata-${generation}</AccessKeyId><SecretAccessKey>metadata-secret</SecretAccessKey><SessionToken>token-${generation}</SessionToken><Expiration>${new Date(Date.now() + lifetime).toISOString()}</Expiration></Credentials><AssumedRoleUser><AssumedRoleId>AROAFIXTURE:session</AssumedRoleId><Arn>${roleARN}</Arn></AssumedRoleUser></AssumeRoleWithWebIdentityResult></AssumeRoleWithWebIdentityResponse>`,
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
                  Expiration: new Date(Date.now() + lifetime).toISOString(),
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
    const sharedCredentials = (version: number) =>
      `[default]\naws_access_key_id = metadata-${version}\naws_secret_access_key = metadata-secret\naws_session_token = token-${version}\n`
    const tokenFile = join(mkdtempSync(join(tmpdir(), "credential-web-identity-")), "token")
    writeFileSync(tokenFile, webIdentityToken)
    if (mode === "shared-file") process.env.AWS_SHARED_CREDENTIALS_FILE = sharedFile
    process.env.AWS_ENDPOINT_URL_STS = `http://127.0.0.1:${address.port}`

    const resolve = chain.resolve(AwsRegion.make("eu-west-1"))
    const issued = (version: number) => ({
      accessKeyId: `metadata-${version}`,
      secretAccessKey: "metadata-secret",
      sessionToken: `token-${version}`,
    })
    const setSource = (version: number | undefined) => {
      for (const name of ["AWS_CONTAINER_CREDENTIALS_FULL_URI", "AWS_ROLE_ARN", "AWS_WEB_IDENTITY_TOKEN_FILE"])
        delete process.env[name]
      if (mode === "shared-file") return writeFileSync(sharedFile, version === undefined ? "" : sharedCredentials(version))
      if (version === undefined) return
      generation = version
      if (mode === "web-identity") {
        process.env.AWS_ROLE_ARN = roleARN
        process.env.AWS_WEB_IDENTITY_TOKEN_FILE = tokenFile
      } else process.env.AWS_CONTAINER_CREDENTIALS_FULL_URI = `http://127.0.0.1:${address.port}/credentials`
    }
    // Shared files carry no expiration, so every call reads the file again.
    const requests = (expiring: number) => (mode === "shared-file" ? 0 : expiring)

    // Concurrent first calls share one chain run.
    setSource(1)
    assert.deepEqual(yield* Effect.all([resolve, resolve], { concurrency: "unbounded" }), [issued(1), issued(1)])
    assert.equal(received, requests(1))

    // A credential near expiry is refreshed, not served; with the source gone the refresh fails closed.
    setSource(undefined)
    const error = yield* Effect.flip(resolve)
    assert.deepEqual({ ...error }, { _tag: "AwsCredential.UnavailableError" })

    // The source is back and the cached credential is still near expiry: the next call fetches the rotated one.
    lifetime = 3_600_000
    setSource(2)
    assert.deepEqual(yield* resolve, issued(2))
    assert.equal(received, requests(2))

    // Well inside its lifetime, the credential is reused without asking the source. A shared file is read again.
    setSource(3)
    assert.deepEqual(yield* resolve, issued(mode === "shared-file" ? 3 : 2))
    assert.equal(received, requests(2))
    console.log("Default chain reused, refreshed, and failed closed")
  }).pipe(Effect.scoped),
)
