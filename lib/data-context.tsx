"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export interface Issue {
  id: string
  title: string
  description: string
  category: string
  location: string
  severity: "low" | "medium" | "high" | "critical"
  status: "open" | "in-progress" | "resolved"
  createdBy: string
  createdByName: string
  createdAt: string
  upvotes: number
  comments: Comment[]
  solutions: Solution[]
}

export interface Solution {
  id: string
  issueId: string
  description: string
  createdBy: string
  createdByName: string
  createdAt: string
  upvotes: number
}

export interface Comment {
  id: string
  issueId: string
  text: string
  createdBy: string
  createdByName: string
  createdAt: string
}

export interface Fundraiser {
  id: string
  title: string
  description: string
  goal: number
  raised: number
  category: string
  createdBy: string
  createdByName: string
  createdAt: string
  endDate: string
  image?: string
}

interface DataContextType {
  issues: Issue[]
  fundraisers: Fundraiser[]
  addIssue: (issue: Omit<Issue, "id" | "createdAt" | "upvotes" | "comments" | "solutions">) => void
  addSolution: (solution: Omit<Solution, "id" | "createdAt" | "upvotes">) => void
  addComment: (comment: Omit<Comment, "id" | "createdAt">) => void
  upvoteIssue: (issueId: string) => void
  upvoteSolution: (solutionId: string) => void
  addFundraiser: (fundraiser: Omit<Fundraiser, "id" | "createdAt" | "raised">) => void
  donateFundraiser: (fundraiserId: string, amount: number) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

const initialIssues: Issue[] = [
  {
    id: "1",
    title: "Lack of Clean Water Access in Rural Areas",
    description:
      "Many rural communities lack access to clean drinking water, leading to health issues and reduced quality of life.",
    category: "Water & Sanitation",
    location: "Rural Districts",
    severity: "critical",
    status: "open",
    createdBy: "user1",
    createdByName: "Sarah Johnson",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    upvotes: 245,
    comments: [],
    solutions: [
      {
        id: "s1",
        issueId: "1",
        description:
          "Install community water filtration systems and partner with local organizations for maintenance training.",
        createdBy: "user2",
        createdByName: "Mike Chen",
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        upvotes: 89,
      },
    ],
  },
  {
    id: "2",
    title: "High Youth Unemployment Rate",
    description:
      "Young people are struggling to find employment opportunities, leading to economic hardship and social issues.",
    category: "Employment",
    location: "Urban Centers",
    severity: "high",
    status: "in-progress",
    createdBy: "user3",
    createdByName: "Alex Martinez",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    upvotes: 189,
    comments: [],
    solutions: [
      {
        id: "s2",
        issueId: "2",
        description: "Create vocational training programs and connect youth with local businesses for internships.",
        createdBy: "user4",
        createdByName: "Emma Wilson",
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        upvotes: 67,
      },
    ],
  },
  {
    id: "3",
    title: "Deforestation Threatening Local Ecosystem",
    description: "Rapid deforestation is destroying wildlife habitats and contributing to climate change.",
    category: "Environment",
    location: "Forest Region",
    severity: "critical",
    status: "open",
    createdBy: "user5",
    createdByName: "David Lee",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    upvotes: 312,
    comments: [],
    solutions: [],
  },
]

const initialFundraisers: Fundraiser[] = [
  {
    id: "f1",
    title: "Build Community Library",
    description:
      "Help us build a community library to provide educational resources for children and adults in underserved areas.",
    goal: 50000,
    raised: 32400,
    category: "Education",
    createdBy: "user1",
    createdByName: "Sarah Johnson",
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "f2",
    title: "Clean Water Project",
    description: "Install water filtration systems in 10 rural villages to provide clean drinking water.",
    goal: 100000,
    raised: 78200,
    category: "Water & Sanitation",
    createdBy: "user2",
    createdByName: "Mike Chen",
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "f3",
    title: "Youth Job Training Program",
    description: "Fund vocational training for 100 unemployed youth to help them gain marketable skills.",
    goal: 75000,
    raised: 45600,
    category: "Employment",
    createdBy: "user3",
    createdByName: "Alex Martinez",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [issues, setIssues] = useState<Issue[]>([])
  const [fundraisers, setFundraisers] = useState<Fundraiser[]>([])

  useEffect(() => {
    const storedIssues = localStorage.getItem("impact-issues")
    const storedFundraisers = localStorage.getItem("impact-fundraisers")

    if (storedIssues) {
      setIssues(JSON.parse(storedIssues))
    } else {
      setIssues(initialIssues)
      localStorage.setItem("impact-issues", JSON.stringify(initialIssues))
    }

    if (storedFundraisers) {
      setFundraisers(JSON.parse(storedFundraisers))
    } else {
      setFundraisers(initialFundraisers)
      localStorage.setItem("impact-fundraisers", JSON.stringify(initialFundraisers))
    }
  }, [])

  const addIssue = (issue: Omit<Issue, "id" | "createdAt" | "upvotes" | "comments" | "solutions">) => {
    const newIssue: Issue = {
      ...issue,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      upvotes: 0,
      comments: [],
      solutions: [],
    }
    const updatedIssues = [newIssue, ...issues]
    setIssues(updatedIssues)
    localStorage.setItem("impact-issues", JSON.stringify(updatedIssues))
  }

  const addSolution = (solution: Omit<Solution, "id" | "createdAt" | "upvotes">) => {
    const newSolution: Solution = {
      ...solution,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      upvotes: 0,
    }
    const updatedIssues = issues.map((issue) =>
      issue.id === solution.issueId ? { ...issue, solutions: [...issue.solutions, newSolution] } : issue,
    )
    setIssues(updatedIssues)
    localStorage.setItem("impact-issues", JSON.stringify(updatedIssues))
  }

  const addComment = (comment: Omit<Comment, "id" | "createdAt">) => {
    const newComment: Comment = {
      ...comment,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    }
    const updatedIssues = issues.map((issue) =>
      issue.id === comment.issueId ? { ...issue, comments: [...issue.comments, newComment] } : issue,
    )
    setIssues(updatedIssues)
    localStorage.setItem("impact-issues", JSON.stringify(updatedIssues))
  }

  const upvoteIssue = (issueId: string) => {
    const updatedIssues = issues.map((issue) =>
      issue.id === issueId ? { ...issue, upvotes: issue.upvotes + 1 } : issue,
    )
    setIssues(updatedIssues)
    localStorage.setItem("impact-issues", JSON.stringify(updatedIssues))
  }

  const upvoteSolution = (solutionId: string) => {
    const updatedIssues = issues.map((issue) => ({
      ...issue,
      solutions: issue.solutions.map((solution) =>
        solution.id === solutionId ? { ...solution, upvotes: solution.upvotes + 1 } : solution,
      ),
    }))
    setIssues(updatedIssues)
    localStorage.setItem("impact-issues", JSON.stringify(updatedIssues))
  }

  const addFundraiser = (fundraiser: Omit<Fundraiser, "id" | "createdAt" | "raised">) => {
    const newFundraiser: Fundraiser = {
      ...fundraiser,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      raised: 0,
    }
    const updatedFundraisers = [newFundraiser, ...fundraisers]
    setFundraisers(updatedFundraisers)
    localStorage.setItem("impact-fundraisers", JSON.stringify(updatedFundraisers))
  }

  const donateFundraiser = (fundraiserId: string, amount: number) => {
    const updatedFundraisers = fundraisers.map((fundraiser) =>
      fundraiser.id === fundraiserId ? { ...fundraiser, raised: fundraiser.raised + amount } : fundraiser,
    )
    setFundraisers(updatedFundraisers)
    localStorage.setItem("impact-fundraisers", JSON.stringify(updatedFundraisers))
  }

  return (
    <DataContext.Provider
      value={{
        issues,
        fundraisers,
        addIssue,
        addSolution,
        addComment,
        upvoteIssue,
        upvoteSolution,
        addFundraiser,
        donateFundraiser,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}
