"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import type { Member } from "@/lib/types"
import { MemberCard } from "@/components/member-card"
import { Search, AlertCircle } from "lucide-react"

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([])
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCounty, setSelectedCounty] = useState("all")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [counties, setCounties] = useState<string[]>([])

  // Fetch members
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const res = await api.get("/members/")
        setMembers(res.data)

        // Extract unique counties
        const uniqueCounties = Array.from(
          new Set(res.data.map((m: Member) => m.county).filter(Boolean)),
        ).sort() as string[]
        setCounties(uniqueCounties)

        setFilteredMembers(res.data)
      } catch (err: any) {
        setError(err.response?.data?.detail || "Failed to load members")
        console.error("Members error:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchMembers()
  }, [])

  // Filter members based on search and county
  useEffect(() => {
    let filtered = members

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (m) =>
          `${m.first_name} ${m.last_name}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.profession?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.skills?.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    // Filter by county
    if (selectedCounty !== "all") {
      filtered = filtered.filter((m) => m.county === selectedCounty)
    }

    setFilteredMembers(filtered)
  }, [searchQuery, selectedCounty, members])

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Members Directory</h1>
        <p className="text-muted-foreground mt-1">Connect with G-NET entrepreneurs and leaders</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3 items-start">
          <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-900">Error Loading Members</p>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      )}

      {/* Search and Filter */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search Bar */}
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
          <input
            type="text"
            placeholder="Search by name, profession, or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10"
          />
        </div>

        {/* County Filter */}
        <select value={selectedCounty} onChange={(e) => setSelectedCounty(e.target.value)} className="w-full">
          <option value="all">All Counties</option>
          {counties.map((county) => (
            <option key={county} value={county}>
              {county}
            </option>
          ))}
        </select>
      </div>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">
        Showing {filteredMembers.length} of {members.length} members
      </div>

      {/* Members Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="h-80 bg-neutral-100 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : filteredMembers.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-2">No members found</p>
          <p className="text-sm text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </div>
  )
}
