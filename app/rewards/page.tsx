"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { NavBar } from "@/components/nav-bar"
import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog"
import { Trophy, Users, Award, X, CheckCircle, Calendar, MapPin, Clock } from "lucide-react"

interface LeaderboardUser {
  id: string
  name: string
  points: number
  level: number
  issuesRaised: number
  solutionsProposed: number
  rank: number
}

interface Reward {
  id: string
  title: string
  description: string
  pointsCost: number
  category: string
  icon: string
  available: boolean
}

const rewards: Reward[] = [
  {
    id: "1",
    title: "Impact Badge",
    description: "Show your commitment with a special profile badge",
    pointsCost: 500,
    category: "Profile",
    icon: "badge",
    available: true,
  },
  {
    id: "2",
    title: "Featured Contributor",
    description: "Get featured on the homepage for a week",
    pointsCost: 1000,
    category: "Recognition",
    icon: "star",
    available: true,
  },
  {
    id: "3",
    title: "Priority Support",
    description: "Fast-track your issues and get priority visibility",
    pointsCost: 750,
    category: "Platform",
    icon: "zap",
    available: true,
  },
  {
    id: "4",
    title: "Custom Profile Theme",
    description: "Personalize your profile with unique colors",
    pointsCost: 1500,
    category: "Profile",
    icon: "gift",
    available: true,
  },
  {
    id: "5",
    title: "Community Leader Badge",
    description: "Exclusive badge for top contributors",
    pointsCost: 2000,
    category: "Recognition",
    icon: "crown",
    available: true,
  },
  {
    id: "6",
    title: "Impact Report",
    description: "Detailed report of your community impact",
    pointsCost: 300,
    category: "Platform",
    icon: "chart",
    available: true,
  },
]

const getAchievementBadge = (category: string) => {
  const badgeMap: Record<string, string> = {
    "Street Lighting": "/images/light-bringer-badge.png",
    "Roads & Infrastructure": "/images/road-repair-badge.png",
    "Waste Management": "/images/cleansweep-badge.png",
    "Parks & Recreation": "/images/green-thumb-badge.png",
  }
  return badgeMap[category] || "/images/road-repair-badge.png"
}

const getRewardIcon = (icon: string) => {
  switch (icon) {
    case "badge":
      return (
        <img src="/images/green-thumb-badge.png" alt="Badge" className="w-16 h-16 object-contain icon-spin-hover" />
      )
    case "star":
      return (
        <img src="/images/light-bringer-badge.png" alt="Star" className="w-16 h-16 object-contain icon-spin-hover" />
      )
    case "zap":
      return <img src="/images/road-repair-badge.png" alt="Zap" className="w-16 h-16 object-contain icon-spin-hover" />
    case "gift":
      return <img src="/images/cleansweep-badge.png" alt="Gift" className="w-16 h-16 object-contain icon-spin-hover" />
    case "crown":
      return (
        <img src="/images/light-bringer-badge.png" alt="Crown" className="w-16 h-16 object-contain icon-spin-hover" />
      )
    case "target":
      return (
        <img src="/images/green-thumb-badge.png" alt="Target" className="w-16 h-16 object-contain icon-spin-hover" />
      )
    default:
      return (
        <img src="/images/road-repair-badge.png" alt="Award" className="w-16 h-16 object-contain icon-spin-hover" />
      )
  }
}

const getDaysToResolve = (createdAt: string, resolvedAt?: string) => {
  if (!resolvedAt) return 0
  const created = new Date(createdAt)
  const resolved = new Date(resolvedAt)
  return Math.ceil((resolved.getTime() - created.getTime()) / (1000 * 60 * 60 * 24))
}

