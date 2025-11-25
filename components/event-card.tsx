import { Calendar, MapPin, Users } from "lucide-react"
import { format } from "date-fns"

interface EventCardProps {
  id: string
  title: string
  description: string
  date: string
  location?: string
  attendees?: number
  status?: "upcoming" | "ongoing" | "completed"
}

export function EventCard({ id, title, description, date, location, attendees, status = "upcoming" }: EventCardProps) {
  const statusColors = {
    upcoming: "bg-blue-100 text-blue-800",
    ongoing: "bg-green-100 text-green-800",
    completed: "bg-gray-100 text-gray-800",
  }

  return (
    <div className="bg-background border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-foreground flex-1">{title}</h3>
        <span className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap ml-2 ${statusColors[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>
      <div className="space-y-2">
        <div className="flex items-center text-sm text-muted-foreground">
          <Calendar className="w-4 h-4 mr-2" />
          {format(new Date(date), "MMM dd, yyyy")} at {format(new Date(date), "h:mm a")}
        </div>
        {location && (
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-2" />
            {location}
          </div>
        )}
        {attendees !== undefined && (
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="w-4 h-4 mr-2" />
            {attendees} attendees
          </div>
        )}
      </div>
    </div>
  )
}
