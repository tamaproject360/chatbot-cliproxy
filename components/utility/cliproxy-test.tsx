"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useState } from "react"

interface AuthFile {
  provider: string
  email: string
  account: string
  status: string
}

interface TestResult {
  success: boolean
  message: string
  authFiles?: AuthFile[]
}

export function CLIProxyTest() {
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState<TestResult | null>(null)

  const handleTest = async () => {
    setTesting(true)
    setTestResult(null)

    try {
      const response = await fetch("/api/cliproxy/test", {
        method: "POST"
      })

      const data = await response.json()
      setTestResult(data)
    } catch (error) {
      setTestResult({
        success: false,
        message: error instanceof Error ? error.message : "Unknown error"
      })
    } finally {
      setTesting(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">CLI Proxy Connection Test</h3>
          <p className="text-muted-foreground text-sm">
            Test your CLI Proxy connection and view connected accounts
          </p>
        </div>
        <Button onClick={handleTest} disabled={testing}>
          {testing ? "Testing..." : "Test Connection"}
        </Button>
      </div>

      {testResult && (
        <Card className="p-4">
          <div
            className={`mb-2 font-medium ${testResult.success ? "text-green-600" : "text-red-600"}`}
          >
            {testResult.success
              ? "✓ Connection Successful"
              : "✗ Connection Failed"}
          </div>
          <div className="text-muted-foreground mb-4 text-sm">
            {testResult.message}
          </div>

          {testResult.success &&
            testResult.authFiles &&
            testResult.authFiles.length > 0 && (
              <div>
                <h4 className="mb-2 font-medium">Connected Accounts:</h4>
                <div className="space-y-2">
                  {testResult.authFiles.map((auth, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-md border p-3"
                    >
                      <div className="flex-1">
                        <div className="font-medium">{auth.provider}</div>
                        <div className="text-muted-foreground text-sm">
                          {auth.email || auth.account}
                        </div>
                      </div>
                      <div
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          auth.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {auth.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </Card>
      )}
    </div>
  )
}
