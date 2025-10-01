import { Target, Eye, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <h2
          className="text-4xl md:text-5xl font-black text-center mb-4 text-balance"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          About Us
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
          We are dedicated to bridging the gap between Ethiopian football talent and global opportunities through
          data-driven insights and professional analytics.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="pt-6">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Target className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-center mb-3" style={{ fontFamily: "var(--font-montserrat)" }}>
                Our Mission
              </h3>
              <p className="text-center text-muted-foreground text-pretty">
                To empower Ethiopian football players with world-class analytics and exposure, helping them reach
                international leagues and achieve their dreams.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="pt-6">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Eye className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-center mb-3" style={{ fontFamily: "var(--font-montserrat)" }}>
                Our Vision
              </h3>
              <p className="text-center text-muted-foreground text-pretty">
                To become the leading platform connecting African football talent with global opportunities through
                innovative technology and comprehensive player development.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardContent className="pt-6">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-center mb-3" style={{ fontFamily: "var(--font-montserrat)" }}>
                Our Values
              </h3>
              <p className="text-center text-muted-foreground text-pretty">
                Excellence, integrity, innovation, and dedication to nurturing talent. We believe in data-driven
                decisions and transparent player development.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
