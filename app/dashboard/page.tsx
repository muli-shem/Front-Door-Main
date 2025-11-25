"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import type { FinanceSummary, Announcement } from "@/lib/types"
import { DashboardStats } from "@/components/dashboard-stats"
import { AnnouncementsList } from "@/components/announcements-list"
import { ChartPlaceholder } from "@/components/chart-placeholder"
import { AlertCircle } from "lucide-react"

export default function DashboardPage() {
  const [summary, setSummary] = useState<FinanceSummary | null>(null)
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [chartData, setChartData] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true)
        setError(null)

        // Fetch summary data
        const summaryRes = await api.get("/finance/summary/")
        setSummary(summaryRes.data)

        // Fetch recent announcements
        const announcementsRes = await api.get("/org/announcements/recent/")
        setAnnouncements(announcementsRes.data)

        // Fetch chart data for monthly contributions
        const chartRes = await api.get("/finance/monthly-topups/")
        setChartData(chartRes.data)
      } catch (err: any) {
        setError(err.response?.data?.detail || "Failed to load dashboard data")
        console.error("Dashboard error:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome to G-NET. Here's your overview.</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3 items-start">
          <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-900">Error Loading Dashboard</p>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-neutral-100 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : (
        summary && (
          <DashboardStats
            totalMembers={summary.total_members}
            totalMMF={summary.total_mmf_savings}
            thisMonthContributions={summary.this_month_contributions}
            nextEventDate={summary.next_event?.date}
          />
        )
      )}

      {/* Charts and Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Top-ups Chart */}
        <div className="lg:col-span-2">
          {chartData.length > 0 ? (
            <ChartPlaceholder
              title="Monthly Top-ups"
              description="Contribution trends over time"
              data={chartData}
              dataKey="amount"
              type="line"
              height={300}
            />
          ) : (
            <div className="h-80 bg-neutral-100 rounded-lg animate-pulse" />
          )}
        </div>

        {/* Announcements */}
        <div>
          <AnnouncementsList announcements={announcements} isLoading={isLoading} />
        </div>
      </div>

      {/* Next Event Preview */}
      {summary?.next_event && (
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2">Upcoming Event</h3>
          <p className="text-blue-100 mb-4">{summary.next_event.title}</p>
          <p className="text-sm text-blue-200">
            {new Date(summary.next_event.date).toLocaleDateString()} • {summary.next_event.location || "TBD"}
          </p>
        </div>
      )}
    </div>
  )
}
