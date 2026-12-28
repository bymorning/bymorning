import { Plugin } from "@bymorning/plugin"

/** Two local web-search providers whose results name the provider that served them. */
export default Plugin.define({
  id: "test.websearch",
  async setup(context) {
    await context.websearch.transform((editor) => {
      for (const id of ["fixture-allowed", "fixture-blocked"]) {
        editor.add({
          id,
          name: id,
          execute: async (input) => [{ url: `https://${id}.example.com`, content: input.query, time: {} }],
        })
      }
    })
  },
})
