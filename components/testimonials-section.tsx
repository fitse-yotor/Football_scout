import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Samuel Gebre",
      role: "Professional Player - European League",
      content:
        "This platform helped me get noticed by international scouts. The analytics reports showcased my abilities in a professional way that caught the attention of my current club.",
      avatar: "/ethiopian-football-player-portrait.jpg",
    },
    {
      name: "Coach Michael Anderson",
      role: "International Scout",
      content:
        "The comprehensive analytics and standardized reports make it easy to evaluate Ethiopian talent. The comparison tool is invaluable for making informed decisions.",
      avatar: "/football-coach-portrait.jpg",
    },
    {
      name: "Agent Sarah Williams",
      role: "Sports Agent",
      content:
        "I have discovered incredible talent through this platform. The professional presentation of player data and performance metrics makes my job so much easier.",
      avatar: "/professional-woman-portrait.png",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2
          className="text-4xl md:text-5xl font-black text-center mb-4 text-balance"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Success Stories
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
          Hear from players, coaches, and scouts who have benefited from our platform.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                <p className="text-muted-foreground mb-6 text-pretty">{testimonial.content}</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-bold" style={{ fontFamily: "var(--font-montserrat)" }}>
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
