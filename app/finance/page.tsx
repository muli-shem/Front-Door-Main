"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import type { TopUp, FinanceSummary } from "@/lib/types"
import { TopupForm } from "@/components/topup-form"
import { TopupTable } from "@/components/topup-table"
import { Card } from "@/components/card"
import { ChartPlaceholder } from "@/components/chart-placeholder"
import { AlertCircle, TrendingUp, DollarSign, PieChart } from "lucide-react"

export default function FinancePage() {
  const [topups, setTopups] = useState<TopUp[]>([])
  const [summary, setSummary] = useState<FinanceSummary | null>(null)
  const [chartData, setChartData] = useState<any[]>([])
  const [distributionData, setDistributionData] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchFinanceData = async () => {
    try {
      setIsLoading(true)
      setError(null)

      // Fetch top-ups
      const topupsRes = await api.get("/finance/topups/")
      setTopups(topupsRes.data)

      // Fetch summary
      const summaryRes = await api.get("/finance/summary/")
      setSummary(summaryRes.data)

      // Fetch monthly chart data
      const chartRes = await api.get("/finance/monthly-topups/")
      setChartData(chartRes.data)

      // Fetch distribution data
      const distributionRes = await api.get("/finance/distribution/")
      setDistributionData(distributionRes.data)
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to load finance data")
      console.error("Finance error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchFinanceData()
  }, [])

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Finance Management</h1>
        <p className="text-muted-foreground mt-1">Manage your MMF contributions and view financial transparency</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3 items-start">
          <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-900">Error Loading Finance Data</p>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      )}

      {/* Summary Stats */}
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total MMF Savings</p>
                <p className="text-2xl font-bold text-foreground">KES {summary.total_mmf_savings.toLocaleString()}</p>
              </div>
              <div className="p-3 rounded-lg bg-green-50">
                <DollarSign size={24} className="text-green-600" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">This Month</p>
                <p className="text-2xl font-bold text-foreground">
                  KES {summary.this_month_contributions.toLocaleString()}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50">
                <TrendingUp size={24} className="text-blue-600" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Members</p>
                <p className="text-2xl font-bold text-foreground">{summary.total_members}</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50">
                <PieChart size={24} className="text-purple-600" />
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Form */}
        <div className="lg:col-span-1">
          <TopupForm onSuccess={fetchFinanceData} />
        </div>

        {/* Right: Charts and Table */}
        <div className="lg:col-span-2 space-y-6">
          {/* Monthly Trend Chart */}
          {chartData.length > 0 ? (
            <ChartPlaceholder
              title="Monthly Contributions Trend"
              description="Top-up activity over time"
              data={chartData}
              dataKey="amount"
              type="line"
              height={300}
            />
          ) : (
            <div className="h-80 bg-neutral-100 rounded-lg animate-pulse" />
          )}

          {/* Distribution Chart */}
          {distributionData.length > 0 ? (
            <ChartPlaceholder
              title="Contribution Distribution"
              description="Top contributors by month"
              data={distributionData}
              dataKey="total"
              type="bar"
              height={300}
            />
          ) : (
            <div className="h-80 bg-neutral-100 rounded-lg animate-pulse" />
          )}
        </div>
      </div>

      {/* Top-Up History Table */}
      <TopupTable topups={topups} isLoading={isLoading} />

      {/* Audit Info */}
      <Card title="Financial Transparency" description="Commitment to accountability">
        <div className="space-y-3 text-sm text-foreground">
          <p>
            G-NET maintains complete financial transparency and publishes regular audit reports to ensure accountability
            and trust within our community.
          </p>
          <p className="text-muted-foreground">
            All MMF contributions are tracked, managed securely, and used exclusively for member support and
            organizational growth.
          </p>
        </div>
      </Card>
    </div>
  )
}
