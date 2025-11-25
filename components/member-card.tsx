"use client"
import Link from "next/link"
import { Card } from "./card"
import type { Member } from "@/lib/types"
import { MapPin } from "lucide-react"

interface MemberCardProps {
  member: Member
}

export function MemberCard({ member }: MemberCardProps) {
  return (
    <Link href={`/members/${member.id}`}>
      <Card className="h-full cursor-pointer hover:shadow-lg transition-all hover:border-primary">
        <div className="flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
            {member.first_name.charAt(0)}
            {member.last_name.charAt(0)}
          </div>

          {/* Name */}
          <h3 className="font-semibold text-foreground">
            {member.first_name} {member.last_name}
          </h3>

          {/* Profession */}
          {member.profession && <p className="text-sm text-muted-foreground mt-1">{member.profession}</p>}

          {/* Info Tags */}
          <div className="flex flex-wrap gap-2 justify-center mt-4 pt-4 border-t border-border w-full">
            {member.county && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin size={14} />
                {member.county}
              </div>
            )}
          </div>

          {/* Skills */}
          {member.skills && member.skills.length > 0 && (
            <div className="mt-4 w-full">
              <p className="text-xs font-semibold text-foreground mb-2">Skills</p>
              <div className="flex flex-wrap gap-1 justify-center">
                {member.skills.slice(0, 3).map((skill, i) => (
                  <span key={i} className="text-xs px-2 py-1 bg-blue-50 text-primary rounded-full">
                    {skill}
                  </span>
                ))}
                {member.skills.length > 3 && (
                  <span className="text-xs text-muted-foreground">+{member.skills.length - 3} more</span>
                )}
              </div>
            </div>
          )}
        </div>
      </Card>
    </Link>
  )
}
