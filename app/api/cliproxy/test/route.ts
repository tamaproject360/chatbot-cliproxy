import { NextResponse } from "next/server"

export async function POST() {
  try {
    const cliproxyBaseUrl =
      process.env.CLIPROXY_BASE_URL || "http://localhost:8317/v1"
    const cliproxyApiKey = process.env.CLIPROXY_API_KEY

    if (!cliproxyApiKey) {
      return NextResponse.json(
        {
          success: false,
          message: "CLI Proxy API key not configured in .env.local"
        },
        { status: 400 }
      )
    }

    console.log("Testing CLI Proxy connection:")
    console.log("- Base URL:", cliproxyBaseUrl)
    console.log(
      "- API Key (first 10 chars):",
      cliproxyApiKey.substring(0, 10) + "..."
    )

    // Test with /v1/models endpoint (standard OpenAI-compatible endpoint)
    const testUrl = `${cliproxyBaseUrl}/models`
    console.log("- Test URL:", testUrl)

    const response = await fetch(testUrl, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${cliproxyApiKey}`,
        "Content-Type": "application/json"
      }
    })

    console.log("- Response status:", response.status)

    if (!response.ok) {
      const errorText = await response.text().catch(() => "")
      console.error("- Error response:", errorText)

      return NextResponse.json(
        {
          success: false,
          message: `Connection failed (status ${response.status}). Please check:\n1. CLI Proxy is running at ${cliproxyBaseUrl}\n2. API key is correct in .env.local (CLIPROXY_API_KEY=${cliproxyApiKey})\n3. Check CLI Proxy API Keys page`
        },
        { status: 401 }
      )
    }

    const data = await response.json()
    console.log("- Success! Available models:", data)

    // Get available models
    const models = data.data || []
    const modelList = models.map((m: any) => m.id).join(", ")

    // Also try to get auth files from management API
    let authFiles: any[] = []
    try {
      const managementUrl = cliproxyBaseUrl.replace("/v1", "/v0/management")

      // Try to get management key from environment or use API key
      const managementKey =
        process.env.CLIPROXY_MANAGEMENT_KEY || cliproxyApiKey

      const authResponse = await fetch(`${managementUrl}/auth-files`, {
        method: "GET",
        headers: {
          "X-Management-Key": managementKey,
          "Content-Type": "application/json"
        }
      })

      if (authResponse.ok) {
        authFiles = await authResponse.json()
        console.log("- Auth files retrieved:", authFiles)
      }
    } catch (err) {
      console.log(
        "- Could not retrieve auth files (management API might need separate key)"
      )
    }

    return NextResponse.json({
      success: true,
      message: `Connected to CLI Proxy successfully! Found ${models.length} model(s)${modelList ? `: ${modelList}` : ""}`,
      authFiles:
        authFiles.length > 0
          ? authFiles.map((auth: any) => ({
              provider: auth.provider || "Unknown",
              email: auth.email || auth.account || "N/A",
              account: auth.account || auth.email || "N/A",
              status: auth.status || "active"
            }))
          : undefined
    })
  } catch (error) {
    console.error("CLI Proxy test error:", error)
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to connect to CLI Proxy. Make sure CLI Proxy is running at http://localhost:8317"
      },
      { status: 500 }
    )
  }
}
