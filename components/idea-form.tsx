"use client"

import type React from "react"
import { useState } from "react"
import { api } from "@/lib/api"
import { Button } from "./button"
import { Card } from "./card"
import { AlertCircle, CheckCircle } from "lucide-react"

interface IdeaFormProps {
  onSuccess?: () => void
}

export function IdeaForm({ onSuccess }: IdeaFormProps) {
  const [title, setTitle] = useState("")
  const [problemStatement, setProblemStatement] = useState("")
  const [proposedSolution, setProposedSolution] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess(false)
    setIsLoading(true)

    try {
      await api.post("/projects/ideas/", {
        title,
        problem_statement: problemStatement,
        proposed_solution: proposedSolution,
      })

      setSuccess(true)
      setTitle("")
      setProblemStatement("")
      setProposedSolution("")
      setTimeout(() => setSuccess(false), 5000)

      if (onSuccess) {
        onSuccess()
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to submit idea")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card title="Submit an Idea" description="Share your entrepreneurial vision with G-NET">
      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex gap-2 items-start">
          <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-green-700">Idea submitted successfully!</p>
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex gap-2 items-start">
          <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Idea Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., AI-powered agricultural platform"
            required
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Problem Statement</label>
          <textarea
            value={problemStatement}
            onChange={(e) => setProblemStatement(e.target.value)}
            placeholder="Describe the problem you're solving..."
            required
            rows={3}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Proposed Solution</label>
          <textarea
            value={proposedSolution}
            onChange={(e) => setProposedSolution(e.target.value)}
            placeholder="How will you solve this problem?"
            required
            rows={3}
            className="w-full"
          />
        </div>

        <Button type="submit" isLoading={isLoading} className="w-full">
          Submit Idea
        </Button>
      </form>
    </Card>
  )
}
