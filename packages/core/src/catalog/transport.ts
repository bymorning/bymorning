import type { ProviderPackage } from "@opencode/ai/route"
import {
  Anthropic,
  Bedrock,
  Cerebras,
  Compatible,
  Deepinfra,
  Google,
  GoogleVertex,
  Groq,
  Mantle,
  Mistral,
  OpenAI,
  Openrouter,
  Togetherai,
  Xai,
} from "./packages.js"

/** Native packages admitted by the bundled catalog. */
export const packages = {
  "@opencode/ai/providers/groq": Groq,
  "@opencode/ai/providers/cerebras": Cerebras,
  "@opencode/ai/providers/deepinfra": Deepinfra,
  "@opencode/ai/providers/togetherai": Togetherai,
  "@opencode/ai/providers/mistral": Mistral,
  "@opencode/ai/providers/openrouter": Openrouter,
  "@opencode/ai/providers/xai": Xai,
  "@opencode/ai/providers/openai/responses": OpenAI,
  "@opencode/ai/providers/anthropic": Anthropic,
  "@opencode/ai/providers/google": Google,
  "@opencode/ai/providers/google-vertex/gemini": GoogleVertex,
  "@opencode/ai/providers/openai-compatible": {
    model: (modelID: string, settings: { readonly baseURL?: string }) => {
      if (settings.baseURL === undefined) throw new Error("Compatible provider requires baseURL")
      return Compatible.model(modelID, { ...settings, baseURL: settings.baseURL })
    },
  },
  "@opencode/ai/providers/amazon-bedrock": Bedrock,
  "@opencode/ai/providers/amazon-bedrock/mantle": Mantle,
} as Readonly<Record<string, ProviderPackage.Definition>>
