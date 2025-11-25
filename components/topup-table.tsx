"use client"
import { Card } from "./card"
import type { TopUp } from "@/lib/types"
import { CheckCircle, Clock, XCircle } from "lucide-react"

interface TopupTableProps {
  topups: TopUp[]
  isLoading?: boolean
}

export function TopupTable({ topups, isLoading }: TopupTableProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle size={18} className="text-green-600" />
      case "pending":
        return <Clock size={18} className="text-yellow-600" />
      case "rejected":
        return <XCircle size={18} className="text-red-600" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      confirmed: "bg-green-50 text-green-700 border border-green-200",
      pending: "bg-yellow-50 text-yellow-700 border border-yellow-200",
      rejected: "bg-red-50 text-red-700 border border-red-200",
    }
    return styles[status as keyof typeof styles] || styles.pending
  }

  if (isLoading) {
    return (
      <Card title="Top-Up History">
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-neutral-100 rounded animate-pulse" />
          ))}
        </div>
      </Card>
    )
  }

  if (topups.length === 0) {
    return (
      <Card title="Top-Up History">
        <p className="text-center text-muted-foreground py-8">No top-ups yet</p>
      </Card>
    )
  }

  return (
    <Card title="Top-Up History" description="Your contribution history">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-foreground">Date</th>
              <th className="text-left py-3 px-4 font-semibold text-foreground">Month</th>
              <th className="text-right py-3 px-4 font-semibold text-foreground">Amount</th>
              <th className="text-center py-3 px-4 font-semibold text-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {topups.map((topup) => (
              <tr key={topup.id} className="border-b border-border hover:bg-neutral-50 transition">
                <td className="py-3 px-4 text-foreground">{new Date(topup.created_at).toLocaleDateString()}</td>
                <td className="py-3 px-4 text-foreground">
                  {new Date(topup.month).toLocaleDateString("default", {
                    month: "long",
                    year: "numeric",
                  })}
                </td>
                <td className="py-3 px-4 text-right font-semibold text-foreground">
                  KES {topup.amount.toLocaleString()}
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-center gap-2">
                    {getStatusIcon(topup.status)}
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(topup.status)}`}>
                      {topup.status.charAt(0).toUpperCase() + topup.status.slice(1)}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
