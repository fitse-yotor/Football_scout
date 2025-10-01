"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Eye } from "lucide-react"

export default function PlayerReportsPage() {
  const reports = [
    {
      id: 1,
      title: "Match Performance vs. Addis Ababa FC",
      type: "Analytics",
      date: "2025-01-15",
      author: "Analytics Team",
      status: "completed",
    },
    {
      id: 2,
      title: "Scouting Report - January 2025",
      type: "Scouting",
      date: "2025-01-10",
      author: "Scout Michael Anderson",
      status: "completed",
    },
    {
      id: 3,
      title: "Monthly Performance Summary",
      type: "Analytics",
      date: "2025-01-05",
      author: "Analytics Team",
      status: "completed",
    },
    {
      id: 4,
      title: "Technical Skills Assessment",
      type: "Scouting",
      date: "2024-12-28",
      author: "Scout Sarah Williams",
      status: "completed",
    },
    {
      id: 5,
      title: "Season Mid-Point Review",
      type: "Analytics",
      date: "2024-12-20",
      author: "Analytics Team",
      status: "completed",
    },
  ]

  return (
    <AuthGuard allowedRoles={["player"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
              My Reports
            </h1>
            <p className="text-muted-foreground">View all analytics and scouting reports created for you.</p>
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
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <Badge variant={report.type === "Analytics" ? "default" : "secondary"}>{report.type}</Badge>
                          <span className="text-sm text-muted-foreground">{report.date}</span>
                          <span className="text-sm text-muted-foreground">• by {report.author}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4" />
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
