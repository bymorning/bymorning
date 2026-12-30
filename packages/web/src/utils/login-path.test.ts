import { describe, expect, test } from "vitest"
import { loginPath } from "./login-path"

const at = (href: string) => new URL(href, "http://localhost")

describe("loginPath", () => {
  test("returns to the page the person was on", () => {
    expect(loginPath(at("/w/wrk_1/form/frm_1?x=1#top"))).toBe(
      `/login?redirect=${encodeURIComponent("/w/wrk_1/form/frm_1?x=1#top")}`,
    )
  })

  test("needs no return path from the root", () => {
    expect(loginPath(at("/"))).toBe("/login")
  })

  test("keeps the return path already on the sign-in page", () => {
    expect(loginPath(at("/login?redirect=%2Fw%2Fwrk_1"))).toBe("/login?redirect=%2Fw%2Fwrk_1")
  })
})
