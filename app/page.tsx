"use client"

import type React from "react"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Users, TrendingUp, Sparkles } from "lucide-react"

export default function HomePage() {
  const { user, login, signup, isLoading } = useAuth()
  const router = useRouter()
  const [loginEmail, setLoginEmail] = useState("")
  const [loginPassword, setLoginPassword] = useState("")
  const [signupEmail, setSignupEmail] = useState("")
  const [signupPassword, setSignupPassword] = useState("")
  const [signupName, setSignupName] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    if (!isLoading && user) {
      router.push("/impact")
    }
  }, [user, isLoading, router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const success = await login(loginEmail, loginPassword)
    if (!success) {
      setError("Invalid email or password")
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const success = await signup(signupEmail, signupPassword, signupName)
    if (!success) {
      setError("Email already exists")
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F6F0D7] flex items-center justify-center">
        <div className="animate-pulse text-[#3D4A2C] text-lg">Loading...</div>
      </div>
    )
  }

  if (user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F6F0D7] via-[#E8DFC4] to-[#C5D89D]">
      <div className="container mx-auto px-4 py-8 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left side - Hero content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 rounded-full text-sm font-medium text-[#3D4A2C] backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-[#C5D89D]" />
                Join the movement
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-[#3D4A2C] leading-tight text-balance">
                Make a Real Impact on Society
              </h1>

              <p className="text-lg lg:text-xl text-[#5A6B4A] leading-relaxed text-pretty">
                Join a community of changemakers raising issues, contributing solutions, and earning rewards for making
                the world a better place.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center p-6 bg-white/60 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-[#C5D89D] rounded-full flex items-center justify-center mb-3">
                  <Heart className="w-6 h-6 text-[#3D4A2C]" />
                </div>
                <div className="text-2xl font-bold text-[#3D4A2C]">10K+</div>
                <div className="text-sm text-[#5A6B4A]">Issues Raised</div>
              </div>

              <div className="flex flex-col items-center text-center p-6 bg-white/60 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-[#C5D89D] rounded-full flex items-center justify-center mb-3">
                  <Users className="w-6 h-6 text-[#3D4A2C]" />
                </div>
                <div className="text-2xl font-bold text-[#3D4A2C]">5K+</div>
                <div className="text-sm text-[#5A6B4A]">Active Users</div>
              </div>

              <div className="flex flex-col items-center text-center p-6 bg-white/60 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-[#C5D89D] rounded-full flex items-center justify-center mb-3">
                  <TrendingUp className="w-6 h-6 text-[#3D4A2C]" />
                </div>
                <div className="text-2xl font-bold text-[#3D4A2C]">$2M+</div>
                <div className="text-sm text-[#5A6B4A]">Funds Raised</div>
              </div>
            </div>
          </div>

          {/* Right side - Auth forms */}
          <div className="flex justify-center lg:justify-end">
            <Card className="w-full max-w-md border-none shadow-2xl bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl text-[#3D4A2C]">Welcome to ImpactHub</CardTitle>
                <CardDescription>Start making a difference today</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="login" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="login">Login</TabsTrigger>
                    <TabsTrigger value="signup">Sign Up</TabsTrigger>
                  </TabsList>

                  <TabsContent value="login">
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="login-email">Email</Label>
                        <Input
                          id="login-email"
                          type="email"
                          placeholder="you@example.com"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="login-password">Password</Label>
                        <Input
                          id="login-password"
                          type="password"
                          placeholder="••••••••"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          required
                        />
                      </div>
                      {error && <p className="text-sm text-red-600">{error}</p>}
                      <Button
                        type="submit"
                        className="w-full bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C] font-semibold"
                      >
                        Login
                      </Button>
                    </form>
                  </TabsContent>

                  <TabsContent value="signup">
                    <form onSubmit={handleSignup} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="signup-name">Full Name</Label>
                        <Input
                          id="signup-name"
                          type="text"
                          placeholder="John Doe"
                          value={signupName}
                          onChange={(e) => setSignupName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-email">Email</Label>
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="you@example.com"
                          value={signupEmail}
                          onChange={(e) => setSignupEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-password">Password</Label>
                        <Input
                          id="signup-password"
                          type="password"
                          placeholder="••••••••"
                          value={signupPassword}
                          onChange={(e) => setSignupPassword(e.target.value)}
                          required
                        />
                      </div>
                      {error && <p className="text-sm text-red-600">{error}</p>}
                      <Button
                        type="submit"
                        className="w-full bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C] font-semibold"
                      >
                        Sign Up
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
