"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { NavBar } from "@/components/nav-bar"
import { ProtectedRoute } from "@/components/protected-route"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Send, Bot, User, Sparkles, Lightbulb, AlertCircle, TrendingUp } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function ChatPage() {
  const { user } = useAuth()
  const { issues, fundraisers } = useData()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your ImpactHub AI assistant. I can help you understand community issues, suggest solutions, guide you through creating fundraisers, or answer questions about the platform. How can I help you make a difference today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Issue-related queries
    if (lowerMessage.includes("issue") || lowerMessage.includes("problem")) {
      if (lowerMessage.includes("create") || lowerMessage.includes("raise")) {
        return "To raise a new issue, navigate to the Issues page and click 'Raise Issue'. Make sure to provide a clear title, detailed description, select the appropriate category, specify the location, and set the severity level. The more details you provide, the better the community can understand and help solve the problem."
      }
      if (lowerMessage.includes("how many") || lowerMessage.includes("count")) {
        return `There are currently ${issues.length} active issues in the community. The most common categories are ${
          issues.length > 0
            ? issues
                .map((i) => i.category)
                .filter((v, i, a) => a.indexOf(v) === i)
                .slice(0, 3)
                .join(", ")
            : "various categories"
        }. You can view and contribute to any of these issues on the Issues page.`
      }
      return `Our community has ${issues.length} active issues covering topics like water access, employment, environment, education, and healthcare. You can browse all issues, propose solutions, or raise new ones. Each issue can receive upvotes and solutions from the community.`
    }

    // Solution-related queries
    if (lowerMessage.includes("solution") || lowerMessage.includes("solve")) {
      const totalSolutions = issues.reduce((sum, issue) => sum + issue.solutions.length, 0)
      return `The community has proposed ${totalSolutions} solutions across all issues! To add your solution, open any issue and click 'Propose Solution'. Describe your idea clearly and how it addresses the problem. Solutions with more upvotes gain visibility and help guide real-world actions.`
    }

    // Fundraiser queries
    if (lowerMessage.includes("fundraiser") || lowerMessage.includes("donation") || lowerMessage.includes("fund")) {
      if (lowerMessage.includes("create") || lowerMessage.includes("start")) {
        return "To create a fundraiser, go to the Fundraisers page and click 'Create Fundraiser'. You'll need to provide a compelling title, detailed description, funding goal, category, and end date. Be specific about how the funds will be used to maximize donor trust and contributions."
      }
      const totalRaised = fundraisers.reduce((sum, f) => sum + f.raised, 0)
      return `Our community has ${fundraisers.length} active fundraisers and has raised $${totalRaised.toLocaleString()} so far! You can browse campaigns on the Fundraisers page and donate to causes that matter to you. Every contribution makes a real difference.`
    }

    // Points and rewards
    if (lowerMessage.includes("point") || lowerMessage.includes("reward") || lowerMessage.includes("earn")) {
      return "You can earn points in several ways: Raise an issue (+50 pts), propose a solution (+75 pts), receive upvotes (+10 pts each), and create fundraisers (+100 pts). Use your points to redeem rewards like profile badges, featured contributor status, priority support, and more on the Rewards page!"
    }

    // Leaderboard
    if (lowerMessage.includes("leaderboard") || lowerMessage.includes("ranking") || lowerMessage.includes("top")) {
      return "Check out the Rewards page to see the community leaderboard! The top contributors are ranked by their total impact points. You can climb the rankings by staying active - raising issues, proposing solutions, getting upvotes, and creating successful fundraisers."
    }

    // Profile and stats
    if (lowerMessage.includes("profile") || lowerMessage.includes("stats") || lowerMessage.includes("my impact")) {
      const myIssues = issues.filter((i) => i.createdBy === user?.id).length
      return `${user?.name}, you currently have ${user?.points || 0} points at Level ${user?.level || 1}. You've raised ${myIssues} issues and are making a real difference! View your detailed impact dashboard to see your full contribution breakdown and track your progress.`
    }

    // Impact dashboard
    if (lowerMessage.includes("dashboard") || lowerMessage.includes("impact")) {
      return "Your Impact Dashboard shows your comprehensive contribution statistics including your impact score, issues raised, solutions proposed, funds raised, and community rankings. It also displays recent activity and category breakdowns. Visit the dashboard to track your progress and see how you're making a difference!"
    }

    // Getting started
    if (
      lowerMessage.includes("start") ||
      lowerMessage.includes("begin") ||
      lowerMessage.includes("help") ||
      lowerMessage.includes("how")
    ) {
      return "Great question! Here's how to get started on ImpactHub: 1) Explore the Issues page to see community challenges, 2) Upvote issues you care about or propose solutions, 3) Create your own fundraiser for a cause you believe in, 4) Earn points for your contributions, and 5) Redeem rewards as you level up. Every action you take creates real positive impact!"
    }

    // Categories
    if (lowerMessage.includes("category") || lowerMessage.includes("categories") || lowerMessage.includes("topic")) {
      return "ImpactHub covers multiple impact categories including Water & Sanitation, Employment, Environment, Education, and Health. You can filter issues and fundraisers by category to focus on causes that matter most to you. Each category represents critical challenges facing our communities."
    }

    // General platform info
    if (
      lowerMessage.includes("what is") ||
      lowerMessage.includes("about") ||
      lowerMessage.includes("platform") ||
      lowerMessage.includes("impacthub")
    ) {
      return "ImpactHub is a community-driven platform where people come together to raise awareness about social issues, propose solutions, and fundraise for causes that matter. Our mission is to empower changemakers like you to create real positive impact in your community. Join thousands of users making a difference every day!"
    }

    // Default response
    return "I'm here to help you navigate ImpactHub! You can ask me about raising issues, proposing solutions, creating fundraisers, earning points and rewards, checking the leaderboard, or understanding your impact. What would you like to know more about?"
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(
      () => {
        const response = generateResponse(input)
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: response,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, aiMessage])
        setIsTyping(false)
      },
      1000 + Math.random() * 1000,
    )
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const suggestedQuestions = [
    "How do I raise an issue?",
    "What are the active fundraisers?",
    "How can I earn points?",
    "Show me my impact stats",
  ]

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#F6F0D7]">
        <NavBar />

        <main className="max-w-5xl mx-auto px-4 py-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-[#3D4A2C] text-balance flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-[#C5D89D]" />
              AI Assistant
            </h1>
            <p className="text-[#5A6B4A] mt-1">Get help, insights, and guidance for making an impact</p>
          </div>

          <Card className="mb-4">
            <CardContent className="p-6">
              {/* Messages */}
              <div className="space-y-4 mb-6 max-h-[60vh] overflow-y-auto">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {message.role === "assistant" && (
                      <div className="w-10 h-10 rounded-full bg-[#C5D89D] flex items-center justify-center flex-shrink-0">
                        <Bot className="w-6 h-6 text-[#3D4A2C]" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.role === "user"
                          ? "bg-[#C5D89D] text-[#3D4A2C]"
                          : "bg-white border border-[#C5D89D] text-[#3D4A2C]"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.content}</p>
                      <span className="text-xs opacity-60 mt-1 block">
                        {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                    {message.role === "user" && (
                      <div className="w-10 h-10 rounded-full bg-[#3D4A2C] flex items-center justify-center flex-shrink-0">
                        <User className="w-6 h-6 text-white" />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-10 h-10 rounded-full bg-[#C5D89D] flex items-center justify-center flex-shrink-0">
                      <Bot className="w-6 h-6 text-[#3D4A2C]" />
                    </div>
                    <div className="bg-white border border-[#C5D89D] rounded-2xl px-4 py-3">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-[#C5D89D] rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-[#C5D89D] rounded-full animate-bounce [animation-delay:0.2s]" />
                        <div className="w-2 h-2 bg-[#C5D89D] rounded-full animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggested Questions */}
              {messages.length === 1 && (
                <div className="mb-4">
                  <p className="text-sm text-[#5A6B4A] mb-3">Suggested questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.map((question, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="cursor-pointer hover:bg-[#C5D89D] transition-colors py-2 px-3"
                        onClick={() => {
                          setInput(question)
                          handleSend()
                        }}
                      >
                        {question}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="flex gap-2">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ask me anything about ImpactHub..."
                  className="min-h-[60px] resize-none"
                  rows={2}
                />
                <Button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="bg-[#C5D89D] hover:bg-[#A8B88A] text-[#3D4A2C] px-6 flex-shrink-0"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid sm:grid-cols-3 gap-4">
            <Card className="bg-white/60 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C5D89D] flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 text-[#3D4A2C]" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#3D4A2C]">{issues.length}</div>
                    <div className="text-sm text-[#5A6B4A]">Active Issues</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/60 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C5D89D] flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-[#3D4A2C]" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#3D4A2C]">
                      {issues.reduce((sum, issue) => sum + issue.solutions.length, 0)}
                    </div>
                    <div className="text-sm text-[#5A6B4A]">Solutions Proposed</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/60 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C5D89D] flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-[#3D4A2C]" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#3D4A2C]">{fundraisers.length}</div>
                    <div className="text-sm text-[#5A6B4A]">Active Fundraisers</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
