import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { PlayersShowcase } from "@/components/players-showcase"
import { AnalyticsPreview } from "@/components/analytics-preview"
import { ComparisonToolPreview } from "@/components/comparison-tool-preview"
import { MediaSection } from "@/components/media-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <PlayersShowcase />
      <AnalyticsPreview />
      <ComparisonToolPreview />
      <MediaSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
