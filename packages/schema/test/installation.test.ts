import { Installation } from "@bymorning/schema/installation"
import { Schema } from "effect"
import { describe, expect, it } from "vitest"

const pattern = (value: string) => Schema.decodeUnknownSync(Installation.ModelPattern)(value)

describe("Model Denial", () => {
  it.each([
    ["*fable*", "us-gov.anthropic.claude-fable-5-1"],
    ["*fable*", "claude-fable-5-2"],
    ["*FABLE*", "Claude-Fable-5"],
    ["claude-fable-5-2", "claude-fable-5-2"],
    ["us-gov.*", "us-gov.anthropic.claude-sonnet-5-5"],
    ["*", "gpt-5"],
    ["ab*ba", "abba"],
    ["gpt-*-mini", "gpt-4.1-mini"],
    ["*-fable-*-1", "us.anthropic.claude-fable-5-1"],
  ])("%s denies %s", (value, apiID) => expect(Installation.matchesModel(pattern(value), apiID)).toBe(true))

  it.each([
    ["*fable*", "claude-opus-5-5"],
    // A pattern matches the whole name, so a bare name does not match its prefixed spellings.
    ["claude-fable-5-2", "us.anthropic.claude-fable-5-2"],
    ["claude-fable", "claude-fable-5-2"],
    // Only `*` is a wildcard: every other character, regular expression syntax included, is literal.
    ["gpt-5.?", "gpt-5x1"],
    ["claude-(fable|opus)", "claude-fable"],
    // The prefix and suffix may not overlap.
    ["ab*ba", "aba"],
  ])("%s leaves %s", (value, apiID) => expect(Installation.matchesModel(pattern(value), apiID)).toBe(false))

  it("matches many stars against a long name in linear time", () => {
    const apiID = "a".repeat(400)
    const started = performance.now()
    expect(Installation.matchesModel(pattern(`${"*a".repeat(199)}*b`), apiID)).toBe(false)
    expect(Installation.matchesModel(pattern(`${"*a".repeat(199)}*`), apiID)).toBe(true)
    expect(performance.now() - started).toBeLessThan(100)
  })

  it("trims patterns and refuses empty or overlong ones in the Installation Policy", () => {
    const decode = Schema.decodeUnknownOption(Installation.Policy)
    expect(decode({ models: { deny: ["  *fable*  "] } })).toEqual(
      expect.objectContaining({ value: { models: { deny: ["*fable*"] } } }),
    )
    for (const deny of [[""], ["   "], ["x".repeat(401)], "*fable*"])
      expect(decode({ models: { deny } })._tag, JSON.stringify(deny)).toBe("None")
  })
})
