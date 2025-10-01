import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Activity, TrendingUp, Target } from "lucide-react"

export function AnalyticsPreview() {
  return (
    <section id="analytics" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <h2
          className="text-4xl md:text-5xl font-black text-center mb-4 text-balance"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Professional Analytics
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
          OPTA-style analytics and comprehensive performance metrics to showcase player abilities to scouts and agents
          worldwide.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Match Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Comprehensive match statistics including passes, shots, tackles, and possession data.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-2">
                <Activity className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle>Performance Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Track player development over time with detailed performance metrics and growth indicators.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mb-2">
                <TrendingUp className="w-6 h-6 text-chart-3" />
              </div>
              <CardTitle>Scouting Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Professional scouting evaluations using standardized templates and rating systems.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-chart-4/10 flex items-center justify-center mb-2">
                <Target className="w-6 h-6 text-chart-4" />
              </div>
              <CardTitle>Heatmaps & Visuals</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Visual representations of player positioning, movement patterns, and field coverage.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Sample Stats Widget */}
        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl" style={{ fontFamily: "var(--font-montserrat)" }}>
                Live Stats Example
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary mb-1">87%</p>
                  <p className="text-sm text-muted-foreground">Pass Accuracy</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-secondary mb-1">12.4</p>
                  <p className="text-sm text-muted-foreground">km Covered</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-chart-3 mb-1">8</p>
                  <p className="text-sm text-muted-foreground">Shots on Target</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-chart-4 mb-1">94%</p>
                  <p className="text-sm text-muted-foreground">Duel Success</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
