import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function ComparisonToolPreview() {
  return (
    <section id="comparison" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2
          className="text-4xl md:text-5xl font-black text-center mb-4 text-balance"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Player Comparison Tool
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
          Compare up to 3 players side-by-side with comprehensive statistics, radar charts, and performance metrics.
        </p>

        <Card className="max-w-5xl mx-auto border-2">
          <CardHeader>
            <CardTitle className="text-2xl" style={{ fontFamily: "var(--font-montserrat)" }}>
              Interactive Comparison
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="text-center p-6 bg-muted rounded-lg">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary">AB</span>
                </div>
                <h3 className="font-bold text-lg mb-2">Abebe Bekele</h3>
                <p className="text-sm text-muted-foreground">Forward</p>
              </div>

              <div className="text-center p-6 bg-muted rounded-lg">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-secondary/10 flex items-center justify-center">
                  <span className="text-3xl font-bold text-secondary">MT</span>
                </div>
                <h3 className="font-bold text-lg mb-2">Mekdes Tadesse</h3>
                <p className="text-sm text-muted-foreground">Midfielder</p>
              </div>

              <div className="text-center p-6 bg-muted rounded-lg">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-chart-3/10 flex items-center justify-center">
                  <span className="text-3xl font-bold text-chart-3">DM</span>
                </div>
                <h3 className="font-bold text-lg mb-2">Dawit Mekonnen</h3>
                <p className="text-sm text-muted-foreground">Defender</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <span className="font-semibold">Goals</span>
                <div className="flex gap-8">
                  <span className="text-primary font-bold">24</span>
                  <span className="text-secondary font-bold">8</span>
                  <span className="text-chart-3 font-bold">3</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <span className="font-semibold">Assists</span>
                <div className="flex gap-8">
                  <span className="text-primary font-bold">12</span>
                  <span className="text-secondary font-bold">18</span>
                  <span className="text-chart-3 font-bold">5</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <span className="font-semibold">Pass Accuracy</span>
                <div className="flex gap-8">
                  <span className="text-primary font-bold">82%</span>
                  <span className="text-secondary font-bold">91%</span>
                  <span className="text-chart-3 font-bold">88%</span>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Button size="lg" asChild>
                <Link href="/comparison">
                  Try Full Comparison Tool
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
