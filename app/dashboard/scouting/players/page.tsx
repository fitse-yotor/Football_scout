"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Eye, Star } from "lucide-react"

export default function ScoutingPlayersPage() {
  const players = [
    { id: 1, name: "Abebe Bekele", position: "Forward", age: 24, club: "Addis Ababa FC", rating: 8.5, reports: 5 },
    {
      id: 2,
      name: "Mekdes Tadesse",
      position: "Midfielder",
      age: 22,
      club: "Ethiopian Coffee SC",
      rating: 9.0,
      reports: 4,
    },
    {
      id: 3,
      name: "Dawit Mekonnen",
      position: "Defender",
      age: 26,
      club: "Saint George SC",
      rating: 8.2,
      reports: 6,
    },
  ]

  return (
    <AuthGuard allowedRoles={["scouting"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
              Players Database
            </h1>
            <p className="text-muted-foreground">Browse and evaluate registered players.</p>
          </div>

          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search players..." className="pl-10" />
            </div>
            <Button variant="outline">Filter</Button>
          </div>

          <div className="grid gap-4">
            {players.map((player) => (
              <Card key={player.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xl font-bold text-primary">{player.name.charAt(0)}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1" style={{ fontFamily: "var(--font-montserrat)" }}>
                          {player.name}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <Badge>{player.position}</Badge>
                          <span className="text-sm text-muted-foreground">{player.age} years</span>
                          <span className="text-sm text-muted-foreground">• {player.club}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-chart-3 fill-chart-3" />
                            <span className="text-sm font-bold">{player.rating}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">{player.reports} reports</span>
                        </div>
                      </div>
                    </div>
                    <Button size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
