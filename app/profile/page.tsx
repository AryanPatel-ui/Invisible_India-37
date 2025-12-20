"use client"

import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { NavBar } from "@/components/nav-bar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Award, TrendingUp, AlertCircle, Lightbulb, DollarSign, Calendar, Edit } from "lucide-react"

export default function ProfilePage() {
  const { user } = useAuth()
  const { issues, fundraisers } = useData()

  const myIssues = issues.filter((issue) => issue.createdBy === user?.id)
  const mySolutions = issues.flatMap((issue) => issue.solutions.filter((solution) => solution.createdBy === user?.id))
  const myFundraisers = fundraisers.filter((f) => f.createdBy === user?.id)

  const totalUpvotes = myIssues.reduce((sum, issue) => sum + issue.upvotes, 0)
  const solutionUpvotes = mySolutions.reduce((sum, solution) => sum + solution.upvotes, 0)
  const totalRaised = myFundraisers.reduce((sum, f) => sum + f.raised, 0)

  const memberSince = new Date(Date.now() - 45 * 24 * 60 * 60 * 1000)

  return (
    <div className="min-h-screen bg-[#F6F0D7]">
      <NavBar />

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Avatar className="h-24 w-24 ring-4 ring-[#C5D89D]">
                <AvatarFallback className="bg-[#3D4A2C] text-white text-3xl">
                  {user?.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-3xl font-bold text-[#3D4A2C] mb-2">{user?.name}</h1>
                <p className="text-[#5A6B4A] mb-3">{user?.email}</p>
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                  <Badge className="bg-[#C5D89D] text-[#3D4A2C]">Level {user?.level}</Badge>
                  <Badge variant="outline">Changemaker</Badge>
                  <Badge variant="outline">{user?.points} Points</Badge>
                </div>
              </div>

              <Button variant="outline" className="border-[#C5D89D] text-[#3D4A2C] bg-transparent">
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#3D4A2C]">
                <TrendingUp className="w-5 h-5" />
                Impact Summary
              </CardTitle>
              <CardDescription>Your contributions at a glance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center p-3 rounded-lg bg-[#F6F0D7]">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-[#C5D89D]" />
                  <span className="text-[#3D4A2C]">Issues Raised</span>
                </div>
                <span className="text-xl font-bold text-[#3D4A2C]">{myIssues.length}</span>
              </div>

              <div className="flex justify-between items-center p-3 rounded-lg bg-[#F6F0D7]">
                <div className="flex items-center gap-3">
                  <Lightbulb className="w-5 h-5 text-[#C5D89D]" />
                  <span className="text-[#3D4A2C]">Solutions Proposed</span>
                </div>
                <span className="text-xl font-bold text-[#3D4A2C]">{mySolutions.length}</span>
              </div>

              <div className="flex justify-between items-center p-3 rounded-lg bg-[#F6F0D7]">
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-[#C5D89D]" />
                  <span className="text-[#3D4A2C]">Funds Raised</span>
                </div>
                <span className="text-xl font-bold text-[#3D4A2C]">${totalRaised.toLocaleString()}</span>
              </div>

              <div className="flex justify-between items-center p-3 rounded-lg bg-[#F6F0D7]">
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-[#C5D89D]" />
                  <span className="text-[#3D4A2C]">Total Upvotes</span>
                </div>
                <span className="text-xl font-bold text-[#3D4A2C]">{totalUpvotes + solutionUpvotes}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#3D4A2C]">
                <Calendar className="w-5 h-5" />
                Activity Timeline
              </CardTitle>
              <CardDescription>Your journey on ImpactHub</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#C5D89D] rounded-full mt-2" />
                <div>
                  <div className="font-semibold text-[#3D4A2C]">Joined ImpactHub</div>
                  <div className="text-sm text-[#5A6B4A]">{memberSince.toLocaleDateString()}</div>
                </div>
              </div>

              {myIssues.length > 0 && (
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#C5D89D] rounded-full mt-2" />
                  <div>
                    <div className="font-semibold text-[#3D4A2C]">First Issue Raised</div>
                    <div className="text-sm text-[#5A6B4A]">
                      {new Date(myIssues[myIssues.length - 1].createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              )}

              {mySolutions.length > 0 && (
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#C5D89D] rounded-full mt-2" />
                  <div>
                    <div className="font-semibold text-[#3D4A2C]">First Solution Proposed</div>
                    <div className="text-sm text-[#5A6B4A]">
                      {new Date(mySolutions[mySolutions.length - 1].createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              )}

              {myFundraisers.length > 0 && (
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#C5D89D] rounded-full mt-2" />
                  <div>
                    <div className="font-semibold text-[#3D4A2C]">First Fundraiser Created</div>
                    <div className="text-sm text-[#5A6B4A]">
                      {new Date(myFundraisers[myFundraisers.length - 1].createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#C5D89D] rounded-full mt-2" />
                <div>
                  <div className="font-semibold text-[#3D4A2C]">Reached Level {user?.level}</div>
                  <div className="text-sm text-[#5A6B4A]">Keep up the great work!</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {myIssues.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-[#3D4A2C]">Your Issues</CardTitle>
              <CardDescription>Issues you've raised in the community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {myIssues.slice(0, 5).map((issue) => (
                  <div key={issue.id} className="p-4 rounded-lg bg-[#F6F0D7] hover:bg-[#E8DFC4] transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-[#3D4A2C]">{issue.title}</h4>
                      <Badge variant="outline">{issue.status}</Badge>
                    </div>
                    <p className="text-sm text-[#5A6B4A] mb-2 line-clamp-2">{issue.description}</p>
                    <div className="flex items-center gap-4 text-xs text-[#5A6B4A]">
                      <span>{issue.upvotes} upvotes</span>
                      <span>{issue.solutions.length} solutions</span>
                      <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {myFundraisers.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-[#3D4A2C]">Your Fundraisers</CardTitle>
              <CardDescription>Campaigns you've created</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {myFundraisers.map((fundraiser) => (
                  <div key={fundraiser.id} className="p-4 rounded-lg bg-[#F6F0D7] hover:bg-[#E8DFC4] transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-[#3D4A2C]">{fundraiser.title}</h4>
                      <Badge variant="outline">{fundraiser.category}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-[#5A6B4A]">
                      <span className="font-semibold">${fundraiser.raised.toLocaleString()}</span>
                      <span>of ${fundraiser.goal.toLocaleString()}</span>
                      <span>{Math.round((fundraiser.raised / fundraiser.goal) * 100)}% funded</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
