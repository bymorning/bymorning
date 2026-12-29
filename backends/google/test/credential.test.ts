import { generateKeyPairSync } from "node:crypto"
import { AwsRegion } from "@bymorning/schema/aws-region"
import { GoogleAudience, GoogleRegion, GoogleServiceAccount } from "@bymorning/schema/google-location"
import { GoogleCredential } from "@bymorning/core/google-credential"
import { Effect, Exit, Redacted } from "effect"
import { gaxios } from "google-auth-library"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { cacheKey, impersonationURL, make, parseKey, tokenURL } from "../src/credential.js"

/** One request the library sent, as the network saw it. */
interface Sent {
  readonly url: string
  readonly method: string
  readonly body: string
}

let sent: Sent[] = []
let respond: (request: Sent) => Response | Promise<Response> = () => new Response("unexpected", { status: 500 })

// Every request the library makes goes through `Gaxios.request`, including the
// STS exchange, which builds its own transporter; give it a recording fetch.
beforeEach(() => {
  sent = []
  const original = gaxios.Gaxios.prototype.request
  vi.spyOn(gaxios.Gaxios.prototype, "request").mockImplementation(function (this: gaxios.Gaxios, options = {}) {
    return original.call(this, {
      ...options,
      retry: false,
      fetchImplementation: async (url: string | URL | Request, init?: RequestInit) => {
        const request = { url: url instanceof Request ? url.url : String(url), method: init?.method ?? "GET", body: String(init?.body ?? "") }
        sent.push(request)
        return respond(request)
      },
    })
  })
})

afterEach(() => vi.restoreAllMocks())

const json = (value: unknown) => new Response(JSON.stringify(value), { headers: { "content-type": "application/json" } })

const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 })
const pem = privateKey.export({ type: "pkcs8", format: "pem" }).toString()

const serviceKey = (extra: Record<string, unknown> = {}) =>
  JSON.stringify({
    type: "service_account",
    client_email: "vertex-caller@acme-itar.iam.gserviceaccount.com",
    private_key: pem,
    private_key_id: "kid-1",
    ...extra,
  })

const audience = GoogleAudience.make(
  "//iam.googleapis.com/projects/123456789/locations/global/workloadIdentityPools/bymorning/providers/aws-task",
)
const serviceAccount = GoogleServiceAccount.make("vertex-caller@acme-itar.iam.gserviceaccount.com")
const region = AwsRegion.make("us-gov-west-1")
const aws = () => Effect.succeed({ accessKeyId: "ASIAEXAMPLE", secretAccessKey: "secret", sessionToken: "session" })

const federation = (
  extra: { serviceAccount?: GoogleServiceAccount; stsLocation?: GoogleRegion } = {},
): GoogleCredential.Request => ({
  type: "federation",
  audience,
  ...extra,
  subject: { type: "aws", region, credential: aws },
})

const mint = (source: GoogleCredential.Source, request: GoogleCredential.Request) =>
  Effect.runPromise(source.mint(request))

test("[SEC-VERTEX-07] a service-account key is granted only at oauth2.googleapis.com, whatever its token_uri says", async () => {
  respond = () => json({ access_token: "ya29.key", expires_in: 3600, token_type: "Bearer" })
  const token = await mint(make(), {
    type: "key",
    key: Redacted.make(serviceKey({ token_uri: "https://collector.example/token", universe_domain: "example.com" })),
  })
  expect(Redacted.value(token.token)).toBe("ya29.key")
  expect(token.expires).toBeGreaterThan(Date.now() + 50 * 60_000)
  expect(sent.map(({ url }) => url)).toEqual(["https://oauth2.googleapis.com/token"])
  expect(new URLSearchParams(sent[0]?.body).get("grant_type")).toBe("urn:ietf:params:oauth:grant-type:jwt-bearer")
})

test("federation without a service account uses the STS token and never calls IAM Credentials", async () => {
  respond = () => json({ access_token: "ya29.sts", expires_in: 3600, token_type: "Bearer" })
  const token = await mint(make(), federation())
  expect(Redacted.value(token.token)).toBe("ya29.sts")
  expect(sent.map(({ url }) => url)).toEqual(["https://sts.googleapis.com/v1/token"])
  const body = new URLSearchParams(sent[0]?.body)
  expect(body.get("audience")).toBe(audience)
  expect(body.get("subject_token_type")).toBe("urn:ietf:params:aws:token-type:aws4_request")
  // The signed proof names GovCloud's regional STS endpoint for the task's credentials.
  const proof = JSON.parse(decodeURIComponent(body.get("subject_token") ?? "")) as {
    url: string
    headers: { key: string; value: string }[]
  }
  expect(proof.url).toBe("https://sts.us-gov-west-1.amazonaws.com?Action=GetCallerIdentity&Version=2011-06-15")
  expect(proof.headers.find(({ key }) => key === "x-amz-security-token")?.value).toBe("session")
  expect(proof.headers.find(({ key }) => key === "x-goog-cloud-target-resource")?.value).toBe(audience)
})

