"use client"

import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { useRouter } from "next/navigation"
import { NavBar } from "@/components/nav-bar"
import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Award, Users, CheckCircle2, MapPin, Calendar, Heart, Sparkles, TrendingUp, User } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import type { Issue } from "@/lib/data-context"

export default function ImpactPage() {
  const { user } = useAuth()
  const { issues } = useData()
  const router = useRouter()
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null)

  const resolvedIssues = issues.filter((issue) => issue.status === "resolved")
  const totalPeopleHelped = resolvedIssues.reduce((sum, issue) => sum + issue.estimatedImpact, 0)
  const totalResolvedCount = resolvedIssues.length

  // Personal stats
  const myIssues = issues.filter((issue) => issue.createdBy === user?.id)
  const impactScore = user?.points || 0

  const handleUserClick = (userId: string) => {
    router.push(`/profile?userId=${userId}`)
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-[#F6F0D7] via-[#F8F4E6] to-[#FFF9E5]">
        <NavBar />

        <main className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="w-10 h-10 text-[#C5D89D]" />
              <h1 className="text-5xl font-bold text-[#3D4A2C] text-balance">Impact on Community</h1>
              <Sparkles className="w-10 h-10 text-[#C5D89D]" />
            </div>
            <p className="text-[#5A6B4A] text-xl max-w-3xl mx-auto text-balance leading-relaxed">
              Celebrating real change and positive impact across Indian communities.
              <br />
              Every resolved issue makes our cities better places to live.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mt-8">
              <div className="bg-gradient-to-br from-[#6B8E4E] to-[#5A7A3E] text-white px-8 py-4 rounded-2xl shadow-lg">
                <div className="text-4xl font-bold">{totalResolvedCount}</div>
                <div className="text-sm text-white/90 mt-1">Issues Resolved</div>
              </div>
              <div className="bg-gradient-to-br from-[#C5D89D] to-[#A8B88A] text-[#3D4A2C] px-8 py-4 rounded-2xl shadow-lg">
                <div className="text-4xl font-bold">{totalPeopleHelped.toLocaleString()}+</div>
                <div className="text-sm text-[#3D4A2C]/80 mt-1">Citizens Helped</div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-[#3D4A2C] flex items-center gap-3 mb-2">
                  <CheckCircle2 className="w-8 h-8 text-[#6B8E4E]" />
                  Community Success Stories
                </h2>
                <p className="text-[#5A6B4A]">Real problems solved by active citizens like you</p>
              </div>

              {resolvedIssues.length === 0 ? (
                <Card className="border-2 border-[#C5D89D] text-center py-16">
                  <CheckCircle2 className="w-20 h-20 mx-auto mb-4 text-[#C5D89D]" />
                  <p className="font-medium text-xl text-[#3D4A2C]">No success stories yet</p>
                  <p className="text-[#5A6B4A] mt-2">Be the first to resolve a community issue!</p>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {resolvedIssues.map((issue) => (
                    <Card
                      key={issue.id}
                      onClick={() => setSelectedIssue(issue)}
                      className="group cursor-pointer overflow-hidden bg-white border-2 border-[#C5D89D]/40 hover:border-[#6B8E4E] hover:shadow-2xl hover-scale smooth-hover"
                    >
                      {issue.proofUrl && (
                        <div className="relative h-48 w-full bg-gradient-to-br from-[#E8DFC4] to-[#F6F0D7] overflow-hidden">
                          <Image
                            src={issue.proofUrl || "/placeholder.svg"}
                            alt={issue.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                          <div className="absolute top-3 right-3">
                            <Badge className="bg-[#6B8E4E] text-white shadow-lg border-2 border-white/50">
                              <CheckCircle2 className="w-3 h-3 mr-1 icon-hover-spin" />
                              Resolved
                            </Badge>
                          </div>
                        </div>
                      )}

                      <CardContent className="p-5">
                        <h3 className="font-bold text-[#3D4A2C] text-lg mb-3 text-balance leading-tight line-clamp-2 group-hover:text-[#6B8E4E] transition-colors">
                          {issue.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-3 text-sm mb-3">
                          <Badge variant="outline" className="font-medium">
                            {issue.category}
                          </Badge>
                          <span className="flex items-center gap-1.5 text-[#6B8E4E] font-bold">
                            <Users className="w-4 h-4 icon-hover-spin" />
                            {issue.estimatedImpact.toLocaleString()}+ helped
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs text-[#5A6B4A] pt-3 border-t border-[#C5D89D]/30">
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3 h-3 icon-hover-spin" />
                            {issue.location.split(",")[0]}
                          </span>
                          {issue.resolvedAt && (
                            <span className="flex items-center gap-1.5">
                              <Calendar className="w-3 h-3 icon-hover-spin" />
                              {new Date(issue.resolvedAt).toLocaleDateString("en-IN", {
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-1 space-y-6">
              <Card className="bg-gradient-to-br from-[#C5D89D] to-[#A8B88A] border-none text-white shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Your Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-5xl font-bold mb-2">{user?.level || 1}</div>
                    <p className="text-sm text-white/90 mb-3">Changemaker Level</p>
                    <div className="bg-white/20 backdrop-blur rounded-lg p-3 space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Points</span>
                        <span className="font-bold">{impactScore}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Issues Raised</span>
                        <span className="font-bold">{myIssues.length}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-2 border-[#C5D89D]/40">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2 text-[#3D4A2C]">
                    <TrendingUp className="w-5 h-5 text-[#6B8E4E]" />
                    Top Contributors
                  </CardTitle>
                  <CardDescription className="text-xs">Leading changemakers this month</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { id: "user2", name: "Priya Sharma", points: 2450, rank: 1 },
                    { id: "user3", name: "Rahul Deshmukh", points: 2180, rank: 2 },
                    { id: "user4", name: "Anjali Reddy", points: 1890, rank: 3 },
                    { id: "user5", name: "Vikram Patel", points: 1650, rank: 4 },
                  ].map((contributor) => (
                    <div
                      key={contributor.rank}
                      onClick={() => handleUserClick(contributor.id)}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#F6F0D7] transition-colors cursor-pointer"
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                          contributor.rank === 1
                            ? "bg-gradient-to-br from-[#FFD700] to-[#FFA500] text-white shadow-md"
                            : contributor.rank === 2
                              ? "bg-gradient-to-br from-[#C0C0C0] to-[#A0A0A0] text-white shadow-md"
                              : contributor.rank === 3
                                ? "bg-gradient-to-br from-[#CD7F32] to-[#B8621B] text-white shadow-md"
                                : "bg-[#C5D89D] text-[#3D4A2C]"
                        }`}
                      >
                        {contributor.rank}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-[#3D4A2C] text-sm truncate">{contributor.name}</div>
                        <div className="text-xs text-[#5A6B4A]">{contributor.points} points</div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </main>

        <Dialog open={!!selectedIssue} onOpenChange={() => setSelectedIssue(null)}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-white to-[#F6F0D7]">
            {selectedIssue && (
              <>
                <DialogHeader>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <DialogTitle className="text-2xl text-[#3D4A2C] text-balance leading-tight flex-1">
                      {selectedIssue.title}
                    </DialogTitle>
                    <Badge className="bg-[#6B8E4E] text-white">
                      <CheckCircle2 className="w-4 h-4 mr-1" />
                      Resolved
                    </Badge>
                  </div>
                  <DialogDescription className="text-base text-[#5A6B4A] leading-relaxed">
                    {selectedIssue.description}
                  </DialogDescription>
                </DialogHeader>

                {selectedIssue.proofUrl && (
                  <div className="relative h-64 w-full rounded-xl overflow-hidden shadow-lg my-4">
                    <Image
                      src={selectedIssue.proofUrl || "/placeholder.svg"}
                      alt={selectedIssue.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="space-y-6 mt-6">
                  {/* Impact metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="bg-gradient-to-br from-[#C5D89D]/20 to-[#C5D89D]/10 border-[#C5D89D]">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <Users className="w-8 h-8 text-[#6B8E4E]" />
                          <div>
                            <div className="text-2xl font-bold text-[#3D4A2C]">
                              {selectedIssue.estimatedImpact.toLocaleString()}+
                            </div>
                            <div className="text-sm text-[#5A6B4A]">People Helped</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-[#C5D89D]/20 to-[#C5D89D]/10 border-[#C5D89D]">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <Heart className="w-8 h-8 text-red-500" />
                          <div>
                            <div className="text-2xl font-bold text-[#3D4A2C]">{selectedIssue.upvotes}</div>
                            <div className="text-sm text-[#5A6B4A]">Community Support</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Location and authority */}
                  <Card className="border-[#C5D89D]">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base text-[#3D4A2C]">Issue Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-[#6B8E4E] mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-[#3D4A2C] text-sm">Location</div>
                          <div className="text-sm text-[#5A6B4A]">{selectedIssue.location}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Award className="w-5 h-5 text-[#6B8E4E] mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-[#3D4A2C] text-sm">Responsible Authority</div>
                          <div className="text-sm text-[#5A6B4A]">{selectedIssue.responsibleAuthority}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-[#6B8E4E] mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-[#3D4A2C] text-sm">Resolution Timeline</div>
                          <div className="text-sm text-[#5A6B4A]">
                            Raised on{" "}
                            {new Date(selectedIssue.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                            {selectedIssue.resolvedAt && (
                              <>
                                {" • Resolved on "}
                                {new Date(selectedIssue.resolvedAt).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })}
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-[#6B8E4E] bg-gradient-to-br from-[#C5D89D]/20 to-white">
                    <CardHeader>
                      <CardTitle className="text-lg text-[#3D4A2C] flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-[#6B8E4E]" />
                        Citizen Hero
                      </CardTitle>
                      <CardDescription>The person who brought this issue to light</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div
                        onClick={() => {
                          setSelectedIssue(null)
                          handleUserClick(selectedIssue.createdBy)
                        }}
                        className="flex items-center gap-4 p-4 rounded-lg bg-white hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-[#C5D89D]"
                      >
                        <Avatar className="h-16 w-16 ring-4 ring-[#C5D89D]">
                          <AvatarFallback className="bg-gradient-to-br from-[#6B8E4E] to-[#5A7A3E] text-white text-xl">
                            {selectedIssue.createdByName.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="font-bold text-[#3D4A2C] text-lg flex items-center gap-2">
                            {selectedIssue.createdByName}
                            <User className="w-4 h-4 text-[#6B8E4E]" />
                          </div>
                          <div className="text-sm text-[#5A6B4A] mt-1">
                            Raised this issue and helped improve the community
                          </div>
                          <Badge className="mt-2 bg-[#C5D89D] text-[#3D4A2C] hover:bg-[#A8B88A]">View Profile →</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedRoute>
  )
}
