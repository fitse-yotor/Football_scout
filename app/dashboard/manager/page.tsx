"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, BarChart3, FileText, TrendingUp, Target, Zap } from "lucide-react"
import Link from "next/link"
import { mockPlayers, mockReports } from "@/lib/mock-data"

export default function ManagerDashboardPage() {
  return (
    <AuthGuard allowedRoles={["manager"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-black mb-2">Manager Dashboard</h1>
            <p className="text-muted-foreground">Access player profiles, analytics, and comparison tools.</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{mockPlayers.length}</p>
                    <p className="text-sm text-muted-foreground">Players</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{mockReports.length}</p>
                    <p className="text-sm text-muted-foreground">Reports</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">82.5</p>
                    <p className="text-sm text-muted-foreground">Avg Rating</p>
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
                    <p className="text-2xl font-bold">+12%</p>
                    <p className="text-sm text-muted-foreground">Growth</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Player List */}
          <Card>
            <CardHeader>
              <CardTitle>Player Roster</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockPlayers.map((player) => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={player.avatar || "/placeholder.svg"}
                        alt={player.name}
                        className="w-14 h-14 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold">{player.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {player.position} • {player.club}
                        </p>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="flex items-center gap-1 text-xs">
                            <Target className="w-3 h-3" />
                            {player.stats.goals} goals
                          </span>
                          <span className="flex items-center gap-1 text-xs">
                            <Zap className="w-3 h-3" />
                            {player.stats.assists} assists
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{player.rating}</p>
                        <p className="text-xs text-muted-foreground">Rating</p>
                      </div>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        View Profile
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-auto py-6 flex-col gap-2 bg-transparent" asChild>
                  <Link href="/dashboard/manager/comparison">
                    <BarChart3 className="w-6 h-6" />
                    <span>Compare Players</span>
                  </Link>
                </Button>
                <Button variant="outline" className="h-auto py-6 flex-col gap-2 bg-transparent">
                  <FileText className="w-6 h-6" />
                  <span>View Reports</span>
                </Button>
                <Button variant="outline" className="h-auto py-6 flex-col gap-2 bg-transparent">
                  <Users className="w-6 h-6" />
                  <span>Team Analytics</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
