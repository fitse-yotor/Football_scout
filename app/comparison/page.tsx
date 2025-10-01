"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Download, X } from "lucide-react"
import { useState } from "react"
import { RadarChart } from "@/components/radar-chart"

export default function ComparisonPage() {
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>(["abebe", "mekdes"])

  const availablePlayers = [
    { id: "abebe", name: "Abebe Bekele", position: "Forward" },
    { id: "mekdes", name: "Mekdes Tadesse", position: "Midfielder" },
    { id: "dawit", name: "Dawit Mekonnen", position: "Defender" },
    { id: "samuel", name: "Samuel Gebre", position: "Forward" },
    { id: "helen", name: "Helen Assefa", position: "Midfielder" },
  ]

  const playerData = {
    abebe: {
      name: "Abebe Bekele",
      position: "Forward",
      age: 24,
      club: "Addis Ababa FC",
      stats: {
        goals: 24,
        assists: 12,
        passAccuracy: 82,
        shotsOnTarget: 72,
        dribbles: 68,
        tackles: 45,
        distance: 12.4,
        sprints: 48,
        aerialDuels: 68,
        groundDuels: 72,
      },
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
      age: 22,
      club: "Ethiopian Coffee SC",
      stats: {
        goals: 8,
        assists: 18,
        passAccuracy: 91,
        shotsOnTarget: 65,
        dribbles: 72,
        tackles: 68,
        distance: 11.8,
        sprints: 42,
        aerialDuels: 58,
        groundDuels: 75,
      },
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
      age: 26,
      club: "Saint George SC",
      stats: {
        goals: 3,
        assists: 5,
        passAccuracy: 88,
        shotsOnTarget: 45,
        dribbles: 42,
        tackles: 92,
        distance: 10.8,
        sprints: 38,
        aerialDuels: 85,
        groundDuels: 88,
      },
      radarData: [
        { category: "Attacking", value: 40 },
        { category: "Passing", value: 88 },
        { category: "Dribbling", value: 55 },
        { category: "Defending", value: 92 },
        { category: "Physical", value: 85 },
        { category: "Mental", value: 82 },
      ],
    },
    samuel: {
      name: "Samuel Gebre",
      position: "Forward",
      age: 23,
      club: "Bahir Dar FC",
      stats: {
        goals: 19,
        assists: 9,
        passAccuracy: 79,
        shotsOnTarget: 68,
        dribbles: 75,
        tackles: 38,
        distance: 12.1,
        sprints: 52,
        aerialDuels: 72,
        groundDuels: 65,
      },
      radarData: [
        { category: "Attacking", value: 85 },
        { category: "Passing", value: 79 },
        { category: "Dribbling", value: 82 },
        { category: "Defending", value: 38 },
        { category: "Physical", value: 80 },
        { category: "Mental", value: 75 },
      ],
    },
    helen: {
      name: "Helen Assefa",
      position: "Midfielder",
      age: 21,
      club: "Addis Ababa FC",
      stats: {
        goals: 6,
        assists: 15,
        passAccuracy: 89,
        shotsOnTarget: 62,
        dribbles: 78,
        tackles: 72,
        distance: 11.5,
        sprints: 45,
        aerialDuels: 55,
        groundDuels: 78,
      },
      radarData: [
        { category: "Attacking", value: 68 },
        { category: "Passing", value: 89 },
        { category: "Dribbling", value: 85 },
        { category: "Defending", value: 72 },
        { category: "Physical", value: 70 },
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
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-24">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: "var(--font-montserrat)" }}>
              Player Comparison Tool
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Compare up to 3 players side-by-side with comprehensive statistics and performance metrics.
            </p>
          </div>

          {/* Player Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Players to Compare</CardTitle>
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

          {/* Player Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedPlayers.map((playerId, index) => {
              const player = playerData[playerId as keyof typeof playerData]
              return (
                <Card key={playerId} className="border-2" style={{ borderColor: getPlayerColor(index) }}>
                  <CardContent className="pt-6">
                    <div className="text-center mb-6">
                      <div
                        className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center"
                        style={{ backgroundColor: `${getPlayerColor(index)}20` }}
                      >
                        <span className="text-3xl font-bold" style={{ color: getPlayerColor(index) }}>
                          {player.name.charAt(0)}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "var(--font-montserrat)" }}>
                        {player.name}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {player.position} • {player.age} years
                      </p>
                      <p className="text-muted-foreground text-sm">{player.club}</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Goals</span>
                        <span className="font-bold">{player.stats.goals}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Assists</span>
                        <span className="font-bold">{player.stats.assists}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Pass Accuracy</span>
                        <span className="font-bold">{player.stats.passAccuracy}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shot Accuracy</span>
                        <span className="font-bold">{player.stats.shotsOnTarget}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Radar Chart Comparison */}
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

          {/* Detailed Stats Comparison */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Detailed Statistics</CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export to PDF
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Attacking Stats */}
                <div>
                  <h4 className="font-bold mb-3" style={{ fontFamily: "var(--font-montserrat)" }}>
                    Attacking
                  </h4>
                  <div className="space-y-3">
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
                      <span className="text-sm text-muted-foreground">Shots on Target</span>
                      {selectedPlayers.map((playerId, index) => (
                        <div key={playerId} className="text-center">
                          <span className="font-bold" style={{ color: getPlayerColor(index) }}>
                            {playerData[playerId as keyof typeof playerData].stats.shotsOnTarget}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Passing Stats */}
                <div className="pt-4 border-t">
                  <h4 className="font-bold mb-3" style={{ fontFamily: "var(--font-montserrat)" }}>
                    Passing & Dribbling
                  </h4>
                  <div className="space-y-3">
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
                    <div className="grid grid-cols-4 gap-4 items-center">
                      <span className="text-sm text-muted-foreground">Dribbles Completed</span>
                      {selectedPlayers.map((playerId, index) => (
                        <div key={playerId} className="text-center">
                          <span className="font-bold" style={{ color: getPlayerColor(index) }}>
                            {playerData[playerId as keyof typeof playerData].stats.dribbles}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Defensive Stats */}
                <div className="pt-4 border-t">
                  <h4 className="font-bold mb-3" style={{ fontFamily: "var(--font-montserrat)" }}>
                    Defending
                  </h4>
                  <div className="space-y-3">
                    <div className="grid grid-cols-4 gap-4 items-center">
                      <span className="text-sm text-muted-foreground">Tackles Won</span>
                      {selectedPlayers.map((playerId, index) => (
                        <div key={playerId} className="text-center">
                          <span className="font-bold" style={{ color: getPlayerColor(index) }}>
                            {playerData[playerId as keyof typeof playerData].stats.tackles}%
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                      <span className="text-sm text-muted-foreground">Aerial Duels Won</span>
                      {selectedPlayers.map((playerId, index) => (
                        <div key={playerId} className="text-center">
                          <span className="font-bold" style={{ color: getPlayerColor(index) }}>
                            {playerData[playerId as keyof typeof playerData].stats.aerialDuels}%
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                      <span className="text-sm text-muted-foreground">Ground Duels Won</span>
                      {selectedPlayers.map((playerId, index) => (
                        <div key={playerId} className="text-center">
                          <span className="font-bold" style={{ color: getPlayerColor(index) }}>
                            {playerData[playerId as keyof typeof playerData].stats.groundDuels}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Physical Stats */}
                <div className="pt-4 border-t">
                  <h4 className="font-bold mb-3" style={{ fontFamily: "var(--font-montserrat)" }}>
                    Physical Performance
                  </h4>
                  <div className="space-y-3">
                    <div className="grid grid-cols-4 gap-4 items-center">
                      <span className="text-sm text-muted-foreground">Distance Covered</span>
                      {selectedPlayers.map((playerId, index) => (
                        <div key={playerId} className="text-center">
                          <span className="font-bold" style={{ color: getPlayerColor(index) }}>
                            {playerData[playerId as keyof typeof playerData].stats.distance} km
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-4 gap-4 items-center">
                      <span className="text-sm text-muted-foreground">Sprints per Match</span>
                      {selectedPlayers.map((playerId, index) => (
                        <div key={playerId} className="text-center">
                          <span className="font-bold" style={{ color: getPlayerColor(index) }}>
                            {playerData[playerId as keyof typeof playerData].stats.sprints}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </main>
  )
}
