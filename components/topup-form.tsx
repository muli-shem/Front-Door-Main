"use client"

import type React from "react"
import { useState } from "react"
import { api } from "@/lib/api"
import { Button } from "./button"
import { Card } from "./card"
import { AlertCircle, CheckCircle } from "lucide-react"

interface TopupFormProps {
  onSuccess?: () => void
}

export function TopupForm({ onSuccess }: TopupFormProps) {
  const [amount, setAmount] = useState("")
  const [month, setMonth] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess(false)
    setIsLoading(true)

    try {
      await api.post("/finance/topups/", {
        amount: Number.parseFloat(amount),
        month,
      })

      setSuccess(true)
      setAmount("")
      setMonth("")
      setTimeout(() => setSuccess(false), 5000)

      if (onSuccess) {
        onSuccess()
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to submit top-up")
    } finally {
      setIsLoading(false)
    }
  }

  // Generate list of recent months
  const months = []
  const today = new Date()
  for (let i = 0; i < 12; i++) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1)
    months.push({
      value: date.toISOString().slice(0, 7), // YYYY-MM format
      label: date.toLocaleDateString("default", { month: "long", year: "numeric" }),
    })
  }

  return (
    <Card title="Submit Top-Up" description="Contribute to G-NET's Merry-Go-Round Fund">
      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex gap-2 items-start">
          <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-green-700">Top-up submitted successfully!</p>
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
          <label className="block text-sm font-medium text-foreground mb-1.5">Amount (KES)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="1000"
            min="0"
            step="100"
            required
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Month</label>
          <select value={month} onChange={(e) => setMonth(e.target.value)} required className="w-full">
            <option value="">Select a month</option>
            {months.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <Button type="submit" isLoading={isLoading} className="w-full">
          Submit Top-Up
        </Button>
      </form>
    </Card>
  )
}
