"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { NavBar } from "@/components/nav-bar"
import { ProtectedRoute } from "@/components/protected-route"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DollarSign, Plus, Calendar, Users, TrendingUp, Heart, Target } from "lucide-react"
import type { Fundraiser } from "@/lib/data-context"

const formatIndianRupees = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function FundraisersPage() {
  const { user } = useAuth()
  const { fundraisers, addFundraiser, donateFundraiser } = useData()
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [donateDialogOpen, setDonateDialogOpen] = useState(false)
  const [selectedFundraiser, setSelectedFundraiser] = useState<Fundraiser | null>(null)
  const [donationAmount, setDonationAmount] = useState("")

  const [newFundraiser, setNewFundraiser] = useState({
    title: "",
    description: "",
    goal: "",
    category: "",
    endDate: "",
  })

  const handleCreateFundraiser = () => {
    if (!user || !newFundraiser.title || !newFundraiser.description || !newFundraiser.goal) return

    alert(
      `Fundraiser Request Submitted!\n\nYour fundraiser "${newFundraiser.title}" has been submitted for approval.\n\nYou will receive an email confirmation once the fundraiser is reviewed and approved by our team. This typically takes 24-48 hours.\n\nThank you for your patience!`,
    )

    // Reset form
    setNewFundraiser({
      title: "",
      description: "",
      goal: "",
      category: "",
      endDate: "",
    })
    setCreateDialogOpen(false)

    // Note: In production, this would send to an approval queue/email system
    // For now, we're not adding to the fundraisers list
  }

  const handleDonate = () => {
    if (!selectedFundraiser || !donationAmount) return

    const amount = Number.parseFloat(donationAmount)
    if (isNaN(amount) || amount <= 0) return

    donateFundraiser(selectedFundraiser.id, amount)
    setDonationAmount("")
    setDonateDialogOpen(false)
    setSelectedFundraiser(null)
  }

  const getDaysRemaining = (endDate: string) => {
    const days = Math.ceil((new Date(endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    return Math.max(0, days)
  }

  const getProgressPercentage = (raised: number, goal: number) => {
    return Math.min((raised / goal) * 100, 100)
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <NavBar />

        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-headline font-black text-foreground">Fundraisers</h1>
              <p className="text-muted-foreground mt-1 font-body">
                Support causes that matter and create your own campaigns
              </p>
            </div>

            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-mono uppercase tracking-wide border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(30,30,30,1)]">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Fundraiser
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Request a Fundraiser</DialogTitle>
                  <DialogDescription>Submit your campaign proposal for review and approval</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="fundraiser-title">Campaign Title</Label>
                    <Input
                      id="fundraiser-title"
                      value={newFundraiser.title}
                      onChange={(e) => setNewFundraiser({ ...newFundraiser, title: e.target.value })}
                      placeholder="Give your campaign a compelling title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fundraiser-description">Description</Label>
                    <Textarea
                      id="fundraiser-description"
                      value={newFundraiser.description}
                      onChange={(e) => setNewFundraiser({ ...newFundraiser, description: e.target.value })}
                      placeholder="Explain what you're raising funds for and how they'll be used..."
                      rows={4}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fundraiser-goal">Funding Goal (₹)</Label>
                      <Input
                        id="fundraiser-goal"
                        type="number"
                        value={newFundraiser.goal}
                        onChange={(e) => setNewFundraiser({ ...newFundraiser, goal: e.target.value })}
                        placeholder="50000"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fundraiser-category">Category</Label>
                      <Input
                        id="fundraiser-category"
                        value={newFundraiser.category}
                        onChange={(e) => setNewFundraiser({ ...newFundraiser, category: e.target.value })}
                        placeholder="e.g., Education, Health"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fundraiser-endDate">End Date</Label>
                    <Input
                      id="fundraiser-endDate"
                      type="date"
                      value={newFundraiser.endDate}
                      onChange={(e) => setNewFundraiser({ ...newFundraiser, endDate: e.target.value })}
                    />
                  </div>
                  <Button
                    onClick={handleCreateFundraiser}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-mono uppercase tracking-wide border-2 border-foreground"
                  >
                    Submit for Approval
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats Overview */}
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Total Raised
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">
                  {formatIndianRupees(fundraisers.reduce((sum, f) => sum + f.raised, 0))}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Across all campaigns</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Active Campaigns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{fundraisers.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Currently accepting donations</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Success Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">
                  {Math.round(
                    (fundraisers.filter((f) => f.raised >= f.goal).length / Math.max(fundraisers.length, 1)) * 100,
                  )}
                  %
                </div>
                <p className="text-xs text-muted-foreground mt-1">Campaigns reached goal</p>
              </CardContent>
            </Card>
          </div>

          {/* Fundraiser Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fundraisers.map((fundraiser) => {
              const progressPercentage = getProgressPercentage(fundraiser.raised, fundraiser.goal)
              const daysRemaining = getDaysRemaining(fundraiser.endDate)
              const isFullyFunded = fundraiser.raised >= fundraiser.goal

              return (
                <Card key={fundraiser.id} className="flex flex-col hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <Badge variant="outline">{fundraiser.category}</Badge>
                      {isFullyFunded && (
                        <Badge className="bg-green-100 text-green-800 border-green-300">Fully Funded</Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl text-foreground">{fundraiser.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{fundraiser.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-between">
                    <div className="space-y-4 mb-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-semibold text-foreground">{Math.round(progressPercentage)}%</span>
                        </div>
                        <Progress value={progressPercentage} className="h-2" />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <div className="text-2xl font-bold text-foreground">
                            {formatIndianRupees(fundraiser.raised)}
                          </div>
                          <div className="text-xs text-muted-foreground">raised</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-foreground">
                            {formatIndianRupees(fundraiser.goal)}
                          </div>
                          <div className="text-xs text-muted-foreground">goal</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {daysRemaining} days left
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {fundraiser.createdByName}
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => {
                        setSelectedFundraiser(fundraiser)
                        setDonateDialogOpen(true)
                      }}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-mono uppercase tracking-wide border-2 border-foreground"
                    >
                      <Heart className="w-4 h-4 mr-2" />
                      Donate Now
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </main>

        {/* Donation Dialog */}
        <Dialog open={donateDialogOpen} onOpenChange={setDonateDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            {selectedFundraiser && (
              <>
                <DialogHeader>
                  <DialogTitle>Support {selectedFundraiser.title}</DialogTitle>
                  <DialogDescription>Every contribution makes a difference</DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="p-4 rounded-lg bg-background space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Current Progress</span>
                      <span className="text-sm font-semibold text-foreground">
                        {Math.round(getProgressPercentage(selectedFundraiser.raised, selectedFundraiser.goal))}%
                      </span>
                    </div>
                    <Progress value={getProgressPercentage(selectedFundraiser.raised, selectedFundraiser.goal)} />
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground font-semibold">
                        {formatIndianRupees(selectedFundraiser.raised)}
                      </span>
                      <span className="text-muted-foreground">of {formatIndianRupees(selectedFundraiser.goal)}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="donation-amount">Donation Amount (₹)</Label>
                    <Input
                      id="donation-amount"
                      type="number"
                      value={donationAmount}
                      onChange={(e) => setDonationAmount(e.target.value)}
                      placeholder="Enter amount"
                      min="1"
                    />
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {[500, 1000, 2500, 5000].map((amount) => (
                      <Button
                        key={amount}
                        variant="outline"
                        size="sm"
                        onClick={() => setDonationAmount(amount.toString())}
                        className="border-foreground text-foreground hover:bg-primary"
                      >
                        ₹{amount}
                      </Button>
                    ))}
                  </div>

                  <Button
                    onClick={handleDonate}
                    disabled={!donationAmount || Number.parseFloat(donationAmount) <= 0}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-mono uppercase tracking-wide border-2 border-foreground"
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Donate {donationAmount ? formatIndianRupees(Number.parseFloat(donationAmount)) : "₹0"}
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedRoute>
  )
}
