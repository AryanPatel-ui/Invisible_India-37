"use client"

import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { NavBar } from "@/components/nav-bar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  Award,
  Users,
  Heart,
  Target,
  Zap,
  Calendar,
  ArrowUp,
  DollarSign,
  AlertCircle,
  Lightbulb,
} from "lucide-react"
import Link from "next/link"

export default function ImpactPage() {
  const { user } = useAuth()
  const { issues, fundraisers } = useData()

  const myIssues = issues.filter((issue) => issue.createdBy === user?.id)
  const mySolutions = issues.flatMap((issue) => issue.solutions.filter((solution) => solution.createdBy === user?.id))
  const myFundraisers = fundraisers.filter((f) => f.createdBy === user?.id)

  const totalUpvotes = myIssues.reduce((sum, issue) => sum + issue.upvotes, 0)
  const solutionUpvotes = mySolutions.reduce((sum, solution) => sum + solution.upvotes, 0)
  const totalRaised = myFundraisers.reduce((sum, f) => sum + f.raised, 0)

  const impactScore = (user?.points || 0) + totalUpvotes * 10 + solutionUpvotes * 15 + Math.floor(totalRaised / 100)

  const recentIssues = issues.slice(0, 5)
  const topContributors = [
    { name: "Sarah Johnson", points: 2450, issues: 12 },
    { name: "Mike Chen", points: 2180, issues: 10 },
    { name: "Emma Wilson", points: 1890, issues: 9 },
    { name: "Alex Martinez", points: 1650, issues: 8 },
    { name: user?.name || "You", points: impactScore, issues: myIssues.length },
  ].sort((a, b) => b.points - a.points)

  const categoryStats = [
    { name: "Water & Sanitation", count: issues.filter((i) => i.category === "Water & Sanitation").length },
    { name: "Employment", count: issues.filter((i) => i.category === "Employment").length },
    { name: "Environment", count: issues.filter((i) => i.category === "Environment").length },
    { name: "Education", count: issues.filter((i) => i.category === "Education").length },
    { name: "Health", count: issues.filter((i) => i.category === "Health").length },
  ].sort((a, b) => b.count - a.count)

  return (
    <div className="min-h-screen bg-[#F6F0D7]">
      <NavBar />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#3D4A2C] text-balance">Your Impact Dashboard</h1>
          <p className="text-[#5A6B4A] mt-1">Track your contributions and see the difference you're making</p>
        </div>

        {/* Impact Overview Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-[#C5D89D] to-[#A8B88A] border-none text-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Impact Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{impactScore.toLocaleString()}</div>
              <p className="text-xs mt-1 text-white/80 flex items-center gap-1">
                <ArrowUp className="w-3 h-3" />
                Keep making a difference!
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-[#5A6B4A] flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Issues Raised
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#3D4A2C]">{myIssues.length}</div>
              <p className="text-xs text-[#5A6B4A] mt-1">{totalUpvotes} total upvotes</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-[#5A6B4A] flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Solutions Proposed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#3D4A2C]">{mySolutions.length}</div>
              <p className="text-xs text-[#5A6B4A] mt-1">{solutionUpvotes} solution upvotes</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-[#5A6B4A] flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Funds Raised
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#3D4A2C]">${totalRaised.toLocaleString()}</div>
              <p className="text-xs text-[#5A6B4A] mt-1">{myFundraisers.length} fundraisers</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#3D4A2C]">
                  <TrendingUp className="w-5 h-5" />
                  Recent Community Issues
                </CardTitle>
                <CardDescription>Latest challenges raised by the community</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentIssues.map((issue) => (
                  <Link key={issue.id} href="/issues">
                    <div className="flex items-start gap-4 p-4 rounded-lg bg-[#F6F0D7] hover:bg-[#E8DFC4] transition-colors cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-[#C5D89D] flex items-center justify-center flex-shrink-0">
                        <AlertCircle className="w-6 h-6 text-[#3D4A2C]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-[#3D4A2C] text-sm mb-1">{issue.title}</h4>
                        <p className="text-xs text-[#5A6B4A] mb-2 line-clamp-2">{issue.description}</p>
                        <div className="flex items-center gap-3 text-xs text-[#5A6B4A]">
                          <Badge variant="outline" className="text-xs">
                            {issue.category}
                          </Badge>
                          <span className="flex items-center gap-1">
                            <Heart className="w-3 h-3" />
                            {issue.upvotes}
                          </span>
                          <span className="flex items-center gap-1">
                            <Lightbulb className="w-3 h-3" />
                            {issue.solutions.length}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* Category Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#3D4A2C]">
                  <Target className="w-5 h-5" />
                  Issues by Category
                </CardTitle>
                <CardDescription>Distribution of community challenges</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {categoryStats.map((category) => (
                  <div key={category.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#3D4A2C] font-medium">{category.name}</span>
                      <span className="text-[#5A6B4A]">{category.count} issues</span>
                    </div>
                    <Progress value={(category.count / issues.length) * 100} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* User Level Card */}
            <Card className="bg-gradient-to-br from-[#3D4A2C] to-[#5A6B4A] text-white border-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Your Level
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-5xl font-bold mb-2">{user?.level || 1}</div>
                  <p className="text-sm text-white/80">Changemaker Level</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress to Level {(user?.level || 1) + 1}</span>
                    <span>
                      {user?.points || 0} / {((user?.level || 1) + 1) * 1000} pts
                    </span>
                  </div>
                  <Progress
                    value={((user?.points || 0) / (((user?.level || 1) + 1) * 1000)) * 100}
                    className="h-2 bg-white/20"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Top Contributors */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#3D4A2C]">
                  <Users className="w-5 h-5" />
                  Top Contributors
                </CardTitle>
                <CardDescription>Leading changemakers this month</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {topContributors.slice(0, 5).map((contributor, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        index === 0
                          ? "bg-[#FFD700] text-white"
                          : index === 1
                            ? "bg-[#C0C0C0] text-white"
                            : index === 2
                              ? "bg-[#CD7F32] text-white"
                              : "bg-[#C5D89D] text-[#3D4A2C]"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-[#3D4A2C] text-sm truncate">{contributor.name}</div>
                      <div className="text-xs text-[#5A6B4A]">{contributor.issues} issues raised</div>
                    </div>
                    <div className="text-sm font-semibold text-[#3D4A2C]">{contributor.points.toLocaleString()}</div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Impact Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#3D4A2C]">
                  <Calendar className="w-5 h-5" />
                  Quick Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#5A6B4A]">Total Community Issues</span>
                  <span className="text-lg font-bold text-[#3D4A2C]">{issues.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#5A6B4A]">Total Solutions</span>
                  <span className="text-lg font-bold text-[#3D4A2C]">
                    {issues.reduce((sum, issue) => sum + issue.solutions.length, 0)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#5A6B4A]">Active Fundraisers</span>
                  <span className="text-lg font-bold text-[#3D4A2C]">{fundraisers.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#5A6B4A]">Funds Raised</span>
                  <span className="text-lg font-bold text-[#3D4A2C]">
                    ${fundraisers.reduce((sum, f) => sum + f.raised, 0).toLocaleString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