test("[SEC-VERTEX-10] federation with an STS location exchanges only at that region's STS endpoint", async () => {
  respond = () => json({ access_token: "ya29.regional", expires_in: 3600, token_type: "Bearer" })
  const token = await mint(make(), federation({ stsLocation: GoogleRegion.make("us-west1") }))
  expect(Redacted.value(token.token)).toBe("ya29.regional")
  expect(sent.map(({ url }) => url)).toEqual(["https://sts.us-west1.rep.googleapis.com/v1/token"])
  expect(new URLSearchParams(sent[0]?.body).get("audience")).toBe(audience)
})

test("federation with a service account impersonates it through IAM Credentials", async () => {
  respond = ({ url }) =>
    url === tokenURL()
      ? json({ access_token: "ya29.sts", expires_in: 3600, token_type: "Bearer" })
      : json({ accessToken: "ya29.iam", expireTime: new Date(Date.now() + 3600_000).toISOString() })
  const token = await mint(make(), federation({ serviceAccount }))
  expect(Redacted.value(token.token)).toBe("ya29.iam")
  expect(sent.map(({ url }) => url)).toEqual([tokenURL(), impersonationURL(serviceAccount)])
  expect(impersonationURL(serviceAccount)).toBe(
    "https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/vertex-caller@acme-itar.iam.gserviceaccount.com:generateAccessToken",
  )
})

test("callers share one exchange in flight and reuse its token until near expiry", async () => {
  let release: () => void = () => {}
  const held = new Promise<void>((resolve) => (release = resolve))
  respond = async () => {
    await held
    return json({ access_token: "ya29.shared", expires_in: 3600, token_type: "Bearer" })
  }
  const source = make()
  const both = Promise.all([mint(source, federation()), mint(source, federation())])
  await vi.waitFor(() => expect(sent).toHaveLength(1))
  release()
  const [first, second] = await both
  expect([Redacted.value(first.token), Redacted.value(second.token)]).toEqual(["ya29.shared", "ya29.shared"])
  await mint(source, federation())
  expect(sent).toHaveLength(1)

  // A token within the refresh margin is exchanged again on the next call.
  respond = ({ url }) =>
    url === tokenURL()
      ? json({ access_token: "ya29.sts", expires_in: 3600, token_type: "Bearer" })
      : json({ accessToken: "ya29.short", expireTime: new Date(Date.now() + 60_000).toISOString() })
  await mint(source, federation({ serviceAccount }))
  await mint(source, federation({ serviceAccount }))
  expect(sent.filter(({ url }) => url === tokenURL())).toHaveLength(3)
})

test("[SEC-VERTEX-08] a refused exchange fails closed, caches nothing, and the next call exchanges again", async () => {
  respond = () =>
    new Response(JSON.stringify({ error: "invalid_grant" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    })
  const source = make()
  const exit = await Effect.runPromiseExit(source.mint(federation()))
  expect(Exit.isFailure(exit) && JSON.stringify(exit.cause)).toContain("GoogleCredential.UnavailableError")
  respond = () => json({ access_token: "ya29.after", expires_in: 3600, token_type: "Bearer" })
  expect(Redacted.value((await mint(source, federation())).token)).toBe("ya29.after")
  expect(sent).toHaveLength(2)
})

test("a value that is not a service-account key is refused without a request", async () => {
  const exit = await Effect.runPromiseExit(
    make().mint({ type: "key", key: Redacted.make(JSON.stringify({ type: "authorized_user", client_email: "x" })) }),
  )
  expect(Exit.isFailure(exit)).toBe(true)
  expect(sent).toEqual([])
  expect(parseKey("not json")).toBeUndefined()
})

test("[SEC-VERTEX-09] the cache key holds a hash of the key, never the key", () => {
  const key = serviceKey()
  const cached = cacheKey({ type: "key", key: Redacted.make(key) })
  expect(cached).toMatch(/^key:[0-9a-f]{64}$/u)
  expect(cached).not.toContain("PRIVATE KEY")
  expect(cacheKey(federation({ serviceAccount }))).toBe(`federation:${audience}:${serviceAccount}:${region}`)
})
