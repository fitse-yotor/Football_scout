// Authentication utilities and role definitions
export type UserRole = "admin" | "analytics" | "scouting" | "player" | "manager" | "agent" | "media" | "public"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  createdAt: Date
}

// Mock authentication - In production, replace with Supabase or your auth provider
export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null

  const userStr = localStorage.getItem("currentUser")
  if (!userStr) return null

  return JSON.parse(userStr)
}

export function setCurrentUser(user: User | null) {
  if (typeof window === "undefined") return

  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user))
  } else {
    localStorage.removeItem("currentUser")
  }
}

export function logout() {
  setCurrentUser(null)
  window.location.href = "/"
}

export const roleConfig = {
  admin: {
    label: "System Admin",
    description: "Full system access and user management",
    dashboardPath: "/dashboard/admin",
  },
  analytics: {
    label: "Analytics Team",
    description: "Upload match videos and create analytics reports",
    dashboardPath: "/dashboard/analytics",
  },
  scouting: {
    label: "Scouting Team",
    description: "Create scouting reports and evaluate players",
    dashboardPath: "/dashboard/scouting",
  },
  player: {
    label: "Player",
    description: "View your profile, analytics, and career growth",
    dashboardPath: "/dashboard/player",
  },
  manager: {
    label: "Manager",
    description: "Access player profiles and analytics",
    dashboardPath: "/dashboard/manager",
  },
  agent: {
    label: "Agent",
    description: "View player reports and comparison tools",
    dashboardPath: "/dashboard/agent",
  },
  media: {
    label: "Media",
    description: "Access public content and highlights",
    dashboardPath: "/dashboard/media",
  },
  public: {
    label: "Public User",
    description: "Browse public player profiles and highlights",
    dashboardPath: "/dashboard/public",
  },
}
