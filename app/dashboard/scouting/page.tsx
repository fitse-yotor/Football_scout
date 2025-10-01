"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Users, TrendingUp, Star } from "lucide-react"
import Link from "next/link"

export default function ScoutingDashboardPage() {
  const recentReports = [
    { id: 1, player: "Abebe Bekele", title: "Technical Skills Assessment", date: "2025-01-14", rating: 8.5 },
    { id: 2, player: "Mekdes Tadesse", title: "Tactical Awareness Report", date: "2025-01-11", rating: 9.0 },
    { id: 3, player: "Dawit Mekonnen", title: "Defensive Capabilities", date: "2025-01-09", rating: 8.2 },
  ]

  const stats = {
    totalReports: 89,
    playersEvaluated: 34,
    avgRating: 8.3,
    topRated: 12,
  }

  return (
    <AuthGuard allowedRoles={["scouting"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
              Scouting Dashboard
            </h1>
            <p className="text-muted-foreground">Create scouting reports and evaluate player performance.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.totalReports}</p>
                    <p className="text-sm text-muted-foreground">Reports</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.playersEvaluated}</p>
                    <p className="text-sm text-muted-foreground">Players</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-chart-3" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.avgRating}</p>
                    <p className="text-sm text-muted-foreground">Avg Rating</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-chart-4/10 flex items-center justify-center">
                    <Star className="w-6 h-6 text-chart-4" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.topRated}</p>
                    <p className="text-sm text-muted-foreground">Top Rated</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="hover:shadow-md transition-shadow cursor-pointer" asChild>
              <Link href="/dashboard/scouting/reports">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1" style={{ fontFamily: "var(--font-montserrat)" }}>
                        Create Report
                      </h3>
                      <p className="text-sm text-muted-foreground">New scouting evaluation</p>
                    </div>
                  </div>
                </CardContent>
              </Link>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer" asChild>
              <Link href="/dashboard/scouting/evaluations">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-lg bg-secondary/10 flex items-center justify-center">
                      <TrendingUp className="w-7 h-7 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1" style={{ fontFamily: "var(--font-montserrat)" }}>
                        Evaluations
                      </h3>
                      <p className="text-sm text-muted-foreground">Rate player performance</p>
                    </div>
                  </div>
                </CardContent>
              </Link>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer" asChild>
              <Link href="/dashboard/scouting/players">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-lg bg-chart-3/10 flex items-center justify-center">
                      <Users className="w-7 h-7 text-chart-3" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1" style={{ fontFamily: "var(--font-montserrat)" }}>
                        Players
                      </h3>
                      <p className="text-sm text-muted-foreground">View all players</p>
                    </div>
                  </div>
                </CardContent>
              </Link>
            </Card>
          </div>

          {/* Recent Reports */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Scouting Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentReports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">{report.player.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-semibold">{report.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {report.player} • {report.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-chart-3 fill-chart-3" />
                        <span className="font-bold">{report.rating}</span>
                      </div>
                      <Button size="sm" variant="ghost">
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                <Link href="/dashboard/scouting/reports">View All Reports</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
