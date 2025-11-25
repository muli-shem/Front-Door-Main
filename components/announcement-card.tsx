import { formatDistanceToNow } from "date-fns"

interface AnnouncementCardProps {
  id: string
  title: string
  content: string
  author: string
  createdAt: string
  category?: string
}

export function AnnouncementCard({ id, title, content, author, createdAt, category }: AnnouncementCardProps) {
  return (
    <div className="bg-background border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          {category && (
            <span className="inline-block mt-2 px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
              {category}
            </span>
          )}
        </div>
      </div>
      <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{content}</p>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="text-xs text-muted-foreground">By {author}</span>
        <span className="text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
        </span>
      </div>
    </div>
  )
}
