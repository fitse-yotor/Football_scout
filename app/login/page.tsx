"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { setCurrentUser, roleConfig } from "@/lib/auth"
import { sampleUsers } from "@/lib/mock-data"
import { ArrowLeft } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get("redirect")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      let role: keyof typeof roleConfig = "player"

      if (email.includes("admin")) role = "admin"
      else if (email.includes("analytics")) role = "analytics"
      else if (email.includes("scout")) role = "scouting"
      else if (email.includes("manager")) role = "manager"
      else if (email.includes("agent")) role = "agent"
      else if (email.includes("media")) role = "media"

      const user = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: email.split("@")[0],
        role,
        createdAt: new Date(),
      }

      setCurrentUser(user)
      setIsLoading(false)

      const dashboardPath = redirectTo || roleConfig[role].dashboardPath
      router.push(dashboardPath)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-4">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Sign In</CardTitle>
            <CardDescription>Enter your credentials to access your dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              <p className="text-muted-foreground">
                Don't have an account?{" "}
                <Link href="/register" className="text-primary hover:underline font-semibold">
                  Register here
                </Link>
              </p>
            </div>

            <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-xs font-bold mb-3 text-primary">Sample Login Credentials:</p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center p-2 bg-background rounded">
                  <span className="font-semibold">Admin:</span>
                  <span className="text-muted-foreground">
                    {sampleUsers.admin.email} / {sampleUsers.admin.password}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-background rounded">
                  <span className="font-semibold">Analytics:</span>
                  <span className="text-muted-foreground">
                    {sampleUsers.analytics.email} / {sampleUsers.analytics.password}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-background rounded">
                  <span className="font-semibold">Scout:</span>
                  <span className="text-muted-foreground">
                    {sampleUsers.scouting.email} / {sampleUsers.scouting.password}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-background rounded">
                  <span className="font-semibold">Player:</span>
                  <span className="text-muted-foreground">
                    {sampleUsers.player.email} / {sampleUsers.player.password}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-background rounded">
                  <span className="font-semibold">Manager:</span>
                  <span className="text-muted-foreground">
                    {sampleUsers.manager.email} / {sampleUsers.manager.password}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-background rounded">
                  <span className="font-semibold">Agent:</span>
                  <span className="text-muted-foreground">
                    {sampleUsers.agent.email} / {sampleUsers.agent.password}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-background rounded">
                  <span className="font-semibold">Media:</span>
                  <span className="text-muted-foreground">
                    {sampleUsers.media.email} / {sampleUsers.media.password}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
