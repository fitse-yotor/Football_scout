"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Plus, Eye, Edit } from "lucide-react"
import Link from "next/link"

export default function AnalyticsReportsPage() {
  const reports = [
    {
      id: 1,
      player: "Abebe Bekele",
      title: "Match Performance Analysis",
      date: "2025-01-15",
      status: "completed",
      metrics: ["Goals: 2", "Shots: 8", "Pass Acc: 87%"],
    },
    {
      id: 2,
      player: "Mekdes Tadesse",
      title: "Monthly Performance Review",
      date: "2025-01-12",
      status: "completed",
      metrics: ["Assists: 4", "Key Passes: 12", "Distance: 11.2km"],
    },
    {
      id: 3,
      player: "Dawit Mekonnen",
      title: "Defensive Stats Report",
      date: "2025-01-10",
      status: "in-progress",
      metrics: ["Tackles: 18", "Interceptions: 12", "Clearances: 24"],
    },
  ]

  return (
    <AuthGuard allowedRoles={["analytics"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                Player Reports
              </h1>
              <p className="text-muted-foreground">View and manage all analytics reports.</p>
            </div>
            <Button asChild>
              <Link href="/dashboard/analytics/reports/new">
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
                        <h3 className="font-bold text-lg mb-1" style={{ fontFamily: "var(--font-montserrat)" }}>
                          {report.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {report.player} • {report.date}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {report.metrics.map((metric, idx) => (
                            <Badge key={idx} variant="outline">
                              {metric}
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
