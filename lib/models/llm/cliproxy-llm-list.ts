import { LLM } from "@/types"

const CLIPROXY_PLATFORM_LINK = "http://localhost:8317"

// CLI Proxy supports multiple model providers through proxy
// Full model list from https://help.router-for.me/introduction/what-is-cliproxyapi.html

// Gemini Models (from actual CLI Proxy API)
const CLIProxyGemini3ProPreview: LLM = {
  modelId: "cliproxy-gemini-3-pro-preview",
  modelName: "Gemini 3 Pro Preview (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "gemini-3-pro-preview",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: true
}

const CLIProxyGemini3FlashPreview: LLM = {
  modelId: "cliproxy-gemini-3-flash-preview",
  modelName: "Gemini 3 Flash Preview (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "gemini-3-flash-preview",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: true
}

const CLIProxyGemini25Pro: LLM = {
  modelId: "cliproxy-gemini-2.5-pro",
  modelName: "Gemini 2.5 Pro (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "gemini-2.5-pro",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: true
}

const CLIProxyGemini25Flash: LLM = {
  modelId: "cliproxy-gemini-2.5-flash",
  modelName: "Gemini 2.5 Flash (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "gemini-2.5-flash",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: true
}

const CLIProxyGemini25FlashLite: LLM = {
  modelId: "cliproxy-gemini-2.5-flash-lite",
  modelName: "Gemini 2.5 Flash Lite (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "gemini-2.5-flash-lite",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: true
}

// GPT Models
const CLIProxyGPT5: LLM = {
  modelId: "cliproxy-gpt-5",
  modelName: "GPT-5 (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "gpt-5",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: true
}

const CLIProxyGPT5Codex: LLM = {
  modelId: "cliproxy-gpt-5-codex",
  modelName: "GPT-5 Codex (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "gpt-5-codex",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: false
}

// Claude Models
const CLIProxyClaude4Opus: LLM = {
  modelId: "cliproxy-claude-opus-4-1-20250805",
  modelName: "Claude Opus 4.1 (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "claude-opus-4-1-20250805",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: true
}

const CLIProxyClaude4Sonnet: LLM = {
  modelId: "cliproxy-claude-sonnet-4-20250514",
  modelName: "Claude Sonnet 4 (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "claude-sonnet-4-20250514",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: true
}

const CLIProxyClaude37Sonnet: LLM = {
  modelId: "cliproxy-claude-3-7-sonnet-20250219",
  modelName: "Claude 3.7 Sonnet (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "claude-3-7-sonnet-20250219",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: true
}

const CLIProxyClaude35Haiku: LLM = {
  modelId: "cliproxy-claude-3-5-haiku-20241022",
  modelName: "Claude 3.5 Haiku (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "claude-3-5-haiku-20241022",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: true
}

// Qwen Models
const CLIProxyQwen3CoderPlus: LLM = {
  modelId: "cliproxy-qwen3-coder-plus",
  modelName: "Qwen3 Coder Plus (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "qwen3-coder-plus",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: false
}

const CLIProxyQwen3Max: LLM = {
  modelId: "cliproxy-qwen3-max",
  modelName: "Qwen3 Max (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "qwen3-max",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: false
}

// DeepSeek Models
const CLIProxyDeepSeekV3: LLM = {
  modelId: "cliproxy-deepseek-v3",
  modelName: "DeepSeek V3 (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "deepseek-v3",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: false
}

const CLIProxyDeepSeekR1: LLM = {
  modelId: "cliproxy-deepseek-r1",
  modelName: "DeepSeek R1 (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "deepseek-r1",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: false
}

// Kimi
const CLIProxyKimiK2: LLM = {
  modelId: "cliproxy-kimi-k2",
  modelName: "Kimi K2 (CLI Proxy)",
  provider: "cliproxy",
  hostedId: "kimi-k2",
  platformLink: CLIPROXY_PLATFORM_LINK,
  imageInput: false
}

export const CLIPROXY_LLM_LIST: LLM[] = [
  // Gemini models (only models available in CLI Proxy)
  CLIProxyGemini25Pro,
  CLIProxyGemini25Flash,
  CLIProxyGemini25FlashLite,
  CLIProxyGemini3ProPreview,
  CLIProxyGemini3FlashPreview,

  // GPT models
  CLIProxyGPT5,
  CLIProxyGPT5Codex,

  // Claude models
  CLIProxyClaude4Opus,
  CLIProxyClaude4Sonnet,
  CLIProxyClaude37Sonnet,
  CLIProxyClaude35Haiku,

  // Other models
  CLIProxyQwen3CoderPlus,
  CLIProxyQwen3Max,
  CLIProxyDeepSeekV3,
  CLIProxyDeepSeekR1,
  CLIProxyKimiK2
]
