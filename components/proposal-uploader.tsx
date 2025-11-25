"use client"

import type React from "react"
import { useState } from "react"
import { api } from "@/lib/api"
import { Button } from "./button"
import { Card } from "./card"
import type { Idea } from "@/lib/types"
import { AlertCircle, CheckCircle, Upload } from "lucide-react"

interface ProposalUploaderProps {
  ideas: Idea[]
  onSuccess?: () => void
}

export function ProposalUploader({ ideas, onSuccess }: ProposalUploaderProps) {
  const [selectedIdea, setSelectedIdea] = useState("")
  const [documentUrl, setDocumentUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess(false)
    setIsLoading(true)

    try {
      await api.post("/projects/proposals/", {
        idea_id: Number.parseInt(selectedIdea),
        document_url: documentUrl,
      })

      setSuccess(true)
      setSelectedIdea("")
      setDocumentUrl("")
      setTimeout(() => setSuccess(false), 5000)

      if (onSuccess) {
        onSuccess()
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to submit proposal")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card title="Upload a Proposal" description="Link a detailed proposal to your idea">
      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex gap-2 items-start">
          <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-green-700">Proposal uploaded successfully!</p>
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex gap-2 items-start">
          <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {ideas.length === 0 ? (
        <p className="text-muted-foreground text-center py-8">Submit an idea first before uploading a proposal</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Select Idea</label>
            <select value={selectedIdea} onChange={(e) => setSelectedIdea(e.target.value)} required className="w-full">
              <option value="">Choose an idea</option>
              {ideas.map((idea) => (
                <option key={idea.id} value={idea.id}>
                  {idea.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Document URL</label>
            <input
              type="url"
              value={documentUrl}
              onChange={(e) => setDocumentUrl(e.target.value)}
              placeholder="https://example.com/proposal.pdf"
              required
              className="w-full"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Provide a link to your proposal document (PDF recommended)
            </p>
          </div>

          <Button type="submit" isLoading={isLoading} className="w-full gap-2">
            <Upload size={16} />
            Upload Proposal
          </Button>
        </form>
      )}
    </Card>
  )
}
