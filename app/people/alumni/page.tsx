import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Award } from "lucide-react"
import Link from "next/link"

export default function AlumniPage() {
  const notableAlumni = [
    {
      name: "Eva Hesse",
      year: "MFA 1959",
      area: "Sculpture",
      achievement: "Pioneering sculptor known for innovative use of materials",
    },
    {
      name: "Richard Serra",
      year: "MFA 1964",
      area: "Sculpture",
      achievement: "World-renowned sculptor of monumental steel works",
    },
    {
      name: "Chuck Close",
      year: "MFA 1964",
      area: "Painting",
      achievement: "Iconic photorealist painter and printmaker",
    },
    {
      name: "Martin Venezky",
      year: "MFA 1993",
      area: "Graphic Design",
      achievement: "Influential graphic designer and educator",
    },
    {
      name: "Matthew Barney",
      year: "MFA 1989",
      area: "Sculpture",
      achievement: "Contemporary artist known for Cremaster Cycle",
    },
    {
      name: "Lisa Yuskavage",
      year: "MFA 1986",
      area: "Painting",
      achievement: "Celebrated painter exploring figuration and color",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-background via-secondary/30 to-background py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Button asChild variant="ghost" size="sm" className="mb-8 -ml-4">
              <Link href="/people">
                <ArrowLeft className="mr-2 h-4 w-4" />
                All People
              </Link>
            </Button>

            <div className="flex items-center gap-3 mb-6">
              <Award className="h-8 w-8 text-primary" />
              <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">Alumni</h1>
            </div>
            <p className="text-xl leading-relaxed text-muted-foreground max-w-3xl">
              Our alumni community includes celebrated artists, designers, educators, and cultural leaders working
              across the globe. Yale School of Art graduates have shaped contemporary visual culture for generations.
            </p>
          </div>
        </section>

        {/* Notable Alumni */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">Notable Alumni</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {notableAlumni.map((alumnus) => (
                <Card key={alumnus.name} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 mb-4" />
                    <h3 className="font-serif text-xl font-bold text-foreground mb-1">{alumnus.name}</h3>
                    <div className="text-sm text-primary font-medium mb-1">
                      {alumnus.year} • {alumnus.area}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{alumnus.achievement}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Alumni Impact */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-8 text-center">Global Impact</h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-center mb-12 max-w-2xl mx-auto">
              Yale School of Art alumni are leaders in museums, galleries, design studios, and academic institutions
              worldwide. They continue to push boundaries and expand the possibilities of contemporary art and design.
            </p>
            <div className="grid gap-8 md:grid-cols-3 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">1,000+</div>
                <div className="text-sm text-muted-foreground">Living Alumni</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Countries</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">75+</div>
                <div className="text-sm text-muted-foreground">Years of Excellence</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Join This Legacy</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Become part of a distinguished community of artists and designers shaping contemporary visual culture
            </p>
            <Button asChild size="lg">
              <Link href="/apply">Learn About Applying</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