export default function RewardsPage() {
  const { user } = useAuth()
  const { issues } = useData()
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedCertificate, setSelectedCertificate] = useState<(typeof issues)[0] | null>(null)

  // Calculate leaderboard
  const leaderboardUsers: LeaderboardUser[] = [
    {
      id: "1",
      name: "Priya Sharma",
      points: 2450,
      level: 3,
      issuesRaised: 12,
      solutionsProposed: 8,
      rank: 1,
    },
    {
      id: "2",
      name: "Rahul Deshmukh",
      points: 2180,
      level: 3,
      issuesRaised: 10,
      solutionsProposed: 15,
      rank: 2,
    },
    {
      id: "3",
      name: "Anjali Reddy",
      points: 1890,
      level: 2,
      issuesRaised: 9,
      solutionsProposed: 12,
      rank: 3,
    },
    {
      id: "4",
      name: "Vikram Patel",
      points: 1650,
      level: 2,
      issuesRaised: 8,
      solutionsProposed: 10,
      rank: 4,
    },
    {
      id: "5",
      name: "Meera Kapoor",
      points: 1520,
      level: 2,
      issuesRaised: 7,
      solutionsProposed: 9,
      rank: 5,
    },
    {
      id: "6",
      name: "Arjun Singh",
      points: 1380,
      level: 2,
      issuesRaised: 6,
      solutionsProposed: 11,
      rank: 6,
    },
    {
      id: "7",
      name: "Neha Gupta",
      points: 1240,
      level: 1,
      issuesRaised: 5,
      solutionsProposed: 8,
      rank: 7,
    },
    {
      id: user?.id || "user",
      name: user?.name || "You",
      points: user?.points || 0,
      level: user?.level || 1,
      issuesRaised: issues.filter((i) => i.createdBy === user?.id).length,
      solutionsProposed: issues.flatMap((i) => i.solutions).filter((s) => s.createdBy === user?.id).length,
      rank: 8,
    },
  ].sort((a, b) => b.points - a.points)

  const resolvedIssues = issues.filter((issue) => issue.status === "resolved")
  const userResolvedIssues = resolvedIssues.filter((issue) => issue.createdBy === user?.id)

  const filteredRewards = rewards.filter((reward) => selectedCategory === "all" || reward.category === selectedCategory)

  const getMedalIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Award className="w-6 h-6 text-[#FFD700]" />
      case 2:
        return <Trophy className="w-6 h-6 text-[#C0C0C0]" />
      case 3:
        return <Users className="w-6 h-6 text-[#CD7F32]" />
      default:
        return <X className="w-6 h-6 text-[#5A6B4A]" />
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#F5F1E8]">
        <NavBar />

        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#3D4A2C] text-balance">Rewards & Recognition</h1>
            <p className="text-[#5A6B4A] mt-1">Earn achievements and redeem rewards for your civic contributions</p>
          </div>

          <Tabs defaultValue="achievements" className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
              <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
              <TabsTrigger value="rewards">Rewards</TabsTrigger>
            </TabsList>

            <TabsContent value="achievements" className="space-y-6">
              {/* Achievement Stats */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-[#C4A84A] to-[#8B6F47] border-2 border-[#8B6F47] hover:scale-105 transition-transform duration-300 group">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#F5F1E8] rounded-sm border-2 border-[#8B6F47]">
                        <Trophy
                          className="w-8 h-8 text-[#8B6F47] group-hover:animate-spin-once transition-transform duration-500"
                          strokeWidth={2}
                        />
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-[#1E1E1E]">{userResolvedIssues.length}</div>
                        <div className="text-sm text-[#1E1E1E]/80">Issues Resolved</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-[#6E8B74] to-[#3A5F0B] border-2 border-[#3A5F0B] hover:scale-105 transition-transform duration-300 group">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#F5F1E8] rounded-sm border-2 border-[#3A5F0B]">
                        <Users
                          className="w-8 h-8 text-[#3A5F0B] group-hover:animate-spin-once transition-transform duration-500"
                          strokeWidth={2}
                        />
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-[#1E1E1E]">
                          {userResolvedIssues.reduce((sum, issue) => sum + issue.estimatedImpact, 0)}
                        </div>
                        <div className="text-sm text-[#1E1E1E]/80">People Helped</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-[#DED8CC] to-[#CFC8BA] border-2 border-[#8B6F47] hover:scale-105 transition-transform duration-300 group">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#F5F1E8] rounded-sm border-2 border-[#8B6F47]">
                        <CheckCircle
                          className="w-8 h-8 text-[#6E8B74] group-hover:animate-spin-once transition-transform duration-500"
                          strokeWidth={2}
                        />
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-[#1E1E1E]">{user?.points || 0}</div>
                        <div className="text-sm text-[#1E1E1E]/80">Civic XP Earned</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-[#8B6F47] to-[#6B5737] border-2 border-[#8B6F47] hover:scale-105 transition-transform duration-300 group">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#F5F1E8] rounded-sm border-2 border-[#8B6F47]">
                        <Award
                          className="w-8 h-8 text-[#C4A84A] group-hover:animate-spin-once transition-transform duration-500"
                          strokeWidth={2}
                        />
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-[#1E1E1E]">{userResolvedIssues.length}</div>
                        <div className="text-sm text-[#1E1E1E]/80">Certificates</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Achievement Certificates Grid */}
              <div className="mt-8">
                {userResolvedIssues.length === 0 ? (
                  <Card className="newspaper-card">
                    <CardContent className="py-12 text-center">
                      <Award className="w-16 h-16 text-[#8B6F47] mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-[#1E1E1E] mb-2 font-serif">No Achievements Yet</h3>
                      <p className="text-[#5A5A5A]">Resolve civic issues to earn achievement certificates</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {userResolvedIssues.map((issue) => (
                      <Card
                        key={issue.id}
                        className="newspaper-card cursor-pointer hover-scale-icon transition-all"
                        onClick={() => setSelectedCertificate(issue)}
                      >
                        <CardContent className="p-6">
                          <div className="flex justify-center mb-4">
                            <div className="relative w-24 h-24">
                              <img
                                src={getAchievementBadge(issue.category) || "/placeholder.svg"}
                                alt={issue.category}
                                fill
                                className="object-contain icon-spin-parent"
                              />
                            </div>
                          </div>
                          <div className="text-center mb-4">
                            <Badge className="bg-[#3A5F0B] text-white mb-2 font-mono">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              VERIFIED
                            </Badge>
                            <h3 className="font-bold text-[#1E1E1E] text-sm line-clamp-2 font-serif">{issue.title}</h3>
                          </div>
                          <div className="space-y-2 text-xs text-[#5A5A5A]">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-3 h-3" />
                              <span className="line-clamp-1">{issue.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-3 h-3" />
                              <span>{issue.estimatedImpact} people helped</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-3 h-3" />
                              <span>{new Date(issue.resolvedAt!).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <Button className="w-full mt-4 bg-[#8B6F47] hover:bg-[#6E5638] text-white font-mono">
                            View Certificate
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              {/* All Community Achievements */}
              <div>
                <h2 className="text-2xl font-bold text-[#1E1E1E] mb-4 flex items-center gap-2 font-serif">
                  <Users className="w-6 h-6" />
                  Community Achievements
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {resolvedIssues.slice(0, 6).map((issue) => (
                    <Card
                      key={issue.id}
                      className="newspaper-card cursor-pointer hover-scale-icon transition-all"
                      onClick={() => setSelectedCertificate(issue)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="relative w-16 h-16 flex-shrink-0">
                            <img
                              src={getAchievementBadge(issue.category) || "/placeholder.svg"}
                              alt={issue.category}
                              fill
                              className="object-contain icon-spin-parent"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <Badge variant="outline">RESOLVED</Badge>
                            <h3 className="font-semibold text-[#1E1E1E] text-sm line-clamp-2 font-serif">
                              {issue.title}
                            </h3>
                          </div>
                        </div>
                        <div className="space-y-2 text-xs text-[#5A5A5A] mb-3">
                          <div className="flex items-center gap-2">
                            <Users className="w-3 h-3" />
                            <span>{issue.estimatedImpact} people impacted</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-3 h-3" />
                            <span>Resolved in {getDaysToResolve(issue.createdAt, issue.resolvedAt)} days</span>
                          </div>
                        </div>
                        <div className="text-xs text-[#5A5A5A]">
                          By <span className="font-semibold text-[#1E1E1E]">{issue.createdByName}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="leaderboard" className="space-y-6">
              {/* Your Stats Card */}
              <Card className="bg-gradient-to-br from-[#C5D89D] to-[#A8B88A] border-none text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Your Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-3xl font-bold">{user?.points || 0}</div>
                      <div className="text-sm text-white/80">Total Points</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold">
                        #{leaderboardUsers.findIndex((u) => u.id === user?.id) + 1}
                      </div>
                      <div className="text-sm text-white/80">Your Rank</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold">{issues.filter((i) => i.createdBy === user?.id).length}</div>
                      <div className="text-sm text-white/80">Issues Raised</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold">
                        {issues.flatMap((i) => i.solutions).filter((s) => s.createdBy === user?.id).length}
                      </div>
                      <div className="text-sm text-white/80">Solutions</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Top 3 Podium */}
              <div className="grid md:grid-cols-3 gap-6">
                {leaderboardUsers.slice(0, 3).map((leader, index) => (
                  <Card
                    key={leader.id}
                    className={`${
                      index === 0
                        ? "md:order-2 bg-gradient-to-br from-[#FFD700] to-[#FFA500] text-white border-none"
                        : index === 1
                          ? "md:order-1 bg-gradient-to-br from-[#C0C0C0] to-[#A8A8A8] text-white border-none"
                          : "md:order-3 bg-gradient-to-br from-[#CD7F32] to-[#A0522D] text-white border-none"
                    }`}
                  >
                    <CardHeader className="text-center pb-3">
                      <div className="flex justify-center mb-2">{getMedalIcon(index + 1)}</div>
                      <CardTitle className="text-2xl">{leader.name}</CardTitle>
                      <CardDescription className={index === 0 ? "text-white/80" : "text-white/70"}>
                        Rank #{index + 1}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                      <div className="text-4xl font-bold mb-4">{leader.points.toLocaleString()}</div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <div className="font-semibold">{leader.issuesRaised}</div>
                          <div className={index === 0 ? "text-white/80" : "text-white/70"}>Issues</div>
                        </div>
                        <div>
                          <div className="font-semibold">{leader.solutionsProposed}</div>
                          <div className={index === 0 ? "text-white/80" : "text-white/70"}>Solutions</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Full Leaderboard */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-[#3D4A2C]">
                    <Users className="w-5 h-5" />
                    All Contributors
                  </CardTitle>
                  <CardDescription>Complete ranking of community members</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {leaderboardUsers.map((leader, index) => (
                      <div
                        key={leader.id}
                        className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${
                          leader.id === user?.id ? "bg-[#C5D89D]" : "bg-[#F5F1E8] hover:bg-[#E8DFC4]"
                        }`}
                      >
                        <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                          {index < 3 ? (
                            getMedalIcon(index + 1)
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#A8B88A] flex items-center justify-center text-white font-bold">
                              {index + 1}
                            </div>
                          )}
                        </div>
                        <div className="h-12 w-12 rounded-full bg-[#A8B88A] flex items-center justify-center text-white font-bold">
                          {leader.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-[#3D4A2C] flex items-center gap-2">
                            {leader.name}
                            {leader.id === user?.id && (
                              <Badge variant="outline" className="text-xs">
                                You
                              </Badge>
                            )}
                          </div>
                          <div className="text-sm text-[#5A6B4A]">
                            Level {leader.level} • {leader.issuesRaised} issues • {leader.solutionsProposed} solutions
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-[#3D4A2C]">{leader.points.toLocaleString()}</div>
                          <div className="text-xs text-[#5A6B4A]">points</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* How to Earn Points */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-[#3D4A2C]">
                    <Trophy className="w-5 h-5" />
                    How to Earn Points
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F5F1E8]">
                      <Award className="w-6 h-6 text-[#C5D89D] flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-[#3D4A2C] mb-1">Raise an Issue</div>
                        <div className="text-sm text-[#5A6B4A]">+50 points for each issue raised</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F5F1E8]">
                      <CheckCircle className="w-6 h-6 text-[#C5D89D] flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-[#3D4A2C] mb-1">Propose a Solution</div>
                        <div className="text-sm text-[#5A6B4A]">+75 points for each solution</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F5F1E8]">
                      <Users className="w-6 h-6 text-[#C5D89D] flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-[#3D4A2C] mb-1">Get Upvotes</div>
                        <div className="text-sm text-[#5A6B4A]">+10 points per upvote received</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F5F1E8]">
                      <Users className="w-6 h-6 text-[#C5D89D] flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-[#3D4A2C] mb-1">Create Fundraisers</div>
                        <div className="text-sm text-[#5A6B4A]">+100 points per fundraiser</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="rewards" className="space-y-6">
              {/* Points Balance */}
              <Card className="bg-gradient-to-br from-[#3D4A2C] to-[#5A6B4A] text-white border-none">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Your Points Balance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-5xl font-bold">{user?.points || 0}</div>
                  <p className="text-sm text-white/80 mt-2">Available to spend on rewards</p>
                </CardContent>
              </Card>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => setSelectedCategory("all")}
                  variant={selectedCategory === "all" ? "default" : "outline"}
                  size="sm"
                  className={
                    selectedCategory === "all"
                      ? "bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C]"
                      : "border-[#C5D89D] text-[#3D4A2C]"
                  }
                >
                  All Rewards
                </Button>
                <Button
                  onClick={() => setSelectedCategory("Profile")}
                  variant={selectedCategory === "Profile" ? "default" : "outline"}
                  size="sm"
                  className={
                    selectedCategory === "Profile"
                      ? "bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C]"
                      : "border-[#C5D89D] text-[#3D4A2C]"
                  }
                >
                  Profile
                </Button>
                <Button
                  onClick={() => setSelectedCategory("Recognition")}
                  variant={selectedCategory === "Recognition" ? "default" : "outline"}
                  size="sm"
                  className={
                    selectedCategory === "Recognition"
                      ? "bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C]"
                      : "border-[#C5D89D] text-[#3D4A2C]"
                  }
                >
                  Recognition
                </Button>
                <Button
                  onClick={() => setSelectedCategory("Platform")}
                  variant={selectedCategory === "Platform" ? "default" : "outline"}
                  size="sm"
                  className={
                    selectedCategory === "Platform"
                      ? "bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C]"
                      : "border-[#C5D89D] text-[#3D4A2C]"
                  }
                >
                  Platform
                </Button>
              </div>

              {/* Rewards Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRewards.map((reward) => {
                  const canAfford = (user?.points || 0) >= reward.pointsCost
                  return (
                    <Card
                      key={reward.id}
                      className={`${!canAfford ? "opacity-60" : ""} hover-scale transition-all duration-300 cursor-pointer`}
                    >
                      <CardHeader>
                        <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-[#C5D89D] to-[#A8B88A] flex items-center justify-center mb-4 border-2 border-[#8B6F47] shadow-md">
                          {getRewardIcon(reward.icon)}
                        </div>
                        <CardTitle className="text-lg text-[#3D4A2C]">{reward.title}</CardTitle>
                        <CardDescription>{reward.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between mb-4">
                          <Badge variant="outline">{reward.category}</Badge>
                          <div className="text-lg font-bold text-[#3D4A2C]">{reward.pointsCost} pts</div>
                        </div>
                        <Button
                          disabled={!canAfford}
                          className="w-full bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C] disabled:opacity-50"
                        >
                          {canAfford ? "Redeem" : "Not Enough Points"}
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
          </Tabs>
        </main>

        {/* Certificate Modal */}
        {selectedCertificate && (
          <Dialog open={!!selectedCertificate} onOpenChange={() => setSelectedCertificate(null)}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F5F1E8] border-4 border-[#8B6F47]">
              <DialogHeader>
                <div className="text-center mb-6 border-b-4 border-[#8B6F47] pb-6">
                  <div className="flex justify-center mb-4">
                    <div className="relative w-32 h-32">
                      <img
                        src={getAchievementBadge(selectedCertificate.category) || "/placeholder.svg"}
                        alt={selectedCertificate.category}
                        className="object-contain w-full h-full"
                      />
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold text-[#1E1E1E] mb-2 font-serif">PEOPLE OF INDIA</h2>
                  <div className="inline-block bg-[#FFD700] px-6 py-2 border-2 border-[#8B6F47]">
                    <span className="text-xl font-bold text-[#1E1E1E] font-mono">ACHIEVEMENT UNLOCKED</span>
                  </div>
                </div>
              </DialogHeader>

              {/* Certificate Body */}
              <div className="relative p-8 bg-gradient-to-br from-[#F5F1E8] to-[#E8DFC4] border-8 border-double border-[#8B6F47]">
                <div className="space-y-4 mb-6">
                  <div className="text-center">
                    <p className="text-sm text-[#5A6B4A] uppercase tracking-wider mb-2">Presented To</p>
                    <h3 className="text-4xl font-bold text-[#1E1E1E] uppercase tracking-wide mb-4">
                      {selectedCertificate.createdByName}
                    </h3>
                    <p className="text-[#5A6B4A] text-sm italic max-w-2xl mx-auto">
                      In recognition of your contribution in resolving a neglected public issue that threatened civic
                      safety.
                    </p>
                  </div>

                  <div className="border-t-2 border-b-2 border-dashed border-[#A8B88A] py-6 space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-[#5A6B4A] uppercase tracking-wider mb-1">Issue</p>
                        <p className="font-bold text-[#3D4A2C]">{selectedCertificate.category}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#5A6B4A] uppercase tracking-wider mb-1">Location</p>
                        <p className="font-bold text-[#3D4A2C] text-sm">{selectedCertificate.location}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-[#5A6B4A] uppercase tracking-wider mb-1">Days to Resolution</p>
                        <p className="font-bold text-[#3D4A2C]">
                          {getDaysToResolve(selectedCertificate.createdAt, selectedCertificate.resolvedAt)} Days
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#5A6B4A] uppercase tracking-wider mb-1">People Impacted</p>
                        <p className="font-bold text-[#2E8B57]">{selectedCertificate.estimatedImpact}+ Affected</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 border-t-2 border-b-2 border-dashed border-[#A8B88A] py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-[#3D4A2C] uppercase tracking-wide">
                        Community Validation:
                      </span>
                      <Badge className="bg-[#2E8B57] text-white">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        VERIFIED
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-[#3D4A2C] uppercase tracking-wide">
                        Civic XP Earned:
                      </span>
                      <span className="text-lg font-bold text-[#2E8B57]">+{selectedCertificate.upvotes}</span>
                    </div>
                  </div>

                  <div className="bg-[#2E8B57] text-white py-3 px-6 rounded text-center">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-lg font-bold uppercase tracking-wider">Status: Issue Closed</span>
                      <CheckCircle className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="grid grid-cols-3 gap-4 items-end border-t-4 border-[#2E8B57] pt-6">
                  <div className="flex justify-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#FFD700] to-[#FFA500] flex items-center justify-center border-4 border-white shadow-lg relative">
                      <Award className="w-12 h-12 text-white" />
                      <div className="absolute -bottom-3 bg-[#CD7F32] text-white text-xs font-bold px-3 py-1 rounded">
                        OFFICIAL
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="border-t-2 border-[#3D4A2C] pt-2 mb-2">
                      <p className="text-sm italic text-[#5A6B4A]">Officer's Signature</p>
                    </div>
                    <p className="text-xs font-bold text-[#3D4A2C] uppercase tracking-wide">
                      Ministry of Civic Affairs
                    </p>
                  </div>
                  <div className="text-center">
                    <Badge className="bg-[#DC143C] text-white text-sm px-4 py-2 rotate-12 shadow-lg mb-2">
                      VERIFIED
                      <br />★ PUBLIC RECORD ★
                    </Badge>
                    <p className="text-xs font-bold text-[#3D4A2C] uppercase">
                      Date
                      <br />
                      {new Date(selectedCertificate.resolvedAt!).toLocaleDateString("en-GB")}
                    </p>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </ProtectedRoute>
  )
}
