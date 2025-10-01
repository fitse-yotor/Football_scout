"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Save, Target } from "lucide-react"
import { getCurrentUser } from "@/lib/auth"

export default function ScoutingProfilePage() {
  const user = getCurrentUser()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: "var(--font-montserrat)" }}>
            Scout Profile
          </h1>
          <p className="text-muted-foreground mt-1">Manage your scouting profile and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your scouting profile</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue={user?.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue={user?.email} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="region">Scouting Region</Label>
                <Input id="region" defaultValue="East Africa" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialization">Position Specialization</Label>
                <Input id="specialization" defaultValue="Forwards & Attacking Midfielders" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="leagues">Leagues Covered</Label>
                <Input id="leagues" defaultValue="Ethiopian Premier League, Kenyan Premier League" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Scouting Experience</Label>
                <Textarea
                  id="bio"
                  rows={4}
                  defaultValue="Professional scout with 8+ years of experience identifying talent across East African football leagues."
                />
              </div>
              <Button className="bg-primary hover:bg-primary/90">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Picture</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-4">
                <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-4xl font-bold text-primary">{user?.name.charAt(0)}</span>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  Upload Photo
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Scouting Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Players Scouted</span>
                  <span className="font-bold text-primary">156</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Reports Submitted</span>
                  <span className="font-bold text-primary">89</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Successful Signings</span>
                  <span className="font-bold text-primary">12</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
