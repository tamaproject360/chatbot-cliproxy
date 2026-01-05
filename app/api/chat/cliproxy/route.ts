import { CHAT_SETTING_LIMITS } from "@/lib/chat-setting-limits"
import { checkApiKey, getServerProfile } from "@/lib/server/server-chat-helpers"
import { ChatSettings } from "@/types"
import { OpenAIStream, StreamingTextResponse } from "ai"
import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

export const runtime = "edge"

export async function POST(request: NextRequest) {
  const json = await request.json()
  const { chatSettings, messages } = json as {
    chatSettings: ChatSettings
    messages: any[]
  }

  try {
    const profile = await getServerProfile()

    checkApiKey(profile.cliproxy_api_key, "CLI Proxy")

    // Strip "cliproxy-" prefix from model ID as CLI Proxy doesn't use it
    const actualModelId = chatSettings.model.replace(/^cliproxy-/, "")

    // CLI Proxy uses OpenAI-compatible API
    const cliproxy = new OpenAI({
      apiKey: profile.cliproxy_api_key || "",
      baseURL: process.env.CLIPROXY_BASE_URL || "http://localhost:8317/v1"
    })

    const response = await cliproxy.chat.completions.create({
      model: actualModelId,
      messages:
        messages as OpenAI.Chat.Completions.ChatCompletionMessageParam[],
      temperature: chatSettings.temperature,
      max_tokens:
        CHAT_SETTING_LIMITS[chatSettings.model]?.MAX_TOKEN_OUTPUT_LENGTH ||
        4096,
      stream: true
    })

    const stream = OpenAIStream(response)

    return new StreamingTextResponse(stream)
  } catch (error: any) {
    let errorMessage = error.message || "An unexpected error occurred"
    const errorCode = error.status || 500

    if (errorMessage.toLowerCase().includes("api key not found")) {
      errorMessage =
        "CLI Proxy API Key not found. Please set it in your profile settings."
    } else if (errorMessage.toLowerCase().includes("incorrect api key")) {
      errorMessage =
        "CLI Proxy API Key is incorrect. Please fix it in your profile settings."
    }

    return new NextResponse(JSON.stringify({ message: errorMessage }), {
      status: errorCode
    })
  }
}
