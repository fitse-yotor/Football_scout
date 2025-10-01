"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Award, Target } from "lucide-react"

export default function PlayerCareerPage() {
  const milestones = [
    { year: "2025", event: "Top Scorer - Ethiopian Premier League", type: "achievement" },
    { year: "2024", event: "Joined Addis Ababa FC", type: "transfer" },
    { year: "2023", event: "First International Call-up", type: "achievement" },
    { year: "2022", event: "Professional Debut", type: "milestone" },
  ]

  return (
    <AuthGuard allowedRoles={["player"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
              Career Growth
            </h1>
            <p className="text-muted-foreground">Track your career progression and achievements.</p>
          </div>

          {/* Career Stats Overview */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Career Goals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-primary mb-2">87</p>
                <p className="text-sm text-muted-foreground">Total career goals</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Award className="w-5 h-5 text-secondary" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-secondary mb-2">12</p>
                <p className="text-sm text-muted-foreground">Awards and honors</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Target className="w-5 h-5 text-chart-3" />
                  Market Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-chart-3 mb-2">$2.5M</p>
                <p className="text-sm text-muted-foreground">Estimated value</p>
              </CardContent>
            </Card>
          </div>

          {/* Career Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Career Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-primary">{milestone.year}</span>
                      </div>
                      {index < milestones.length - 1 && <div className="w-0.5 h-full bg-border mt-2" />}
                    </div>
                    <div className="flex-1 pb-6">
                      <p className="font-semibold mb-1">{milestone.event}</p>
                      <p className="text-sm text-muted-foreground capitalize">{milestone.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Season Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Season-by-Season Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold">2024/25 Season</span>
                    <span className="text-sm font-bold">24 Goals</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: "80%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold">2023/24 Season</span>
                    <span className="text-sm font-bold">18 Goals</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-secondary" style={{ width: "60%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold">2022/23 Season</span>
                    <span className="text-sm font-bold">15 Goals</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-chart-3" style={{ width: "50%" }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
