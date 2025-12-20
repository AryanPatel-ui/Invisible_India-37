"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { NavBar } from "@/components/nav-bar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Award, Star, Gift, Crown, Medal, TrendingUp, Users, Target, Zap } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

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

export default function RewardsPage() {
  const { user } = useAuth()
  const { issues } = useData()
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Calculate leaderboard
  const leaderboardUsers: LeaderboardUser[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      points: 2450,
      level: 3,
      issuesRaised: 12,
      solutionsProposed: 8,
      rank: 1,
    },
    {
      id: "2",
      name: "Mike Chen",
      points: 2180,
      level: 3,
      issuesRaised: 10,
      solutionsProposed: 15,
      rank: 2,
    },
    {
      id: "3",
      name: "Emma Wilson",
      points: 1890,
      level: 2,
      issuesRaised: 9,
      solutionsProposed: 12,
      rank: 3,
    },
    {
      id: "4",
      name: "Alex Martinez",
      points: 1650,
      level: 2,
      issuesRaised: 8,
      solutionsProposed: 10,
      rank: 4,
    },
    {
      id: "5",
      name: "David Lee",
      points: 1520,
      level: 2,
      issuesRaised: 7,
      solutionsProposed: 9,
      rank: 5,
    },
    {
      id: "6",
      name: "Lisa Park",
      points: 1380,
      level: 2,
      issuesRaised: 6,
      solutionsProposed: 11,
      rank: 6,
    },
    {
      id: "7",
      name: "James Brown",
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

  const filteredRewards = rewards.filter((reward) => selectedCategory === "all" || reward.category === selectedCategory)

  const getMedalIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-[#FFD700]" />
      case 2:
        return <Medal className="w-6 h-6 text-[#C0C0C0]" />
      case 3:
        return <Medal className="w-6 h-6 text-[#CD7F32]" />
      default:
        return <Award className="w-6 h-6 text-[#5A6B4A]" />
    }
  }

  const getRewardIcon = (icon: string) => {
    switch (icon) {
      case "badge":
        return <Award className="w-8 h-8 text-[#3D4A2C]" />
      case "star":
        return <Star className="w-8 h-8 text-[#3D4A2C]" />
      case "zap":
        return <Zap className="w-8 h-8 text-[#3D4A2C]" />
      case "gift":
        return <Gift className="w-8 h-8 text-[#3D4A2C]" />
      case "crown":
        return <Crown className="w-8 h-8 text-[#3D4A2C]" />
      default:
        return <Target className="w-8 h-8 text-[#3D4A2C]" />
    }
  }

  return (
    <div className="min-h-screen bg-[#F6F0D7]">
      <NavBar />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#3D4A2C] text-balance">Rewards & Leaderboard</h1>
          <p className="text-[#5A6B4A] mt-1">Earn points and redeem rewards for your contributions</p>
        </div>

        <Tabs defaultValue="leaderboard" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
          </TabsList>

          <TabsContent value="leaderboard" className="space-y-6">
            {/* Your Stats Card */}
            <Card className="bg-gradient-to-br from-[#C5D89D] to-[#A8B88A] border-none text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="w-5 h-5" />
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
                        leader.id === user?.id ? "bg-[#C5D89D]" : "bg-[#F6F0D7] hover:bg-[#E8DFC4]"
                      }`}
                    >
                      <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                        {index < 3 ? (
                          getMedalIcon(index + 1)
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-[#A8B88A] flex items-center justify-center text-white font-bold">
                            {index + 1}
                          </div>
                        )}
                      </div>
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-[#3D4A2C] text-white">
                          {leader.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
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
                  <TrendingUp className="w-5 h-5" />
                  How to Earn Points
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F6F0D7]">
                    <Award className="w-6 h-6 text-[#C5D89D] flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-[#3D4A2C] mb-1">Raise an Issue</div>
                      <div className="text-sm text-[#5A6B4A]">+50 points for each issue raised</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F6F0D7]">
                    <Zap className="w-6 h-6 text-[#C5D89D] flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-[#3D4A2C] mb-1">Propose a Solution</div>
                      <div className="text-sm text-[#5A6B4A]">+75 points for each solution</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F6F0D7]">
                    <Star className="w-6 h-6 text-[#C5D89D] flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-[#3D4A2C] mb-1">Get Upvotes</div>
                      <div className="text-sm text-[#5A6B4A]">+10 points per upvote received</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F6F0D7]">
                    <Gift className="w-6 h-6 text-[#C5D89D] flex-shrink-0" />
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
                  <Gift className="w-5 h-5" />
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
                  <Card key={reward.id} className={!canAfford ? "opacity-60" : ""}>
                    <CardHeader>
                      <div className="w-16 h-16 rounded-full bg-[#C5D89D] flex items-center justify-center mb-4">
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
    </div>
  )
}
