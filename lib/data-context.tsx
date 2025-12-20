"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export interface Issue {
  id: string
  title: string
  description: string
  category: string
  location: string
  latitude?: number
  longitude?: number
  severity: "low" | "medium" | "high" | "critical"
  status: "raised" | "verified" | "in-progress" | "resolved"
  proofUrl?: string
  responsibleAuthority: string
  estimatedImpact: number
  createdBy: string
  createdByName: string
  createdAt: string
  verifiedAt?: string
  resolvedAt?: string
  upvotes: number
  comments: Comment[]
  solutions: Solution[]
  fixableIn30Days: boolean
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
  deleteIssue: (issueId: string, userId: string) => boolean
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
    id: "r1",
    title: "Street Lights Fixed in Malviya Nagar - Safer Evenings for Delhi Residents",
    description:
      "12 non-functional LED street lights replaced along main market road. Evening shoppers and commuters now feel safer.",
    category: "Street Lighting",
    location: "Malviya Nagar Main Market, South Delhi",
    latitude: 28.5355,
    longitude: 77.2074,
    severity: "high",
    status: "resolved",
    proofUrl: "/broken-street-lights-at-night.jpg",
    responsibleAuthority: "NDMC - Street Lighting Division",
    estimatedImpact: 1200,
    createdBy: "user2",
    createdByName: "Priya Sharma",
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    verifiedAt: new Date(Date.now() - 58 * 24 * 60 * 60 * 1000).toISOString(),
    resolvedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    upvotes: 342,
    comments: [],
    fixableIn30Days: true,
    solutions: [],
  },
  {
    id: "r2",
    title: "Potholes Repaired on Pune-Solapur Road - Smoother Commute for Thousands",
    description: "Major road resurfacing completed. 8 dangerous potholes filled near hospital junction.",
    category: "Roads & Infrastructure",
    location: "Pune-Solapur Highway, Near Hadapsar Junction",
    latitude: 18.5018,
    longitude: 73.9264,
    severity: "critical",
    status: "resolved",
    proofUrl: "/large-potholes-on-road-near-school.jpg",
    responsibleAuthority: "PWD Maharashtra - Road Division",
    estimatedImpact: 3500,
    createdBy: "user3",
    createdByName: "Rahul Deshmukh",
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    verifiedAt: new Date(Date.now() - 44 * 24 * 60 * 60 * 1000).toISOString(),
    resolvedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    upvotes: 567,
    comments: [],
    fixableIn30Days: true,
    solutions: [],
  },
  {
    id: "r3",
    title: "Daily Garbage Collection Restored in Koramangala - Cleaner Bengaluru Streets",
    description: "Municipal corporation now collects waste twice daily. Overflowing bins issue completely resolved.",
    category: "Waste Management",
    location: "Koramangala 5th Block, Bengaluru",
    latitude: 12.9352,
    longitude: 77.6193,
    severity: "medium",
    status: "resolved",
    proofUrl: "/overflowing-garbage-bins-health-hazard.jpg",
    responsibleAuthority: "BBMP - Solid Waste Management",
    estimatedImpact: 850,
    createdBy: "user4",
    createdByName: "Anjali Reddy",
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    verifiedAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
    resolvedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    upvotes: 289,
    comments: [],
    fixableIn30Days: true,
    solutions: [],
  },
  {
    id: "r4",
    title: "Water Pipeline Leak Fixed in Andheri - No More Daily Wastage",
    description: "Major leak wasting 800 liters/day repaired. Road subsidence issue also addressed by BMC.",
    category: "Water Supply",
    location: "Andheri West, Near Railway Station, Mumbai",
    latitude: 19.1197,
    longitude: 72.8464,
    severity: "high",
    status: "resolved",
    proofUrl: "/broken-street-lights-at-night.jpg",
    responsibleAuthority: "BMC - Water Supply Department",
    estimatedImpact: 2200,
    createdBy: "user5",
    createdByName: "Vikram Patel",
    createdAt: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000).toISOString(),
    verifiedAt: new Date(Date.now() - 48 * 24 * 60 * 60 * 1000).toISOString(),
    resolvedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    upvotes: 412,
    comments: [],
    fixableIn30Days: true,
    solutions: [],
  },
  {
    id: "r5",
    title: "New Benches Installed in Lodhi Garden - Comfort for Senior Citizens",
    description: "Community petition successful. 15 shaded benches installed along walking track for elderly visitors.",
    category: "Parks & Recreation",
    location: "Lodhi Garden, Central Delhi",
    latitude: 28.5931,
    longitude: 77.2197,
    severity: "low",
    status: "resolved",
    proofUrl: "/broken-street-lights-at-night.jpg",
    responsibleAuthority: "CPWD - Parks & Gardens",
    estimatedImpact: 600,
    createdBy: "user1",
    createdByName: "Meera Kapoor",
    createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
    verifiedAt: new Date(Date.now() - 38 * 24 * 60 * 60 * 1000).toISOString(),
    resolvedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    upvotes: 198,
    comments: [],
    fixableIn30Days: true,
    solutions: [],
  },
  {
    id: "1",
    title: "Broken Street Lights on Main Road - Safety Hazard",
    description:
      "4 consecutive street lights are non-functional between bus stop and park entrance. Creates dangerous blind spots for pedestrians and increases crime risk after 7 PM.",
    category: "Street Lighting",
    location: "Main Road, Sector 5, Near Green Park Bus Stop",
    latitude: 28.5355,
    longitude: 77.391,
    severity: "high",
    status: "verified",
    proofUrl: "/broken-street-lights-at-night.jpg",
    responsibleAuthority: "Municipal Electricity Department",
    estimatedImpact: 500,
    createdBy: "user1",
    createdByName: "Arjun Singh",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    verifiedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    upvotes: 245,
    comments: [],
    fixableIn30Days: true,
    solutions: [
      {
        id: "s1",
        issueId: "1",
        description:
          "File complaint with reference number ELEC-2024-0431 at municipal helpline. Provide pole numbers (MR-501 to MR-504). Request emergency repair citing safety concerns.",
        createdBy: "user2",
        createdByName: "Neha Gupta",
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        upvotes: 89,
      },
    ],
  },
  {
    id: "2",
    title: "Deep Potholes Causing Vehicle Damage on Park Avenue",
    description:
      "Three large potholes (approx 2-3 feet wide, 6 inches deep) near school zone. Multiple vehicles damaged. Water accumulation during rain creates additional hazard.",
    category: "Roads & Infrastructure",
    location: "Park Avenue, 200m before St. Mary's School",
    latitude: 28.5405,
    longitude: 77.395,
    severity: "critical",
    status: "in-progress",
    proofUrl: "/large-potholes-on-road-near-school.jpg",
    responsibleAuthority: "Public Works Department - Road Maintenance Division",
    estimatedImpact: 2000,
    createdBy: "user3",
    createdByName: "Karan Mehta",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    verifiedAt: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000).toISOString(),
    upvotes: 189,
    comments: [],
    fixableIn30Days: true,
    solutions: [
      {
        id: "s2",
        issueId: "2",
        description:
          "PWD has acknowledged the complaint (Ref: RD-2024-1205). Repair work scheduled for next week. Temporary barricades placed.",
        createdBy: "user4",
        createdByName: "Sneha Iyer",
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        upvotes: 67,
      },
    ],
  },
  {
    id: "3",
    title: "Garbage Overflow - Health Hazard in Green Park Colony",
    description:
      "6 community bins overflowing for past 2 weeks. Waste spilling onto sidewalks. Stray dogs scattering garbage. Foul smell affecting 50+ households. Potential disease outbreak risk.",
    category: "Waste Management",
    location: "Green Park Colony, Block C, Behind Community Center",
    latitude: 28.5325,
    longitude: 77.388,
    severity: "high",
    status: "raised",
    proofUrl: "/overflowing-garbage-bins-health-hazard.jpg",
    responsibleAuthority: "Municipal Solid Waste Management Department",
    estimatedImpact: 300,
    createdBy: "user5",
    createdByName: "Rohan Joshi",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    verifiedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    upvotes: 312,
    comments: [],
    fixableIn30Days: true,
    solutions: [],
  },
]

