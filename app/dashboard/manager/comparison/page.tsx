"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Download, X } from "lucide-react"
import { useState } from "react"
import { RadarChart } from "@/components/radar-chart"

export default function ManagerComparisonPage() {
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>(["abebe"])

  const availablePlayers = [
    { id: "abebe", name: "Abebe Bekele", position: "Forward" },
    { id: "mekdes", name: "Mekdes Tadesse", position: "Midfielder" },
    { id: "dawit", name: "Dawit Mekonnen", position: "Defender" },
  ]

  const playerData = {
    abebe: {
      name: "Abebe Bekele",
      position: "Forward",
      stats: { goals: 24, assists: 12, passAccuracy: 82, shotsOnTarget: 72 },
      radarData: [
        { category: "Attacking", value: 90 },
        { category: "Passing", value: 82 },
        { category: "Dribbling", value: 85 },
        { category: "Defending", value: 45 },
        { category: "Physical", value: 78 },
        { category: "Mental", value: 80 },
      ],
    },
    mekdes: {
      name: "Mekdes Tadesse",
      position: "Midfielder",
      stats: { goals: 8, assists: 18, passAccuracy: 91, shotsOnTarget: 65 },
      radarData: [
        { category: "Attacking", value: 70 },
        { category: "Passing", value: 91 },
        { category: "Dribbling", value: 88 },
        { category: "Defending", value: 68 },
        { category: "Physical", value: 72 },
        { category: "Mental", value: 85 },
      ],
    },
    dawit: {
      name: "Dawit Mekonnen",
      position: "Defender",
      stats: { goals: 3, assists: 5, passAccuracy: 88, shotsOnTarget: 45 },
      radarData: [
        { category: "Attacking", value: 40 },
        { category: "Passing", value: 88 },
        { category: "Dribbling", value: 55 },
        { category: "Defending", value: 92 },
        { category: "Physical", value: 85 },
        { category: "Mental", value: 82 },
      ],
    },
  }

  const addPlayer = (playerId: string) => {
    if (selectedPlayers.length < 3 && !selectedPlayers.includes(playerId)) {
      setSelectedPlayers([...selectedPlayers, playerId])
    }
  }

  const removePlayer = (playerId: string) => {
    setSelectedPlayers(selectedPlayers.filter((id) => id !== playerId))
  }

  const getPlayerColor = (index: number) => {
    const colors = ["#059669", "#10b981", "#f59e0b"]
    return colors[index] || colors[0]
  }

  return (
    <AuthGuard allowedRoles={["manager", "agent"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
              Player Comparison
            </h1>
            <p className="text-muted-foreground">Compare players side-by-side with detailed analytics.</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Select Players</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                {selectedPlayers.map((playerId, index) => {
                  const player = playerData[playerId as keyof typeof playerData]
                  return (
                    <div
                      key={playerId}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg border-2"
                      style={{ borderColor: getPlayerColor(index) }}
                    >
                      <span className="font-semibold">{player.name}</span>
                      <Badge variant="outline">{player.position}</Badge>
                      <button onClick={() => removePlayer(playerId)} className="ml-2 hover:bg-muted rounded-full p-1">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )
                })}

                {selectedPlayers.length < 3 && (
                  <Select onValueChange={addPlayer}>
                    <SelectTrigger className="w-[200px]">
                      <SelectValue placeholder="Add player..." />
                    </SelectTrigger>
                    <SelectContent>
                      {availablePlayers
                        .filter((p) => !selectedPlayers.includes(p.id))
                        .map((player) => (
                          <SelectItem key={player.id} value={player.id}>
                            {player.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Performance Radar</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] flex items-center justify-center">
                <RadarChart
                  players={selectedPlayers.map((playerId, index) => ({
                    name: playerData[playerId as keyof typeof playerData].name,
                    data: playerData[playerId as keyof typeof playerData].radarData,
                    color: getPlayerColor(index),
                  }))}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Statistics Comparison</CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="grid grid-cols-4 gap-4 items-center font-semibold pb-2 border-b">
                  <span>Metric</span>
                  {selectedPlayers.map((playerId, index) => (
                    <div key={playerId} className="text-center" style={{ color: getPlayerColor(index) }}>
                      {playerData[playerId as keyof typeof playerData].name.split(" ")[0]}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-4 items-center">
                  <span className="text-sm text-muted-foreground">Goals</span>
                  {selectedPlayers.map((playerId, index) => (
                    <div key={playerId} className="text-center">
                      <span className="font-bold" style={{ color: getPlayerColor(index) }}>
                        {playerData[playerId as keyof typeof playerData].stats.goals}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-4 items-center">
                  <span className="text-sm text-muted-foreground">Assists</span>
                  {selectedPlayers.map((playerId, index) => (
                    <div key={playerId} className="text-center">
                      <span className="font-bold" style={{ color: getPlayerColor(index) }}>
                        {playerData[playerId as keyof typeof playerData].stats.assists}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-4 items-center">
                  <span className="text-sm text-muted-foreground">Pass Accuracy</span>
                  {selectedPlayers.map((playerId, index) => (
                    <div key={playerId} className="text-center">
                      <span className="font-bold" style={{ color: getPlayerColor(index) }}>
                        {playerData[playerId as keyof typeof playerData].stats.passAccuracy}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
