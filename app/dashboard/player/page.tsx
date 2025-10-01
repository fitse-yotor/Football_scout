"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getCurrentUser } from "@/lib/auth"
import { Target, Zap, TrendingUp, Award, BarChart3, FileText, MessageSquare, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PlayerDashboardPage() {
  const user = getCurrentUser()

  const stats = {
    goals: 24,
    assists: 12,
    matchesPlayed: 32,
    rating: 8.4,
  }

  const recentReports = [
    { id: 1, title: "Match Performance vs. Addis Ababa FC", date: "2025-01-15", type: "Analytics" },
    { id: 2, title: "Scouting Report - January 2025", date: "2025-01-10", type: "Scouting" },
    { id: 3, title: "Monthly Performance Summary", date: "2025-01-05", type: "Analytics" },
  ]

  const upcomingEvents = [
    { id: 1, title: "Match vs. Bahir Dar FC", date: "2025-01-20", type: "Match" },
    { id: 2, title: "Training Session with Scout", date: "2025-01-18", type: "Training" },
  ]

  return (
    <AuthGuard allowedRoles={["player"]}>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Welcome Header */}
          <div>
            <h1 className="text-3xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
              Welcome back, {user?.name}!
            </h1>
            <p className="text-muted-foreground">Here's your performance overview and latest updates.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.goals}</p>
                    <p className="text-sm text-muted-foreground">Goals</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.assists}</p>
                    <p className="text-sm text-muted-foreground">Assists</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-chart-3" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.matchesPlayed}</p>
                    <p className="text-sm text-muted-foreground">Matches</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-chart-4/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-chart-4" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.rating}</p>
                    <p className="text-sm text-muted-foreground">Avg Rating</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Reports */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Recent Reports
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentReports.map((report) => (
                    <div key={report.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <p className="font-semibold text-sm">{report.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {report.type} • {report.date}
                        </p>
                      </div>
                      <Button size="sm" variant="ghost">
                        View
                      </Button>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                  <Link href="/dashboard/player/reports">View All Reports</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{event.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {event.type} • {event.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent" asChild>
                  <Link href="/dashboard/player/analytics">
                    <BarChart3 className="w-6 h-6" />
                    <span>View Analytics</span>
                  </Link>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent" asChild>
                  <Link href="/dashboard/player/reports">
                    <FileText className="w-6 h-6" />
                    <span>My Reports</span>
                  </Link>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent" asChild>
                  <Link href="/dashboard/player/messages">
                    <MessageSquare className="w-6 h-6" />
                    <span>Messages</span>
                  </Link>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent" asChild>
                  <Link href="/dashboard/player/career">
                    <TrendingUp className="w-6 h-6" />
                    <span>Career Growth</span>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
