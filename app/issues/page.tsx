"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { NavBar } from "@/components/nav-bar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  CheckCircle2,
  Plus,
  Filter,
  MapPin,
  Users,
  ThumbsUp,
  MessageCircle,
  Lightbulb,
  Calendar,
  Clock,
  AlertTriangle,
  Trash2,
} from "lucide-react"
import type { Issue } from "@/lib/data-context"
import ProtectedRoute from "@/components/protected-route" // Import ProtectedRoute

export default function IssuesPage() {
  const { user } = useAuth()
  const { issues, addIssue, deleteIssue, addSolution, addComment, upvoteIssue, upvoteSolution } = useData()
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null)
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("active")
  const [showFixable30Days, setShowFixable30Days] = useState(false)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [solutionDialogOpen, setSolutionDialogOpen] = useState(false)

  const [newIssue, setNewIssue] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    severity: "medium" as const,
    responsibleAuthority: "",
    estimatedImpact: 10,
    fixableIn30Days: false,
    proofUrl: "",
  })

  const [newSolution, setNewSolution] = useState("")
  const [newComment, setNewComment] = useState("")

  const filteredIssues = issues.filter((issue) => {
    if (filterCategory !== "all" && issue.category !== filterCategory) return false
    if (filterStatus === "active" && issue.status === "resolved") return false
    if (filterStatus !== "all" && filterStatus !== "active" && issue.status !== filterStatus) return false
    if (showFixable30Days && !issue.fixableIn30Days) return false
    return true
  })

  const handleCreateIssue = () => {
    if (!user || !newIssue.title || !newIssue.description || !newIssue.location || !newIssue.responsibleAuthority)
      return

    addIssue({
      ...newIssue,
      createdBy: user.id,
      createdByName: user.name,
      status: "raised",
    })

    setNewIssue({
      title: "",
      description: "",
      category: "",
      location: "",
      severity: "medium",
      responsibleAuthority: "",
      estimatedImpact: 10,
      fixableIn30Days: false,
      proofUrl: "",
    })
    setCreateDialogOpen(false)
  }

  const handleAddSolution = () => {
    if (!user || !selectedIssue || !newSolution) return

    addSolution({
      issueId: selectedIssue.id,
      description: newSolution,
      createdBy: user.id,
      createdByName: user.name,
    })

    setNewSolution("")
    setSolutionDialogOpen(false)
  }

  const handleAddComment = () => {
    if (!user || !selectedIssue || !newComment) return

    addComment({
      issueId: selectedIssue.id,
      text: newComment,
      createdBy: user.id,
      createdByName: user.name,
    })

    setNewComment("")
  }

  const handleDeleteIssue = (issueId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (!user) return

    if (window.confirm("Are you sure you want to delete this issue? This action cannot be undone.")) {
      const success = deleteIssue(issueId, user.id)
      if (success) {
        if (selectedIssue?.id === issueId) {
          setSelectedIssue(null)
        }
      } else {
        alert("You can only delete issues that you created.")
      }
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-300"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-300"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      case "low":
        return "bg-green-100 text-green-800 border-green-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "bg-green-100 text-green-800 border-green-300"
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-300"
      case "verified":
        return "bg-purple-100 text-purple-800 border-purple-300"
      case "raised":
        return "bg-gray-100 text-gray-800 border-gray-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "resolved":
        return <CheckCircle2 className="w-4 h-4" />
      case "in-progress":
        return <Clock className="w-4 h-4" />
      case "verified":
        return <AlertTriangle className="w-4 h-4" />
      case "raised":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return null
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <NavBar />

        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-headline font-black text-foreground">Civic Issues</h1>
              <p className="text-muted-foreground mt-1 font-body">
                Report local problems with proof and accountability
              </p>
            </div>

            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-mono uppercase tracking-wide border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(30,30,30,1)]">
                  <Plus className="w-4 h-4 mr-2" />
                  Report Issue
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[650px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Report a Civic Issue</DialogTitle>
                  <DialogDescription>
                    All issues must be verifiable, location-specific, and actionable. Political opinions and abstract
                    complaints are not allowed.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Issue Title *</Label>
                    <Input
                      id="title"
                      value={newIssue.title}
                      onChange={(e) => setNewIssue({ ...newIssue, title: e.target.value })}
                      placeholder="Be specific: 'Broken street lights on Main Rd' not 'Bad lighting'"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Detailed Description *</Label>
                    <Textarea
                      id="description"
                      value={newIssue.description}
                      onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })}
                      placeholder="Include: What exactly is broken? Since when? What's the impact? How many people affected?"
                      rows={5}
                    />
                    <p className="text-xs text-[#5A6B4A]">Be factual and specific. Include measurable details.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select
                        value={newIssue.category}
                        onValueChange={(v) => setNewIssue({ ...newIssue, category: v })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Roads & Infrastructure">Roads & Infrastructure</SelectItem>
                          <SelectItem value="Street Lighting">Street Lighting</SelectItem>
                          <SelectItem value="Waste Management">Waste Management</SelectItem>
                          <SelectItem value="Water Supply">Water Supply</SelectItem>
                          <SelectItem value="Public Transport">Public Transport</SelectItem>
                          <SelectItem value="Public Safety">Public Safety</SelectItem>
                          <SelectItem value="Parks & Recreation">Parks & Recreation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="severity">Severity *</Label>
                      <Select
                        value={newIssue.severity}
                        onValueChange={(v: any) => setNewIssue({ ...newIssue, severity: v })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low - Minor inconvenience</SelectItem>
                          <SelectItem value="medium">Medium - Affects daily life</SelectItem>
                          <SelectItem value="high">High - Safety/health concern</SelectItem>
                          <SelectItem value="critical">Critical - Immediate danger</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Exact Location *</Label>
                    <Input
                      id="location"
                      value={newIssue.location}
                      onChange={(e) => setNewIssue({ ...newIssue, location: e.target.value })}
                      placeholder="Street name, landmark, sector/block - be specific"
                    />
                    <p className="text-xs text-[#5A6B4A]">Example: 'Park Avenue, 200m before St. Mary's School'</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="authority">Responsible Authority *</Label>
                    <Input
                      id="authority"
                      value={newIssue.responsibleAuthority}
                      onChange={(e) => setNewIssue({ ...newIssue, responsibleAuthority: e.target.value })}
                      placeholder="Which department should fix this?"
                    />
                    <p className="text-xs text-[#5A6B4A]">
                      Example: 'Municipal Electricity Dept' or 'Public Works - Road Maintenance'
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="impact">Estimated People Impacted</Label>
                    <Input
                      id="impact"
                      type="number"
                      min="1"
                      value={newIssue.estimatedImpact}
                      onChange={(e) =>
                        setNewIssue({ ...newIssue, estimatedImpact: Number.parseInt(e.target.value) || 10 })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="proof">Proof (Photo/Video URL)</Label>
                    <Input
                      id="proof"
                      value={newIssue.proofUrl}
                      onChange={(e) => setNewIssue({ ...newIssue, proofUrl: e.target.value })}
                      placeholder="Upload photo showing the issue"
                    />
                    <p className="text-xs text-[#5A6B4A]">Proof increases credibility and verification chances</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="fixable30"
                      checked={newIssue.fixableIn30Days}
                      onChange={(e) => setNewIssue({ ...newIssue, fixableIn30Days: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <Label htmlFor="fixable30" className="text-sm cursor-pointer">
                      This can be fixed within 30 days (Quick Win)
                    </Label>
                  </div>
                  <Button
                    onClick={handleCreateIssue}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-mono uppercase tracking-wide border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(30,30,30,1)]"
                    disabled={
                      !newIssue.title || !newIssue.description || !newIssue.location || !newIssue.responsibleAuthority
                    }
                  >
                    Submit Issue for Verification
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            <Button
              variant={showFixable30Days ? "default" : "outline"}
              size="sm"
              onClick={() => setShowFixable30Days(!showFixable30Days)}
              className={showFixable30Days ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""}
            >
              <Clock className="w-4 h-4 mr-2" />
              Fixable in 30 Days
            </Button>

            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-[200px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Roads & Infrastructure">Roads & Infrastructure</SelectItem>
                <SelectItem value="Street Lighting">Street Lighting</SelectItem>
                <SelectItem value="Waste Management">Waste Management</SelectItem>
                <SelectItem value="Water Supply">Water Supply</SelectItem>
                <SelectItem value="Public Transport">Public Transport</SelectItem>
                <SelectItem value="Public Safety">Public Safety</SelectItem>
                <SelectItem value="Parks & Recreation">Parks & Recreation</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[180px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active Issues</SelectItem>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="raised">Raised</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6">
            {filteredIssues.map((issue) => (
              <Card
                key={issue.id}
                className="hover-scale smooth-hover hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setSelectedIssue(issue)}
              >
                <CardHeader>
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-2 mb-2">
                        <CardTitle className="text-xl text-foreground">{issue.title}</CardTitle>
                        {issue.fixableIn30Days && (
                          <Badge className="bg-green-100 text-green-800 text-xs">
                            <Clock className="w-3 h-3 mr-1 icon-hover-spin" />
                            30-Day Fix
                          </Badge>
                        )}
                      </div>
                      <CardDescription className="text-base">{issue.description}</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getSeverityColor(issue.severity)}>{issue.severity}</Badge>
                      {user && issue.createdBy === user.id && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => handleDeleteIssue(issue.id, e)}
                          className="h-8 w-8 p-0 hover:bg-red-100 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Badge variant="outline">{issue.category}</Badge>
                    <Badge className={getStatusColor(issue.status)}>
                      {getStatusIcon(issue.status)}
                      <span className="ml-1">{issue.status}</span>
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {issue.location}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      {issue.estimatedImpact} affected
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    <strong>Authority:</strong> {issue.responsibleAuthority}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          upvoteIssue(issue.id)
                        }}
                        className="flex items-center gap-1 hover:text-foreground transition-colors"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        {issue.upvotes}
                      </button>
                      <div className="flex items-center gap-1">
                        <Lightbulb className="w-4 h-4" />
                        {issue.solutions.length} solutions
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        {issue.comments.length} comments
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {new Date(issue.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>

        {/* Issue Detail Dialog */}
        <Dialog open={!!selectedIssue} onOpenChange={(open) => !open && setSelectedIssue(null)}>
          <DialogContent className="sm:max-w-[750px] max-h-[85vh] overflow-y-auto">
            {selectedIssue && (
              <div>
                <DialogHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-2 mb-2">
                        <DialogTitle className="text-2xl text-foreground">{selectedIssue.title}</DialogTitle>
                        {selectedIssue.fixableIn30Days && (
                          <Badge className="bg-green-100 text-green-800">
                            <Clock className="w-3 h-3 mr-1 icon-hover-spin" />
                            30-Day Priority
                          </Badge>
                        )}
                      </div>
                      <DialogDescription className="text-base">{selectedIssue.description}</DialogDescription>
                    </div>
                    <Badge className={getSeverityColor(selectedIssue.severity)}>{selectedIssue.severity}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Badge variant="outline">{selectedIssue.category}</Badge>
                    <Badge className={getStatusColor(selectedIssue.status)}>
                      {getStatusIcon(selectedIssue.status)}
                      <span className="ml-1">{selectedIssue.status}</span>
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {selectedIssue.location}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />~{selectedIssue.estimatedImpact} people affected
                    </div>
                  </div>
                  <div className="bg-background p-3 rounded-lg mt-3">
                    <p className="text-sm text-foreground">
                      <strong>Responsible Authority:</strong> {selectedIssue.responsibleAuthority}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Reported by {selectedIssue.createdByName} on{" "}
                      {new Date(selectedIssue.createdAt).toLocaleDateString()}
                    </p>
                    {selectedIssue.verifiedAt && (
                      <p className="text-xs text-green-700 mt-1">
                        ✓ Verified on {new Date(selectedIssue.verifiedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  {selectedIssue.proofUrl && (
                    <div className="mt-3">
                      <img
                        src={selectedIssue.proofUrl || "/placeholder.svg"}
                        alt="Issue proof"
                        className="w-full rounded-lg border border-foreground"
                      />
                    </div>
                  )}
                </DialogHeader>

                <div className="space-y-6 py-4">
                  <div className="flex items-center gap-4">
                    <Button onClick={() => upvoteIssue(selectedIssue.id)} variant="outline" size="sm" className="gap-2">
                      <ThumbsUp className="w-4 h-4" />
                      Support ({selectedIssue.upvotes})
                    </Button>
                    <Dialog open={solutionDialogOpen} onOpenChange={setSolutionDialogOpen}>
                      <DialogTrigger asChild>
                        <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground gap-2">
                          <Lightbulb className="w-4 h-4" />
                          Propose Solution
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Propose an Actionable Solution</DialogTitle>
                          <DialogDescription>
                            Provide specific steps, reference numbers, or actions that can help resolve this issue
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <Textarea
                            value={newSolution}
                            onChange={(e) => setNewSolution(e.target.value)}
                            placeholder="Be specific: Which department to contact? What complaint number to reference? What action to take?"
                            rows={6}
                          />
                          <Button
                            onClick={handleAddSolution}
                            className="w-full bg-primary hover:bg-primary/90 text-foreground"
                          >
                            Submit Solution
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {selectedIssue.solutions.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                        <Lightbulb className="w-5 h-5" />
                        Proposed Solutions & Actions
                      </h3>
                      {selectedIssue.solutions.map((solution) => (
                        <Card key={solution.id} className="bg-background border-foreground">
                          <CardContent className="pt-4">
                            <p className="text-foreground mb-3 whitespace-pre-wrap">{solution.description}</p>
                            <div className="flex items-center justify-between">
                              <div className="text-sm text-muted-foreground">
                                by <span className="font-medium">{solution.createdByName}</span>
                              </div>
                              <Button
                                onClick={() => upvoteSolution(solution.id)}
                                variant="ghost"
                                size="sm"
                                className="gap-1"
                              >
                                <ThumbsUp className="w-4 h-4" />
                                {solution.upvotes}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      Discussion
                    </h3>
                    <div className="space-y-2">
                      <Textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Share updates, additional details, or questions..."
                        rows={3}
                      />
                      <Button
                        onClick={handleAddComment}
                        size="sm"
                        className="bg-primary hover:bg-primary/90 text-foreground"
                      >
                        Post Comment
                      </Button>
                    </div>
                    {selectedIssue.comments.length > 0 && (
                      <div className="space-y-2 mt-4">
                        {selectedIssue.comments.map((comment) => (
                          <Card key={comment.id} className="bg-white">
                            <CardContent className="pt-4">
                              <p className="text-foreground mb-2">{comment.text}</p>
                              <div className="text-xs text-muted-foreground">
                                <span className="font-medium">{comment.createdByName}</span> •{" "}
                                {new Date(comment.createdAt).toLocaleDateString()}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedRoute>
  )
}
