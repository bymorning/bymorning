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
  ])("%s denies %s", (value, apiID) => expect(Installation.matchesModel(pattern(value), apiID)).toBe(true))

  it.each([
    ["*fable*", "claude-opus-5-5"],
    // A pattern matches the whole name, so a bare name does not match its prefixed spellings.
    ["claude-fable-5-2", "us.anthropic.claude-fable-5-2"],
    ["claude-fable", "claude-fable-5-2"],
    // Only `*` is a wildcard: every other character, regular expression syntax included, is literal.
    ["gpt-5.?", "gpt-5x1"],
    ["claude-(fable|opus)", "claude-fable"],
  ])("%s leaves %s", (value, apiID) => expect(Installation.matchesModel(pattern(value), apiID)).toBe(false))

  it("trims patterns and refuses empty or overlong ones in the Installation Policy", () => {
    const decode = Schema.decodeUnknownOption(Installation.Policy)
    expect(decode({ models: { deny: ["  *fable*  "] } })).toEqual(
      expect.objectContaining({ value: { models: { deny: ["*fable*"] } } }),
    )
    for (const deny of [[""], ["   "], ["x".repeat(401)], "*fable*"])
      expect(decode({ models: { deny } })._tag, JSON.stringify(deny)).toBe("None")
  })
})
