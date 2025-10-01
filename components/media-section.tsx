import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import Link from "next/link"

export function MediaSection() {
  const highlights = [
    {
      title: "Amazing Goal by Abebe Bekele",
      thumbnail: "/football-goal-celebration.jpg",
      duration: "0:45",
    },
    {
      title: "Mekdes Tadesse - Midfield Masterclass",
      thumbnail: "/football-midfielder-passing.jpg",
      duration: "2:15",
    },
    {
      title: "Defensive Highlights - Dawit Mekonnen",
      thumbnail: "/football-defender-tackle.jpg",
      duration: "1:30",
    },
  ]

  return (
    <section id="media" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <h2
          className="text-4xl md:text-5xl font-black text-center mb-4 text-balance"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Media & Highlights
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
          Watch featured videos, match highlights, and player showcases from Ethiopian football talent.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((video) => (
            <Card key={video.title} className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
              <div className="relative aspect-video bg-muted">
                <img
                  src={video.thumbnail || "/placeholder.svg"}
                  alt={video.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                    <Play className="w-8 h-8 text-primary ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
              </div>
              <CardContent className="pt-4">
                <h3 className="font-bold text-lg" style={{ fontFamily: "var(--font-montserrat)" }}>
                  {video.title}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild>
            <Link href="/media">View All Highlights</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
