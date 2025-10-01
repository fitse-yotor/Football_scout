"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Plus } from "lucide-react"

export default function AnalyticsTemplatesPage() {
  const templates = [
    {
      id: 1,
      name: "Match Performance Report",
      description: "Standard match analysis with goals, assists, and key metrics",
      metrics: 12,
    },
    {
      id: 2,
      name: "Monthly Summary Report",
      description: "Comprehensive monthly performance overview",
      metrics: 18,
    },
    {
      id: 3,
      name: "Position-Specific Analysis",
      description: "Detailed analysis based on player position",
      metrics: 15,
    },
    { id: 4, name: "Physical Performance Report", description: "Focus on physical stats and fitness", metrics: 10 },
  ]

  return (
    <AuthGuard allowedRoles={["analytics"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
                Report Templates
              </h1>
              <p className="text-muted-foreground">Manage standardized report templates and metrics.</p>
            </div>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Template
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {templates.map((template) => (
              <Card key={template.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg mb-1">{template.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{template.description}</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">{template.metrics} metrics included</p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                      <Button size="sm">Use Template</Button>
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
