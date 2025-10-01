import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Target, Zap } from "lucide-react"
import Link from "next/link"
import { mockPlayers } from "@/lib/mock-data"

export function PlayersShowcase() {
  const featuredPlayers = mockPlayers.slice(0, 3)

  return (
    <section id="players" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-4 text-balance">Featured Players</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
          Discover top-performing Ethiopian players with comprehensive statistics and performance analytics.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {featuredPlayers.map((player) => (
            <Card key={player.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square relative overflow-hidden bg-muted">
                <img
                  src={player.avatar || "/placeholder.svg"}
                  alt={player.name}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="pt-6">
                <h3 className="text-2xl font-bold mb-1">{player.name}</h3>
                <p className="text-muted-foreground mb-1">{player.position}</p>
                <p className="text-sm text-muted-foreground mb-4">{player.club}</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-2xl font-bold">{player.stats.goals}</p>
                      <p className="text-xs text-muted-foreground">Goals</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-secondary" />
                    <div>
                      <p className="text-2xl font-bold">{player.stats.assists}</p>
                      <p className="text-xs text-muted-foreground">Assists</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-muted-foreground">Rating</span>
                  <span className="text-2xl font-bold text-primary">{player.rating}</span>
                </div>

                <Button className="w-full bg-transparent" variant="outline" asChild>
                  <Link href={`/players/${player.id}`}>View Full Profile</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/players">
              <TrendingUp className="w-5 h-5 mr-2" />
              View All Players
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
