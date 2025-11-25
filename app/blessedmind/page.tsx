"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import type { Idea } from "@/lib/types"
import { IdeaForm } from "@/components/idea-form"
import { ProposalUploader } from "@/components/proposal-uploader"
import { IdeasList } from "@/components/ideas-list"
import { AlertCircle } from "lucide-react"

export default function BlessedMindPage() {
  const [ideas, setIdeas] = useState<Idea[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchIdeas = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const res = await api.get("/projects/ideas/")
      setIdeas(res.data)
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to load ideas")
      console.error("Ideas error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchIdeas()
  }, [])

  const approvedIdeas = ideas.filter((i) => i.status === "approved")
  const reviewingIdeas = ideas.filter((i) => i.status === "reviewing")
  const submittedIdeas = ideas.filter((i) => i.status === "submitted")

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Blessed Mind</h1>
        <p className="text-muted-foreground mt-1">Innovation and proposal hub for G-NET entrepreneurs</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3 items-start">
          <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-900">Error Loading Ideas</p>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      )}

      {/* Forms Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IdeaForm onSuccess={fetchIdeas} />
        <ProposalUploader ideas={ideas} onSuccess={fetchIdeas} />
      </div>

      {/* Ideas by Status */}
      <div className="space-y-6">
        {/* Approved Ideas */}
        <IdeasList ideas={ideas} status="approved" title="Approved Ideas" isLoading={isLoading} />

        {/* Under Review */}
        <IdeasList ideas={ideas} status="reviewing" title="Under Review" isLoading={isLoading} />

        {/* Recently Submitted */}
        <IdeasList ideas={ideas} status="submitted" title="Recently Submitted" isLoading={isLoading} />
      </div>
    </div>
  )
}
