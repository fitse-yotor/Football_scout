import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { mockPlayers, mockReports } from "@/lib/mock-data"
import {
  ArrowLeft,
  TrendingUp,
  Target,
  Zap,
  Activity,
  Shield,
  Users,
  Clock,
  MapPin,
  Calendar,
  Trophy,
  BarChart3,
} from "lucide-react"
import Link from "next/link"

export function generateStaticParams() {
  return mockPlayers.map((player) => ({
    id: player.id,
  }))
}

export default function PlayerProfilePage({ params }: { params: { id: string } }) {
  const player = mockPlayers.find((p) => p.id === params.id)

  if (!player) {
    notFound()
  }

  const playerReports = mockReports.filter((r) => r.player === player.name)

  const statCategories = [
    { label: "Pass Accuracy", value: player.stats.passAccuracy, icon: Target },
    { label: "Dribbles", value: Math.min(player.stats.dribbles, 100), icon: Zap },
    { label: "Tackles", value: Math.min(player.stats.tackles * 2, 100), icon: Shield },
    { label: "Aerial Duels", value: Math.min(player.stats.aerialDuels, 100), icon: TrendingUp },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" className="mb-6" asChild>
          <Link href="/players">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Players
          </Link>
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Player Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardContent className="pt-6">
                <div className="aspect-square relative overflow-hidden rounded-lg bg-muted mb-4">
                  <img
                    src={player.avatar || "/placeholder.svg?height=400&width=400"}
                    alt={player.name}
                    className="object-cover w-full h-full"
                  />
                </div>
                <h1 className="text-3xl font-black mb-2">{player.name}</h1>
                <p className="text-xl text-muted-foreground mb-4">{player.position}</p>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Club:</span>
                    <span className="font-semibold">{player.club}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Nationality:</span>
                    <span className="font-semibold">{player.nationality}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Age:</span>
                    <span className="font-semibold">{player.age} years</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Trophy className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">League:</span>
                    <span className="font-semibold">{player.league}</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Overall Rating</span>
                    <span className="text-3xl font-black text-primary">{player.rating}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Market Value</span>
                    <span className="text-xl font-bold">{player.marketValue}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Contract Until</span>
                    <span className="font-semibold">{player.contract}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Stats & Reports */}
          <div className="lg:col-span-2 space-y-6">
            {/* Season Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Season Statistics 2024/25
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Activity className="w-8 h-8 text-primary" />
                    </div>
                    <p className="text-3xl font-black">{player.stats.appearances}</p>
                    <p className="text-sm text-muted-foreground">Appearances</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Target className="w-8 h-8 text-green-500" />
                    </div>
                    <p className="text-3xl font-black">{player.stats.goals}</p>
                    <p className="text-sm text-muted-foreground">Goals</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Zap className="w-8 h-8 text-yellow-500" />
                    </div>
                    <p className="text-3xl font-black">{player.stats.assists}</p>
                    <p className="text-sm text-muted-foreground">Assists</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Clock className="w-8 h-8 text-blue-500" />
                    </div>
                    <p className="text-3xl font-black">{player.stats.minutesPlayed.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Minutes</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {statCategories.map((stat) => (
                    <div key={stat.label}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <stat.icon className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium">{stat.label}</span>
                        </div>
                        <span className="text-sm font-bold">{stat.value}%</span>
                      </div>
                      <Progress value={stat.value} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Detailed Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Detailed Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-sm text-muted-foreground mb-1">Shots on Target</p>
                    <p className="text-2xl font-bold">{player.stats.shotsOnTarget}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-sm text-muted-foreground mb-1">Tackles</p>
                    <p className="text-2xl font-bold">{player.stats.tackles}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-sm text-muted-foreground mb-1">Interceptions</p>
                    <p className="text-2xl font-bold">{player.stats.interceptions}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-sm text-muted-foreground mb-1">Aerial Duels Won</p>
                    <p className="text-2xl font-bold">{player.stats.aerialDuels}%</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-sm text-muted-foreground mb-1">Successful Dribbles</p>
                    <p className="text-2xl font-bold">{player.stats.dribbles}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-sm text-muted-foreground mb-1">Pass Accuracy</p>
                    <p className="text-2xl font-bold">{player.stats.passAccuracy}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reports */}
            {playerReports.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Scouting Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {playerReports.map((report) => (
                      <div key={report.id} className="p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold">{report.title}</h3>
                          <Badge variant="secondary">{report.type}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{report.summary}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>By {report.author}</span>
                          <span>{report.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
