"use client"

import { useEffect, useState } from "react"
import { AnnouncementCard } from "@/components/announcement-card"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

interface Announcement {
  id: string
  title: string
  content: string
  author: string
  createdAt: string
  category?: string
}

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        setLoading(true)
        const response = await api.get("/announcements/")
        setAnnouncements(response.data)
      } catch (err: any) {
        if (err.response?.status === 401) {
          router.push("/login")
        } else {
          setError("Failed to load announcements")
        }
      } finally {
        setLoading(false)
      }
    }

    fetchAnnouncements()
  }, [router])

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Announcements</h1>
          <p className="text-muted-foreground">Stay updated with the latest news and updates from G-NET</p>
        </div>

        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        )}

        {error && <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">{error}</div>}

        {!loading && announcements.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No announcements yet</p>
          </div>
        )}

        <div className="grid gap-6">
          {announcements.map((announcement) => (
            <AnnouncementCard key={announcement.id} {...announcement} />
          ))}
        </div>
      </div>
    </div>
  )
}
