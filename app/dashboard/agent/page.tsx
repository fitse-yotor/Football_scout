"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, FileText, BarChart3, MessageSquare, TrendingUp, DollarSign } from "lucide-react"
import Link from "next/link"
import { mockPlayers, mockReports } from "@/lib/mock-data"

export default function AgentDashboardPage() {
  return (
    <AuthGuard allowedRoles={["agent"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-black mb-2">Agent Dashboard</h1>
            <p className="text-muted-foreground">Manage your clients, view reports, and track opportunities.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-sm text-muted-foreground">Clients</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">€8.5M</p>
                    <p className="text-sm text-muted-foreground">Total Value</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">5</p>
                    <p className="text-sm text-muted-foreground">Active Deals</p>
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
                    <p className="text-2xl font-bold">+18%</p>
                    <p className="text-sm text-muted-foreground">Growth</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Client List */}
          <Card>
            <CardHeader>
              <CardTitle>My Clients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockPlayers.slice(0, 3).map((player) => (
                  <div key={player.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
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
                        <p className="text-xs text-muted-foreground mt-1">Market Value: {player.marketValue}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{player.rating}</p>
                        <p className="text-xs text-muted-foreground">Rating</p>
                      </div>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Reports */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockReports.map((report) => (
                    <div key={report.id} className="p-3 bg-muted rounded-lg">
                      <h3 className="font-semibold text-sm mb-1">{report.title}</h3>
                      <p className="text-xs text-muted-foreground mb-2">{report.summary}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{report.date}</span>
                        <Button size="sm" variant="ghost">
                          View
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
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto py-6 flex-col gap-2 bg-transparent" asChild>
                    <Link href="/dashboard/agent/comparison">
                      <BarChart3 className="w-6 h-6" />
                      <span>Compare Players</span>
                    </Link>
                  </Button>
                  <Button variant="outline" className="h-auto py-6 flex-col gap-2 bg-transparent">
                    <FileText className="w-6 h-6" />
                    <span>View Reports</span>
                  </Button>
                  <Button variant="outline" className="h-auto py-6 flex-col gap-2 bg-transparent">
                    <MessageSquare className="w-6 h-6" />
                    <span>Messages</span>
                  </Button>
                  <Button variant="outline" className="h-auto py-6 flex-col gap-2 bg-transparent">
                    <Users className="w-6 h-6" />
                    <span>Find Players</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