const initialFundraisers: Fundraiser[] = [
  {
    id: "f1",
    title: "Fix Community Park Playground Equipment",
    description:
      "Replace broken swings and slides in the community park. Equipment has been damaged for 6 months, affecting 200+ children.",
    goal: 25000,
    raised: 12400,
    category: "Parks & Recreation",
    createdBy: "user1",
    createdByName: "Kavya Nair",
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "f2",
    title: "Install Speed Bumps on School Road",
    description:
      "Add speed bumps on the road passing by elementary school to improve child safety. Multiple near-miss incidents reported.",
    goal: 35000,
    raised: 28200,
    category: "Roads & Infrastructure",
    createdBy: "user2",
    createdByName: "Amit Kumar",
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "f3",
    title: "Community Garden Water System",
    description: "Install drip irrigation system for the community garden to conserve water and maintain green spaces.",
    goal: 18000,
    raised: 9600,
    category: "Parks & Recreation",
    createdBy: "user3",
    createdByName: "Sanjay Rao",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

const DATA_VERSION = "2.3"

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [issues, setIssues] = useState<Issue[]>([])
  const [fundraisers, setFundraisers] = useState<Fundraiser[]>([])

  useEffect(() => {
    const storedVersion = localStorage.getItem("impact-data-version")

    if (storedVersion !== DATA_VERSION) {
      // Clear old data and set new version
      localStorage.removeItem("impact-issues")
      localStorage.removeItem("impact-fundraisers")
      localStorage.setItem("impact-data-version", DATA_VERSION)
    }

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

  const deleteIssue = (issueId: string, userId: string): boolean => {
    const issue = issues.find((i) => i.id === issueId)
    if (!issue || issue.createdBy !== userId) {
      return false
    }
    const updatedIssues = issues.filter((i) => i.id !== issueId)
    setIssues(updatedIssues)
    localStorage.setItem("impact-issues", JSON.stringify(updatedIssues))
    return true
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
        deleteIssue,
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
