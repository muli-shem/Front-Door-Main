"use client"
import { Card } from "./card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

interface ChartPlaceholderProps {
  title: string
  description?: string
  data: any[]
  type?: "bar" | "line"
  dataKey: string
  height?: number
}

export function ChartPlaceholder({
  title,
  description,
  data,
  type = "bar",
  dataKey,
  height = 300,
}: ChartPlaceholderProps) {
  return (
    <Card title={title} description={description}>
      <ResponsiveContainer width="100%" height={height}>
        {type === "bar" ? (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip contentStyle={{ backgroundColor: "#FFF", border: "1px solid #E5E7EB" }} />
            <Bar dataKey={dataKey} fill="#05204A" radius={[8, 8, 0, 0]} />
          </BarChart>
        ) : (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip contentStyle={{ backgroundColor: "#FFF", border: "1px solid #E5E7EB" }} />
            <Line type="monotone" dataKey={dataKey} stroke="#05204A" strokeWidth={2} dot={{ fill: "#05204A" }} />
          </LineChart>
        )}
      </ResponsiveContainer>
    </Card>
  )
}
