import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    fileParallelism: false,
    server: {
      deps: {
        inline: ["@opencode/ai", "@opencode-ai/schema"],
      },
    },
  },
})
