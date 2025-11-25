"use client"
import { Card } from "./card"
import { TrendingUp, Users, DollarSign, Calendar } from "lucide-react"

interface DashboardStatsProps {
  totalMembers: number
  totalMMF: number
  thisMonthContributions: number
  nextEventDate?: string
}

export function DashboardStats({ totalMembers, totalMMF, thisMonthContributions, nextEventDate }: DashboardStatsProps) {
  const stats = [
    {
      label: "Total Members",
      value: totalMembers.toLocaleString(),
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "MMF Savings",
      value: `KES ${totalMMF.toLocaleString()}`,
      icon: DollarSign,
      color: "text-secondary",
      bgColor: "bg-yellow-50",
    },
    {
      label: "This Month",
      value: `KES ${thisMonthContributions.toLocaleString()}`,
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Next Event",
      value: nextEventDate ? new Date(nextEventDate).toLocaleDateString() : "TBD",
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <Icon size={24} className={stat.color} />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
