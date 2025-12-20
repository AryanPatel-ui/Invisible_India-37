"use client"

import type React from "react"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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
    <div className="min-h-screen bg-background">
      {/* Newspaper masthead */}
      <div className="border-b-4 border-double border-primary bg-background">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-4 mb-2">
              <div className="h-px flex-1 bg-primary" />
              <div className="text-xs font-mono tracking-widest text-muted-foreground">EST. 2025</div>
              <div className="h-px flex-1 bg-primary" />
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-black text-foreground tracking-tight">
              THE CIVIC GAZETTE
            </h1>
            <div className="text-sm font-mono text-muted-foreground tracking-wide">
              Official Record of Public Infrastructure Issues • Government Verified
            </div>
            <div className="flex items-center justify-center gap-4 mt-2">
              <div className="h-px flex-1 bg-primary" />
              <div className="text-xs font-mono text-muted-foreground">ISSUE NO. 1 • VOLUME 1</div>
              <div className="h-px flex-1 bg-primary" />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Left side - Newspaper content */}
          <div className="space-y-8">
            {/* Lead story */}
            <div className="border-4 border-double border-primary p-6 bg-card">
              <div className="text-xs font-mono tracking-widest text-primary mb-2">BREAKING NEWS</div>
              <h2 className="text-4xl font-headline font-black text-foreground leading-tight mb-4">
                Citizens Unite to Fix Infrastructure Issues
              </h2>
              <div className="newspaper-article space-y-3 text-base text-foreground/90">
                <p>
                  A revolutionary platform enables citizens across India to report civic infrastructure problems with
                  proof and accountability. From potholes to street lights, every issue is documented and tracked until
                  resolution.
                </p>
                <p>
                  The platform has already facilitated the resolution of over 10,000 issues, with active participation
                  from 5,000+ changemakers who have collectively raised more than ₹2 Crores for community improvements.
                </p>
              </div>
            </div>

            {/* Statistics boxes */}
            <div className="grid grid-cols-3 gap-4">
              <div className="border-2 border-primary p-4 text-center bg-card">
                <div className="text-3xl font-headline font-black text-primary">10K+</div>
                <div className="text-xs font-mono uppercase tracking-wide text-muted-foreground mt-1">
                  Issues Raised
                </div>
              </div>
              <div className="border-2 border-primary p-4 text-center bg-card">
                <div className="text-3xl font-headline font-black text-primary">5K+</div>
                <div className="text-xs font-mono uppercase tracking-wide text-muted-foreground mt-1">
                  Active Citizens
                </div>
              </div>
              <div className="border-2 border-primary p-4 text-center bg-card">
                <div className="text-3xl font-headline font-black text-primary">₹2Cr+</div>
                <div className="text-xs font-mono uppercase tracking-wide text-muted-foreground mt-1">Funds Raised</div>
              </div>
            </div>

            {/* Call to action box */}
            <div className="border-4 border-primary bg-primary/5 p-6">
              <div className="text-center space-y-3">
                <div className="text-xs font-mono tracking-widest text-primary mb-2">PUBLIC NOTICE</div>
                <h3 className="text-2xl font-headline font-black text-foreground">Join the Movement</h3>
                <p className="text-sm text-foreground/80 max-w-md mx-auto">
                  Every citizen has the power to improve their community. Report issues, propose solutions, and earn
                  recognition for your contributions to society.
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Registration form */}
          <div className="lg:sticky lg:top-8">
            <div className="border-4 border-double border-primary bg-card p-6">
              <div className="text-center mb-6">
                <div className="text-xs font-mono tracking-widest text-primary mb-2">OFFICIAL REGISTRATION</div>
                <h2 className="text-2xl font-headline font-black text-foreground">Citizen Access Portal</h2>
                <p className="text-sm text-muted-foreground mt-2">Begin your journey as a civic changemaker</p>
              </div>

              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6 bg-secondary border border-primary">
                  <TabsTrigger value="login" className="font-mono text-xs tracking-wide">
                    SIGN IN
                  </TabsTrigger>
                  <TabsTrigger value="signup" className="font-mono text-xs tracking-wide">
                    REGISTER
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="login">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-email" className="font-mono text-xs tracking-wide uppercase">
                        Email Address
                      </Label>
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="citizen@example.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        className="border-2 border-primary font-body"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="login-password" className="font-mono text-xs tracking-wide uppercase">
                        Password
                      </Label>
                      <Input
                        id="login-password"
                        type="password"
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="border-2 border-primary font-body"
                        required
                      />
                    </div>
                    {error && (
                      <div className="border-2 border-destructive bg-destructive/10 p-3">
                        <p className="text-sm font-mono text-destructive">{error}</p>
                      </div>
                    )}
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-mono text-sm tracking-wide uppercase border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(30,30,30,1)]"
                    >
                      Enter Portal
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="signup">
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-name" className="font-mono text-xs tracking-wide uppercase">
                        Full Name
                      </Label>
                      <Input
                        id="signup-name"
                        type="text"
                        placeholder="Your Name"
                        value={signupName}
                        onChange={(e) => setSignupName(e.target.value)}
                        className="border-2 border-primary font-body"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-email" className="font-mono text-xs tracking-wide uppercase">
                        Email Address
                      </Label>
                      <Input
                        id="signup-email"
                        type="email"
                        placeholder="citizen@example.com"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        className="border-2 border-primary font-body"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-password" className="font-mono text-xs tracking-wide uppercase">
                        Password
                      </Label>
                      <Input
                        id="signup-password"
                        type="password"
                        placeholder="••••••••"
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        className="border-2 border-primary font-body"
                        required
                      />
                    </div>
                    {error && (
                      <div className="border-2 border-destructive bg-destructive/10 p-3">
                        <p className="text-sm font-mono text-destructive">{error}</p>
                      </div>
                    )}
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-mono text-sm tracking-wide uppercase border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(30,30,30,1)]"
                    >
                      Register as Citizen
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>

              <div className="mt-6 pt-6 border-t-2 border-dashed border-primary">
                <p className="text-xs text-center font-mono text-muted-foreground">
                  By registering, you agree to contribute to public welfare and civic improvement
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t-4 border-double border-primary mt-12 py-6 bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs font-mono text-muted-foreground tracking-wide">
            Published for the Public Good • All Issues Verified and Documented • {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  )
}
