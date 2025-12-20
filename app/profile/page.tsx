"use client"

import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { useSearchParams } from "next/navigation"
import { NavBar } from "@/components/nav-bar"
import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Award, TrendingUp, AlertCircle, Lightbulb, Calendar, Edit, CheckCircle2, MapPin, Users } from "lucide-react"
import Image from "next/image"

export default function ProfilePage() {
  const { user: currentUser } = useAuth()
  const { issues, fundraisers } = useData()
  const searchParams = useSearchParams()

  const viewingUserId = searchParams.get("userId")
  const isOwnProfile = !viewingUserId || viewingUserId === currentUser?.id

  const getUserData = (userId: string) => {
    const mockUsers: Record<string, { name: string; email: string; level: number; points: number }> = {
      user2: { name: "Priya Sharma", email: "priya.sharma@email.com", level: 5, points: 2450 },
      user3: { name: "Rahul Deshmukh", email: "rahul.d@email.com", level: 4, points: 2180 },
      user4: { name: "Anjali Reddy", email: "anjali.reddy@email.com", level: 4, points: 1890 },
      user5: { name: "Vikram Patel", email: "vikram.p@email.com", level: 3, points: 1650 },
      user1: { name: "Meera Kapoor", email: "meera.k@email.com", level: 3, points: 1420 },
    }
    return mockUsers[userId] || currentUser
  }

  const user = isOwnProfile ? currentUser : getUserData(viewingUserId!)
  const userId = isOwnProfile ? currentUser?.id : viewingUserId

  const myIssues = issues.filter((issue) => issue.createdBy === userId)
  const myResolvedIssues = myIssues.filter((issue) => issue.status === "resolved")
  const mySolutions = issues.flatMap((issue) => issue.solutions.filter((solution) => solution.createdBy === userId))
  const myFundraisers = fundraisers.filter((f) => f.createdBy === userId)

  const totalUpvotes = myIssues.reduce((sum, issue) => sum + issue.upvotes, 0)
  const solutionUpvotes = mySolutions.reduce((sum, solution) => sum + solution.upvotes, 0)
  const totalRaised = myFundraisers.reduce((sum, f) => sum + f.raised, 0)
  const totalPeopleHelped = myResolvedIssues.reduce((sum, issue) => sum + issue.estimatedImpact, 0)

  const memberSince = new Date(Date.now() - 45 * 24 * 60 * 60 * 1000)

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <NavBar />

        <main className="max-w-6xl mx-auto px-4 py-8">
          <Card className="mb-8 border-4 border-double border-primary bg-card">
            <CardContent className="pt-8">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <Avatar className="h-28 w-28 ring-4 ring-primary shadow-xl rounded-none">
                  <AvatarFallback className="bg-primary text-primary-foreground text-4xl rounded-none font-headline">
                    {user?.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 text-center sm:text-left">
                  <h1 className="text-4xl font-headline font-black text-foreground mb-2">{user?.name}</h1>
                  <p className="text-muted-foreground mb-4 font-mono">{user?.email}</p>
                  <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                    <Badge className="bg-primary text-primary-foreground text-sm px-3 py-1 font-mono rounded-none border-2 border-foreground">
                      Level {user?.level}
                    </Badge>
                    <Badge variant="outline" className="text-sm px-3 py-1 font-mono rounded-none border-2">
                      Changemaker
                    </Badge>
                    <Badge variant="outline" className="text-sm px-3 py-1 font-mono rounded-none border-2">
                      {user?.points} Points
                    </Badge>
                  </div>
                </div>

                {isOwnProfile && (
                  <Button
                    variant="outline"
                    className="border-2 border-foreground text-foreground hover:bg-foreground hover:text-background font-mono uppercase tracking-wide bg-transparent"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="border-2 border-[#C5D89D] shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#3D4A2C]">
                  <TrendingUp className="w-6 h-6 text-[#6B8E4E]" />
                  Impact Summary
                </CardTitle>
                <CardDescription>Contributions and community impact</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center p-4 rounded-xl bg-gradient-to-r from-[#C5D89D]/20 to-[#C5D89D]/10">
                  <div className="flex items-center gap-3">
                    <Users className="w-6 h-6 text-[#6B8E4E]" />
                    <span className="text-[#3D4A2C] font-medium">People Helped</span>
                  </div>
                  <span className="text-2xl font-bold text-[#6B8E4E]">{totalPeopleHelped.toLocaleString()}+</span>
                </div>

                <div className="flex justify-between items-center p-4 rounded-xl bg-[#F6F0D7]">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-6 h-6 text-[#C5D89D]" />
                    <span className="text-[#3D4A2C] font-medium">Issues Raised</span>
                  </div>
                  <span className="text-2xl font-bold text-[#3D4A2C]">{myIssues.length}</span>
                </div>

                <div className="flex justify-between items-center p-4 rounded-xl bg-[#F6F0D7]">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#6B8E4E]" />
                    <span className="text-[#3D4A2C] font-medium">Issues Resolved</span>
                  </div>
                  <span className="text-2xl font-bold text-[#6B8E4E]">{myResolvedIssues.length}</span>
                </div>

                <div className="flex justify-between items-center p-4 rounded-xl bg-[#F6F0D7]">
                  <div className="flex items-center gap-3">
                    <Lightbulb className="w-6 h-6 text-[#C5D89D]" />
                    <span className="text-[#3D4A2C] font-medium">Solutions Proposed</span>
                  </div>
                  <span className="text-2xl font-bold text-[#3D4A2C]">{mySolutions.length}</span>
                </div>

                <div className="flex justify-between items-center p-4 rounded-xl bg-[#F6F0D7]">
                  <div className="flex items-center gap-3">
                    <Award className="w-6 h-6 text-[#C5D89D]" />
                    <span className="text-[#3D4A2C] font-medium">Total Upvotes</span>
                  </div>
                  <span className="text-2xl font-bold text-[#3D4A2C]">{totalUpvotes + solutionUpvotes}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-[#C5D89D] shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#3D4A2C]">
                  <Calendar className="w-6 h-6 text-[#6B8E4E]" />
                  Activity Timeline
                </CardTitle>
                <CardDescription>Journey on ImpactHub</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-[#6B8E4E] rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-[#3D4A2C]">Joined ImpactHub</div>
                    <div className="text-sm text-[#5A6B4A]">
                      {memberSince.toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </div>
                  </div>
                </div>

                {myResolvedIssues.length > 0 && (
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 bg-[#6B8E4E] rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-[#3D4A2C]">Resolved {myResolvedIssues.length} Issues</div>
                      <div className="text-sm text-[#5A6B4A]">Making real impact in the community</div>
                    </div>
                  </div>
                )}

                {myIssues.length > 0 && (
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 bg-[#C5D89D] rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-[#3D4A2C]">First Issue Raised</div>
                      <div className="text-sm text-[#5A6B4A]">
                        {new Date(myIssues[myIssues.length - 1].createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {mySolutions.length > 0 && (
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 bg-[#C5D89D] rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-[#3D4A2C]">Proposed {mySolutions.length} Solutions</div>
                      <div className="text-sm text-[#5A6B4A]">Helping solve community problems</div>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-[#C5D89D] rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-[#3D4A2C]">Reached Level {user?.level}</div>
                    <div className="text-sm text-[#5A6B4A]">Keep up the great work!</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {myResolvedIssues.length > 0 && (
            <Card className="mb-8 border-2 border-[#6B8E4E] shadow-lg">
              <CardHeader>
                <CardTitle className="text-[#3D4A2C] flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-[#6B8E4E]" />
                  Success Stories
                </CardTitle>
                <CardDescription>Issues successfully resolved by {isOwnProfile ? "you" : user?.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {myResolvedIssues.slice(0, 6).map((issue) => (
                    <div
                      key={issue.id}
                      className="rounded-xl overflow-hidden bg-white border-2 border-[#C5D89D]/40 hover:border-[#6B8E4E] transition-all hover:shadow-lg"
                    >
                      {issue.proofUrl && (
                        <div className="relative h-40 w-full">
                          <Image
                            src={issue.proofUrl || "/placeholder.svg"}
                            alt={issue.title}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute top-2 right-2">
                            <Badge className="bg-[#6B8E4E] text-white shadow-md">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Resolved
                            </Badge>
                          </div>
                        </div>
                      )}
                      <div className="p-4">
                        <h4 className="font-bold text-[#3D4A2C] mb-2 line-clamp-2 leading-tight">{issue.title}</h4>
                        <div className="flex items-center gap-3 text-sm text-[#5A6B4A] mb-2">
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-[#6B8E4E]" />
                            {issue.estimatedImpact.toLocaleString()}+
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {issue.location.split(",")[0]}
                          </span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {issue.category}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {myIssues.length > 0 && (
            <Card className="mb-8 border-2 border-[#C5D89D] shadow-lg">
              <CardHeader>
                <CardTitle className="text-[#3D4A2C]">All Raised Issues</CardTitle>
                <CardDescription>Complete list of issues raised by {isOwnProfile ? "you" : user?.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {myIssues.map((issue) => (
                    <div
                      key={issue.id}
                      className="p-4 rounded-xl bg-gradient-to-r from-[#F6F0D7] to-white hover:from-[#E8DFC4] hover:to-[#F6F0D7] transition-all border border-[#C5D89D]/30"
                    >
                      <div className="flex justify-between items-start mb-2 gap-4">
                        <h4 className="font-semibold text-[#3D4A2C] flex-1">{issue.title}</h4>
                        <Badge
                          variant="outline"
                          className={`${issue.status === "resolved" ? "border-[#6B8E4E] text-[#6B8E4E]" : ""}`}
                        >
                          {issue.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-[#5A6B4A] mb-3 line-clamp-2 leading-relaxed">{issue.description}</p>
                      <div className="flex items-center gap-4 text-xs text-[#5A6B4A]">
                        <span className="flex items-center gap-1">
                          <Award className="w-3 h-3" />
                          {issue.upvotes} upvotes
                        </span>
                        <span className="flex items-center gap-1">
                          <Lightbulb className="w-3 h-3" />
                          {issue.solutions.length} solutions
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(issue.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        {issue.status === "resolved" && (
                          <span className="flex items-center gap-1 text-[#6B8E4E] font-semibold">
                            <Users className="w-3 h-3" />
                            {issue.estimatedImpact.toLocaleString()}+ helped
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </ProtectedRoute>
  )
}
