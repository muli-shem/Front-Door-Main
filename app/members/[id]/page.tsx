"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { api } from "@/lib/api"
import type { Member } from "@/lib/types"
import { Button } from "@/components/button"
import { Card } from "@/components/card"
import { ArrowLeft, MapPin, Mail, AlertCircle } from "lucide-react"

export default function MemberProfilePage() {
  const params = useParams()
  const router = useRouter()
  const memberId = params.id as string

  const [member, setMember] = useState<Member | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMember = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const res = await api.get(`/members/${memberId}/`)
        setMember(res.data)
      } catch (err: any) {
        setError(err.response?.data?.detail || "Failed to load member profile")
      } finally {
        setIsLoading(false)
      }
    }

    if (memberId) {
      fetchMember()
    }
  }, [memberId])

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="h-32 bg-neutral-100 rounded-lg animate-pulse" />
        <div className="h-64 bg-neutral-100 rounded-lg animate-pulse" />
      </div>
    )
  }

  if (error || !member) {
    return (
      <div className="space-y-4">
        <Link href="/members">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <ArrowLeft size={16} />
            Back to Members
          </Button>
        </Link>
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3 items-start">
          <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-900">Error</p>
            <p className="text-sm text-red-700">{error || "Member not found"}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link href="/members">
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <ArrowLeft size={16} />
          Back to Members
        </Button>
      </Link>

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-lg p-8">
        <div className="flex gap-6 items-start">
          {/* Avatar */}
          <div className="w-24 h-24 bg-white text-primary rounded-full flex items-center justify-center text-4xl font-bold flex-shrink-0">
            {member.first_name.charAt(0)}
            {member.last_name.charAt(0)}
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">
              {member.first_name} {member.last_name}
            </h1>
            {member.profession && <p className="text-lg text-blue-100 mb-4">{member.profession}</p>}

            {/* Contact Info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-blue-100">
                <Mail size={18} />
                {member.email}
              </div>
              {member.county && (
                <div className="flex items-center gap-2 text-blue-100">
                  <MapPin size={18} />
                  {member.county}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills */}
        <Card title="Skills" description="Areas of expertise">
          {member.skills && member.skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {member.skills.map((skill, i) => (
                <span key={i} className="px-3 py-1.5 bg-blue-50 text-primary rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No skills listed</p>
          )}
        </Card>

        {/* About */}
        <Card title="About" description="Member information">
          {member.bio ? (
            <p className="text-foreground">{member.bio}</p>
          ) : (
            <p className="text-muted-foreground">No bio provided</p>
          )}
        </Card>
      </div>

      {/* Member Since */}
      <Card>
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-1">Member Since</p>
          <p className="text-2xl font-bold text-foreground">{new Date(member.created_at).toLocaleDateString()}</p>
        </div>
      </Card>
    </div>
  )
}
