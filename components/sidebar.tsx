"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, DollarSign, Lightbulb, Bell, Settings, LogOut } from "lucide-react"

interface SidebarProps {
  onLogout?: () => void
}

export function Sidebar({ onLogout }: SidebarProps) {
  const pathname = usePathname()

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/members", label: "Members", icon: Users },
    { href: "/finance", label: "Finance", icon: DollarSign },
    { href: "/blessedmind", label: "Blessed Mind", icon: Lightbulb },
    { href: "/announcements", label: "Announcements", icon: Bell },
    { href: "/settings", label: "Settings", icon: Settings },
  ]

  const isActive = (href: string) => pathname === href

  return (
    <aside className="hidden md:flex flex-col w-64 bg-neutral-50 border-r border-border min-h-screen fixed left-0 top-16">
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive(href) ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            <Icon size={20} />
            <span className="font-medium">{label}</span>
          </Link>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-border">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-muted-foreground hover:text-foreground hover:bg-muted transition"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  )
}
