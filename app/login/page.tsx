"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { api } from "@/lib/api"
import { Button } from "@/components/button"
import { Card } from "@/components/card"
import { AlertCircle } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const response = await api.post("/auth/login/", {
        email,
        password,
      })

      // Store token in cookie (backend should handle this)
      if (response.data.access) {
        document.cookie = `auth_token=${response.data.access}; path=/; secure; httpOnly`
      }

      // Store in localStorage as backup
      localStorage.setItem("auth_token", response.data.access)

      // Redirect to dashboard
      router.push("/dashboard")
    } catch (err: any) {
      setError(err.response?.data?.detail || "Invalid email or password")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 items-center">
        {/* Left: Login Form */}
        <div className="w-full">
          <Card className="shadow-lg">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">G</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-primary">G-NET</h1>
                  <p className="text-sm text-muted-foreground">Empowering Minds, Empowering Generations</p>
                </div>
              </div>
            </div>

            <h2 className="text-xl font-semibold text-foreground mb-2">Welcome Back</h2>
            <p className="text-muted-foreground mb-6">
              Sign in to access your dashboard and connect with the G-NET community.
            </p>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex gap-2 items-start">
                <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full"
                />
              </div>

              <Button type="submit" isLoading={isLoading} className="w-full mt-6">
                Sign In
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-6">
              {"Don't have an account? "}
              <Link href="/join" className="text-primary font-semibold hover:underline">
                Apply to Join
              </Link>
            </p>
          </Card>
        </div>

        {/* Right: Hero Section */}
        <div className="hidden md:flex flex-col justify-center items-center text-center">
          <div className="bg-primary rounded-2xl p-12 text-white space-y-4 mb-8 shadow-2xl">
            <h2 className="text-4xl font-bold leading-tight">
              Empowering Minds,
              <br />
              Empowering Generations
            </h2>
            <p className="text-lg text-blue-100">
              Join Kenya's premier youth entrepreneurship network and unlock your potential with mentorship, funding,
              and community support.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full">
            <div className="bg-white p-6 rounded-lg shadow-md border border-border">
              <div className="text-3xl font-bold text-secondary mb-2">500+</div>
              <p className="text-sm text-muted-foreground">Active Members</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border border-border">
              <div className="text-3xl font-bold text-secondary mb-2">50+</div>
              <p className="text-sm text-muted-foreground">Funded Projects</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border border-border">
              <div className="text-3xl font-bold text-secondary mb-2">KES 2M+</div>
              <p className="text-sm text-muted-foreground">Total MMF Savings</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border border-border">
              <div className="text-3xl font-bold text-secondary mb-2">10+</div>
              <p className="text-sm text-muted-foreground">Counties</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
