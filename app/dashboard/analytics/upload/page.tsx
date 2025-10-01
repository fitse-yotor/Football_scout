"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, Video } from "lucide-react"
import { useState } from "react"

export default function AnalyticsUploadPage() {
  const [uploading, setUploading] = useState(false)

  const handleUpload = () => {
    setUploading(true)
    // Simulate upload
    setTimeout(() => {
      setUploading(false)
      alert("Video uploaded successfully!")
    }, 2000)
  }

  return (
    <AuthGuard allowedRoles={["analytics"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
              Upload Match Video
            </h1>
            <p className="text-muted-foreground">Upload match footage for analysis and report generation.</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Video Upload</CardTitle>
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

              <div className="space-y-2">
                <Label htmlFor="match">Match Details</Label>
                <Input id="match" placeholder="e.g., vs. Addis Ababa FC - January 15, 2025" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Add notes about the match or specific moments to analyze..."
                  rows={4}
                />
              </div>

              <div className="border-2 border-dashed border-border rounded-lg p-8">
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Video className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                    Upload Video File
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Drag and drop your video file here, or click to browse
                  </p>
                  <Button variant="outline">
                    <Upload className="w-4 h-4 mr-2" />
                    Choose File
                  </Button>
                  <p className="text-xs text-muted-foreground mt-4">Supported formats: MP4, MOV, AVI (Max 2GB)</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={handleUpload} disabled={uploading} className="flex-1">
                  {uploading ? "Uploading..." : "Upload Video"}
                </Button>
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
