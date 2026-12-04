import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    server: {
      deps: {
        inline: ["@opencode/ai", "@opencode-ai/schema"],
      },
    },
  },
})
