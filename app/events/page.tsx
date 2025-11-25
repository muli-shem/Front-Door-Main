"use client"

import { useEffect, useState } from "react"
import { EventCard } from "@/components/event-card"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

interface Event {
  id: string
  title: string
  description: string
  date: string
  location?: string
  attendees?: number
  status: "upcoming" | "ongoing" | "completed"
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [filter, setFilter] = useState<"all" | "upcoming" | "ongoing" | "completed">("all")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true)
        const params = filter !== "all" ? { status: filter } : {}
        const response = await api.get("/events/", { params })
        setEvents(response.data)
      } catch (err: any) {
        if (err.response?.status === 401) {
          router.push("/login")
        } else {
          setError("Failed to load events")
        }
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [filter, router])

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Events</h1>
          <p className="text-muted-foreground">Discover upcoming events and network with G-NET members</p>
        </div>

        <div className="flex gap-2 mb-8 flex-wrap">
          {(["all", "upcoming", "ongoing", "completed"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === f
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        )}

        {error && <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">{error}</div>}

        {!loading && events.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No events found</p>
          </div>
        )}

        <div className="grid gap-6">
          {events.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>
      </div>
    </div>
  )
}
