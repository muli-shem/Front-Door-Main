"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "./button"
import { Menu, X, LogOut } from "lucide-react"

interface NavbarProps {
  userEmail?: string
  onLogout?: () => void
}

export function Navbar({ userEmail, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <span className="font-bold text-foreground hidden sm:inline">G-NET</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition">
              Dashboard
            </Link>
            <Link href="/members" className="text-muted-foreground hover:text-foreground transition">
              Members
            </Link>
            <Link href="/finance" className="text-muted-foreground hover:text-foreground transition">
              Finance
            </Link>
            <Link href="/blessedmind" className="text-muted-foreground hover:text-foreground transition">
              Blessed Mind
            </Link>
            {userEmail && (
              <>
                <Link href="/settings" className="text-muted-foreground hover:text-foreground transition">
                  Settings
                </Link>
                <Button variant="outline" size="sm" onClick={onLogout} className="gap-2 bg-transparent">
                  <LogOut size={16} />
                  Logout
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 rounded-lg hover:bg-muted">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/dashboard"
              className="block px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition"
            >
              Dashboard
            </Link>
            <Link
              href="/members"
              className="block px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition"
            >
              Members
            </Link>
            <Link
              href="/finance"
              className="block px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition"
            >
              Finance
            </Link>
            <Link
              href="/blessedmind"
              className="block px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition"
            >
              Blessed Mind
            </Link>
            {userEmail && (
              <>
                <Link
                  href="/settings"
                  className="block px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition"
                >
                  Settings
                </Link>
                <Button variant="outline" size="sm" onClick={onLogout} className="w-full gap-2 bg-transparent">
                  <LogOut size={16} />
                  Logout
                </Button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
