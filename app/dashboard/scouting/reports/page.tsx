"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Plus, Eye, Edit, Star } from "lucide-react"
import Link from "next/link"

export default function ScoutingReportsPage() {
  const reports = [
    {
      id: 1,
      player: "Abebe Bekele",
      title: "Technical Skills Assessment",
      date: "2025-01-14",
      rating: 8.5,
      categories: ["Technical", "Physical", "Mental"],
    },
    {
      id: 2,
      player: "Mekdes Tadesse",
      title: "Tactical Awareness Report",
      date: "2025-01-11",
      rating: 9.0,
      categories: ["Tactical", "Technical", "Leadership"],
    },
    {
      id: 3,
      player: "Dawit Mekonnen",
      title: "Defensive Capabilities",
      date: "2025-01-09",
      rating: 8.2,
      categories: ["Defensive", "Physical", "Positioning"],
    },
  ]

  return (
    <AuthGuard allowedRoles={["scouting"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                Scouting Reports
              </h1>
              <p className="text-muted-foreground">View and manage all scouting evaluations.</p>
            </div>
            <Button asChild>
              <Link href="/dashboard/scouting/reports/new">
                <Plus className="w-4 h-4 mr-2" />
                Create Report
              </Link>
            </Button>
          </div>

          <div className="grid gap-4">
            {reports.map((report) => (
              <Card key={report.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-lg" style={{ fontFamily: "var(--font-montserrat)" }}>
                            {report.title}
                          </h3>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-chart-3 fill-chart-3" />
                            <span className="font-bold text-sm">{report.rating}</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {report.player} • {report.date}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {report.categories.map((category, idx) => (
                            <Badge key={idx} variant="outline">
                              {category}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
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
