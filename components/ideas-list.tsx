"use client"
import { Card } from "./card"
import type { Idea } from "@/lib/types"
import { CheckCircle, Clock, XCircle, Lightbulb } from "lucide-react"

interface IdeasListProps {
  ideas: Idea[]
  status?: "submitted" | "reviewing" | "approved" | "rejected" | "all"
  title?: string
  isLoading?: boolean
}

export function IdeasList({ ideas, status = "all", title = "Ideas", isLoading }: IdeasListProps) {
  const filtered = status === "all" ? ideas : ideas.filter((i) => i.status === status)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle size={20} className="text-green-600" />
      case "reviewing":
        return <Clock size={20} className="text-blue-600" />
      case "rejected":
        return <XCircle size={20} className="text-red-600" />
      case "submitted":
        return <Lightbulb size={20} className="text-yellow-600" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      approved: "bg-green-50 text-green-700 border border-green-200",
      reviewing: "bg-blue-50 text-blue-700 border border-blue-200",
      rejected: "bg-red-50 text-red-700 border border-red-200",
      submitted: "bg-yellow-50 text-yellow-700 border border-yellow-200",
    }
    return styles[status as keyof typeof styles] || styles.submitted
  }

  if (isLoading) {
    return (
      <Card title={title}>
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-20 bg-neutral-100 rounded animate-pulse" />
          ))}
        </div>
      </Card>
    )
  }

  if (filtered.length === 0) {
    return (
      <Card title={title}>
        <p className="text-center text-muted-foreground py-8">
          {status === "all" ? "No ideas yet" : `No ${status} ideas`}
        </p>
      </Card>
    )
  }

  return (
    <Card title={title} description={`Showing ${filtered.length} idea${filtered.length !== 1 ? "s" : ""}`}>
      <div className="space-y-4">
        {filtered.map((idea) => (
          <div key={idea.id} className="pb-4 border-b border-border last:border-b-0 last:pb-0">
            <div className="flex gap-3 items-start">
              {getStatusIcon(idea.status)}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="font-semibold text-foreground truncate">{idea.title}</h4>
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0 ${getStatusBadge(idea.status)}`}
                  >
                    {idea.status.charAt(0).toUpperCase() + idea.status.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{idea.problem_statement}</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    {idea.user.first_name} {idea.user.last_name}
                  </p>
                  <p className="text-xs text-muted-foreground">{new Date(idea.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
