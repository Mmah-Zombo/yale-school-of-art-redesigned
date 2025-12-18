import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Calendar, Users, BookOpen, Award } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-background">
          <div className="absolute inset-0 bg-[url('/abstract-art-brushstrokes.jpg')] opacity-5 bg-cover bg-center" />
          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
            <div className="max-w-3xl">
              <h1 className="font-serif text-5xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl lg:text-7xl text-pretty">
                Yale School of Art
              </h1>
              <p className="mt-6 text-xl leading-relaxed text-muted-foreground text-pretty">
                A graduate school conferring Master of Fine Arts degrees in Graphic Design, Painting/Printmaking,
                Photography, and Sculpture
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button asChild size="lg" className="text-base">
                  <Link href="/apply">
                    Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-base bg-transparent">
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl text-balance">
                  An ongoing collaborative experiment
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  The School of Art is one of Yale's Graduate & Professional Schools. Our website exists as an ongoing
                  collaborative experiment in digital publishing and information sharing. It functions as a wiki—all
                  members of the School of Art community have the ability to add new, and edit most existing content.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  Artists and designers of unusual promise and strong motivation are provided an educational context in
                  which they can explore the potential of their own talents in the midst of an intense critical
                  dialogue.
                </p>
                <Button asChild className="mt-8">
                  <Link href="/about">
                    Explore Our Programs <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="relative h-[400px] overflow-hidden rounded-lg bg-muted">
                <img
                  src="/art-school-studio.jpg"
                  alt="Yale School of Art Studio"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Study Areas</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Four distinct MFA programs united by artistic excellence
              </p>
            </div>

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Graphic Design",
                  description: "Visual communication, typography, and design thinking",
                  slug: "graphic-design",
                },
                {
                  title: "Painting/Printmaking",
                  description: "Traditional and contemporary approaches to mark-making",
                  slug: "painting-printmaking",
                },
                {
                  title: "Photography",
                  description: "Lens-based media and photographic practices",
                  slug: "photography",
                },
                {
                  title: "Sculpture",
                  description: "Three-dimensional form, installation, and spatial concepts",
                  slug: "sculpture",
                },
              ].map((program) => (
                <Card key={program.title} className="group transition-all hover:shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {program.title}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{program.description}</p>
                    <Button asChild variant="ghost" size="sm" className="mt-4 px-0">
                      <Link href={`/programs/${program.slug}`}>
                        Learn more <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Links Section */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-center text-foreground sm:text-4xl mb-12">
              Quick Access
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Users, title: "People", href: "/people" },
                { icon: Calendar, title: "Public Events", href: "/public-events" },
                { icon: BookOpen, title: "Courses", href: "/courses" },
                { icon: Award, title: "Facilities", href: "/facilities" },
              ].map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-center gap-4 rounded-lg border border-border bg-background p-6 transition-all hover:border-primary hover:shadow-md"
                >
                  <item.icon className="h-8 w-8 text-primary" />
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-border bg-gradient-to-br from-accent to-primary py-16 sm:py-24 text-center">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-accent-foreground sm:text-4xl text-balance">
              2026 Admission Virtual Information Sessions
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-accent-foreground/90">
              Registration now open for Virtual Visit. Learn more about our MFA programs and connect with faculty and
              current students.
            </p>
            <Button asChild size="lg" variant="secondary" className="mt-8">
              <Link href="/apply">Register Now</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
