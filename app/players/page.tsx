import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockPlayers } from "@/lib/mock-data"
import { Search, Filter } from "lucide-react"
import Link from "next/link"

export default function PlayersPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Player Database</h1>
          <p className="text-muted-foreground text-lg">
            Browse comprehensive profiles and statistics for Ethiopian football players
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input placeholder="Search players by name, position, or club..." className="pl-10" />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockPlayers.map((player) => (
            <Card key={player.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square relative overflow-hidden bg-muted">
                <img
                  src={player.avatar || "/placeholder.svg?height=400&width=400"}
                  alt={player.name}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">{player.name}</CardTitle>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{player.position}</span>
                  <span className="text-xl font-bold text-primary">{player.rating}</span>
                </div>
                <p className="text-sm text-muted-foreground">{player.club}</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{player.stats.goals}</p>
                    <p className="text-xs text-muted-foreground">Goals</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">{player.stats.assists}</p>
                    <p className="text-xs text-muted-foreground">Assists</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">{player.stats.appearances}</p>
                    <p className="text-xs text-muted-foreground">Apps</p>
                  </div>
                </div>
                <Button className="w-full bg-transparent" variant="outline" asChild>
                  <Link href={`/players/${player.id}`}>View Full Profile</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
