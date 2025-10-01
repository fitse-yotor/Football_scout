"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getCurrentUser, logout, roleConfig } from "@/lib/auth"
import {
  LayoutDashboard,
  Users,
  BarChart3,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  MessageSquare,
  TrendingUp,
  Video,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const user = getCurrentUser()

  if (!user) return null

  const getNavigationItems = () => {
    const baseItems = [
      { href: roleConfig[user.role].dashboardPath, label: "Dashboard", icon: LayoutDashboard },
      { href: `${roleConfig[user.role].dashboardPath}/profile`, label: "Profile", icon: Users },
    ]

    switch (user.role) {
      case "admin":
        return [
          ...baseItems,
          { href: "/dashboard/admin/users", label: "Manage Users", icon: Users },
          { href: "/dashboard/admin/reports", label: "System Reports", icon: FileText },
          { href: "/dashboard/admin/settings", label: "Settings", icon: Settings },
        ]

      case "analytics":
        return [
          ...baseItems,
          { href: "/dashboard/analytics/reports", label: "Player Reports", icon: BarChart3 },
          { href: "/dashboard/analytics/upload", label: "Upload Video", icon: Video },
          { href: "/dashboard/analytics/templates", label: "Templates", icon: FileText },
        ]

      case "scouting":
        return [
          ...baseItems,
          { href: "/dashboard/scouting/reports", label: "Scouting Reports", icon: FileText },
          { href: "/dashboard/scouting/evaluations", label: "Player Evaluations", icon: TrendingUp },
          { href: "/dashboard/scouting/players", label: "Players", icon: Users },
        ]

      case "player":
        return [
          ...baseItems,
          { href: "/dashboard/player/analytics", label: "My Analytics", icon: BarChart3 },
          { href: "/dashboard/player/reports", label: "My Reports", icon: FileText },
          { href: "/dashboard/player/messages", label: "Messages", icon: MessageSquare },
          { href: "/dashboard/player/career", label: "Career Growth", icon: TrendingUp },
        ]

      case "manager":
      case "agent":
        return [
          ...baseItems,
          { href: `${roleConfig[user.role].dashboardPath}/players`, label: "Players", icon: Users },
          { href: `${roleConfig[user.role].dashboardPath}/reports`, label: "Reports", icon: FileText },
          { href: `${roleConfig[user.role].dashboardPath}/comparison`, label: "Comparison Tool", icon: BarChart3 },
          { href: `${roleConfig[user.role].dashboardPath}/messages`, label: "Messages", icon: MessageSquare },
        ]

      case "media":
        return [
          ...baseItems,
          { href: "/dashboard/media/players", label: "Players", icon: Users },
          { href: "/dashboard/media/highlights", label: "Highlights", icon: Video },
          { href: "/dashboard/media/reports", label: "Public Reports", icon: FileText },
        ]

      default:
        return baseItems
    }
  }

  const navigationItems = getNavigationItems()

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-card border-b border-border z-50 flex items-center justify-between px-4">
        <Link href="/" className="font-bold text-lg text-primary" style={{ fontFamily: "var(--font-montserrat)" }}>
          EFA
        </Link>
        <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </header>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-40 transition-transform duration-300",
          "lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="p-6 border-b border-border">
          <Link href="/" className="font-bold text-xl text-primary" style={{ fontFamily: "var(--font-montserrat)" }}>
            Ethiopian Football
          </Link>
          <p className="text-sm text-muted-foreground mt-1">{roleConfig[user.role].label}</p>
        </div>

        <nav className="p-4 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted hover:text-primary",
                )}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-bold text-primary">{user.name.charAt(0).toUpperCase()}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>
          </div>
          <Button variant="outline" className="w-full bg-transparent" onClick={logout}>
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 pt-16 lg:pt-0 min-h-screen">
        <div className="p-6">{children}</div>
      </main>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  )
}
