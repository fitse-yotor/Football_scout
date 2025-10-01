import { Button } from "@/components/ui/button"
import { FootballField } from "./football-field"
import Link from "next/link"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <FootballField />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1
          className="text-5xl md:text-7xl font-black text-white mb-6 animate-fade-in text-balance"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Empowering Ethiopian Players to Reach Global Leagues
        </h1>

        <p
          className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-in-up text-pretty"
          style={{ fontFamily: "var(--font-open-sans)" }}
        >
          Track. Analyze. Promote. Succeed.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up">
          <Button size="lg" className="text-lg px-8 py-6" asChild>
            <Link href="/register?role=player">Join as Player</Link>
          </Button>
          <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
            <Link href="/register?role=scout">For Scouts & Agents</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white hover:text-primary"
            asChild
          >
            <Link href="#players">Explore Player Stats</Link>
          </Button>
        </div>
      </div>

      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50 pointer-events-none" />
    </section>
  )
}
