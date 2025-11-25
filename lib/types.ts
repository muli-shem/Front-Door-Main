export interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  county?: string
  profession?: string
  skills?: string[]
  avatar_url?: string
  created_at: string
}

export interface Member extends User {
  bio?: string
}

export interface Announcement {
  id: number
  title: string
  content: string
  created_at: string
  author: User
}

export interface Event {
  id: number
  title: string
  description: string
  date: string
  location?: string
}

export interface TopUp {
  id: number
  amount: number
  month: string
  status: "pending" | "confirmed" | "rejected"
  user: User
  created_at: string
}

export interface Idea {
  id: number
  title: string
  problem_statement: string
  proposed_solution: string
  user: User
  status: "submitted" | "reviewing" | "approved" | "rejected"
  created_at: string
}

export interface Proposal {
  id: number
  idea_id: number
  document_url: string
  status: "submitted" | "reviewing" | "approved" | "rejected"
  user: User
  created_at: string
}

export interface FinanceSummary {
  total_members: number
  total_mmf_savings: number
  this_month_contributions: number
  next_event?: Event
}
