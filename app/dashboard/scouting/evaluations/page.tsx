"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { useState } from "react"

export default function ScoutingEvaluationsPage() {
  const [ratings, setRatings] = useState({
    technical: [7],
    physical: [8],
    tactical: [7],
    mental: [8],
  })

  return (
    <AuthGuard allowedRoles={["scouting"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
              Player Evaluation
            </h1>
            <p className="text-muted-foreground">Rate player performance using standardized metrics.</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Create Evaluation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="player">Select Player</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a player" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="abebe">Abebe Bekele</SelectItem>
                    <SelectItem value="mekdes">Mekdes Tadesse</SelectItem>
                    <SelectItem value="dawit">Dawit Mekonnen</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Technical Skills</Label>
                    <span className="text-sm font-bold">{ratings.technical[0]}/10</span>
                  </div>
                  <Slider
                    value={ratings.technical}
                    onValueChange={(value) => setRatings({ ...ratings, technical: value })}
                    max={10}
                    step={0.5}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Physical Attributes</Label>
                    <span className="text-sm font-bold">{ratings.physical[0]}/10</span>
                  </div>
                  <Slider
                    value={ratings.physical}
                    onValueChange={(value) => setRatings({ ...ratings, physical: value })}
                    max={10}
                    step={0.5}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Tactical Awareness</Label>
                    <span className="text-sm font-bold">{ratings.tactical[0]}/10</span>
                  </div>
                  <Slider
                    value={ratings.tactical}
                    onValueChange={(value) => setRatings({ ...ratings, tactical: value })}
                    max={10}
                    step={0.5}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Mental Strength</Label>
                    <span className="text-sm font-bold">{ratings.mental[0]}/10</span>
                  </div>
                  <Slider
                    value={ratings.mental}
                    onValueChange={(value) => setRatings({ ...ratings, mental: value })}
                    max={10}
                    step={0.5}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Evaluation Notes</Label>
                <Textarea id="notes" placeholder="Add detailed observations and recommendations..." rows={6} />
              </div>

              <div className="flex gap-3">
                <Button className="flex-1">Save Evaluation</Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
