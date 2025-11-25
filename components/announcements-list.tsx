"use client"
import { Card } from "./card"
import type { Announcement } from "@/lib/types"
import { CheckCircle } from "lucide-react"

interface AnnouncementsListProps {
  announcements: Announcement[]
  isLoading?: boolean
}

export function AnnouncementsList({ announcements, isLoading }: AnnouncementsListProps) {
  if (isLoading) {
    return (
      <Card title="Recent Announcements" description="Latest updates from G-NET leadership">
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-16 bg-neutral-100 rounded-lg animate-pulse" />
          ))}
        </div>
      </Card>
    )
  }

  if (announcements.length === 0) {
    return (
      <Card title="Recent Announcements">
        <p className="text-muted-foreground text-center py-8">No announcements yet</p>
      </Card>
    )
  }

  return (
    <Card title="Recent Announcements" description="Latest updates from G-NET leadership">
      <div className="space-y-4">
        {announcements.map((announcement) => (
          <div key={announcement.id} className="pb-4 border-b border-border last:border-b-0 last:pb-0">
            <div className="flex gap-3">
              <CheckCircle size={20} className="text-secondary flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-foreground truncate">{announcement.title}</h4>
                <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{announcement.content}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {new Date(announcement.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
