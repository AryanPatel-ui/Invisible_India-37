"use client"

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ThumbsUp, MessageCircle, Plus, Filter, Lightbulb, MapPin, Calendar } from "lucide-react"
import type { Issue } from "@/lib/data-context"

export default function IssuesPage() {
  const { user } = useAuth()
  const { issues, addIssue, addSolution, addComment, upvoteIssue, upvoteSolution } = useData()
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null)
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [solutionDialogOpen, setSolutionDialogOpen] = useState(false)

  const [newIssue, setNewIssue] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    severity: "medium" as const,
  })

  const [newSolution, setNewSolution] = useState("")
  const [newComment, setNewComment] = useState("")

  const filteredIssues = issues.filter((issue) => {
    if (filterCategory !== "all" && issue.category !== filterCategory) return false
    if (filterStatus !== "all" && issue.status !== filterStatus) return false
    return true
  })

  const handleCreateIssue = () => {
    if (!user || !newIssue.title || !newIssue.description) return

    addIssue({
      ...newIssue,
      createdBy: user.id,
      createdByName: user.name,
      status: "open",
    })

    setNewIssue({
      title: "",
      description: "",
      category: "",
      location: "",
      severity: "medium",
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
      case "open":
        return "bg-gray-100 text-gray-800 border-gray-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  return (
    <div className="min-h-screen bg-[#F6F0D7]">
      <NavBar />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#3D4A2C] text-balance">Community Issues</h1>
            <p className="text-[#5A6B4A] mt-1">Raise awareness and find solutions together</p>
          </div>

          <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C] font-semibold">
                <Plus className="w-4 h-4 mr-2" />
                Raise Issue
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Raise a New Issue</DialogTitle>
                <DialogDescription>Share a problem that needs community attention and solutions.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Issue Title</Label>
                  <Input
                    id="title"
                    value={newIssue.title}
                    onChange={(e) => setNewIssue({ ...newIssue, title: e.target.value })}
                    placeholder="Brief, descriptive title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newIssue.description}
                    onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })}
                    placeholder="Provide details about the issue..."
                    rows={4}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      value={newIssue.category}
                      onChange={(e) => setNewIssue({ ...newIssue, category: e.target.value })}
                      placeholder="e.g., Education, Health"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={newIssue.location}
                      onChange={(e) => setNewIssue({ ...newIssue, location: e.target.value })}
                      placeholder="Where is this issue?"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="severity">Severity</Label>
                  <Select
                    value={newIssue.severity}
                    onValueChange={(v: any) => setNewIssue({ ...newIssue, severity: v })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={handleCreateIssue}
                  className="w-full bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C] font-semibold"
                >
                  Submit Issue
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-[180px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Water & Sanitation">Water & Sanitation</SelectItem>
              <SelectItem value="Employment">Employment</SelectItem>
              <SelectItem value="Environment">Environment</SelectItem>
              <SelectItem value="Education">Education</SelectItem>
              <SelectItem value="Health">Health</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[180px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-6">
          {filteredIssues.map((issue) => (
            <Card
              key={issue.id}
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedIssue(issue)}
            >
              <CardHeader>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-xl text-[#3D4A2C] mb-2">{issue.title}</CardTitle>
                    <CardDescription className="text-base">{issue.description}</CardDescription>
                  </div>
                  <Badge className={getSeverityColor(issue.severity)}>{issue.severity}</Badge>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge variant="outline">{issue.category}</Badge>
                  <Badge className={getStatusColor(issue.status)}>{issue.status}</Badge>
                  <div className="flex items-center gap-1 text-sm text-[#5A6B4A]">
                    <MapPin className="w-4 h-4" />
                    {issue.location}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-[#5A6B4A]">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        upvoteIssue(issue.id)
                      }}
                      className="flex items-center gap-1 hover:text-[#3D4A2C] transition-colors"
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
                  <div className="flex items-center gap-2 text-xs text-[#5A6B4A]">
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
        <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
          {selectedIssue && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <DialogTitle className="text-2xl text-[#3D4A2C] mb-2">{selectedIssue.title}</DialogTitle>
                    <DialogDescription className="text-base">{selectedIssue.description}</DialogDescription>
                  </div>
                  <Badge className={getSeverityColor(selectedIssue.severity)}>{selectedIssue.severity}</Badge>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge variant="outline">{selectedIssue.category}</Badge>
                  <Badge className={getStatusColor(selectedIssue.status)}>{selectedIssue.status}</Badge>
                  <div className="flex items-center gap-1 text-sm text-[#5A6B4A]">
                    <MapPin className="w-4 h-4" />
                    {selectedIssue.location}
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6 py-4">
                <div className="flex items-center gap-4">
                  <Button onClick={() => upvoteIssue(selectedIssue.id)} variant="outline" size="sm" className="gap-2">
                    <ThumbsUp className="w-4 h-4" />
                    Upvote ({selectedIssue.upvotes})
                  </Button>
                  <Dialog open={solutionDialogOpen} onOpenChange={setSolutionDialogOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" className="bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C] gap-2">
                        <Lightbulb className="w-4 h-4" />
                        Propose Solution
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Propose a Solution</DialogTitle>
                        <DialogDescription>Share your idea for solving this issue</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <Textarea
                          value={newSolution}
                          onChange={(e) => setNewSolution(e.target.value)}
                          placeholder="Describe your proposed solution..."
                          rows={5}
                        />
                        <Button
                          onClick={handleAddSolution}
                          className="w-full bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C]"
                        >
                          Submit Solution
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {selectedIssue.solutions.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-[#3D4A2C] flex items-center gap-2">
                      <Lightbulb className="w-5 h-5" />
                      Proposed Solutions
                    </h3>
                    {selectedIssue.solutions.map((solution) => (
                      <Card key={solution.id} className="bg-[#F6F0D7]">
                        <CardContent className="pt-4">
                          <p className="text-[#3D4A2C] mb-3">{solution.description}</p>
                          <div className="flex items-center justify-between">
                            <div className="text-sm text-[#5A6B4A]">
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
                  <h3 className="text-lg font-semibold text-[#3D4A2C] flex items-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    Comments
                  </h3>
                  <div className="space-y-2">
                    <Textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment..."
                      rows={3}
                    />
                    <Button
                      onClick={handleAddComment}
                      size="sm"
                      className="bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C]"
                    >
                      Post Comment
                    </Button>
                  </div>
                  {selectedIssue.comments.length > 0 && (
                    <div className="space-y-2 mt-4">
                      {selectedIssue.comments.map((comment) => (
                        <Card key={comment.id} className="bg-white">
                          <CardContent className="pt-4">
                            <p className="text-[#3D4A2C] mb-2">{comment.text}</p>
                            <div className="text-xs text-[#5A6B4A]">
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
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
