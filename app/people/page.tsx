import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, GraduationCap, Briefcase, Heart, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function PeoplePage() {
  const peopleCategories = [
    {
      title: "Faculty & Staff",
      icon: Briefcase,
      description:
        "Our distinguished faculty includes practicing artists, designers, and scholars who are leaders in their fields. Staff members provide essential support for academic programs and facilities.",
      link: "/people/faculty-staff",
    },
    {
      title: "Current Students",
      icon: GraduationCap,
      description:
        "Talented MFA students from around the world comprise our vibrant community across Graphic Design, Painting/Printmaking, Photography, and Sculpture programs.",
      link: "/people/students",
    },
    {
      title: "Alumni",
      icon: Users,
      description:
        "Our alumni community includes celebrated artists, designers, educators, and cultural leaders working across the globe. Yale School of Art graduates have shaped contemporary visual culture for generations.",
      link: "/people/alumni",
    },
    {
      title: "Friends of the School",
      icon: Heart,
      description:
        "The Friends of the School of Art support our mission through advocacy, mentorship, and resources that enhance the educational experience for students.",
      link: "/people/friends",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-background via-secondary/30 to-background py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-6">
              <Users className="h-8 w-8 text-primary" />
              <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">People</h1>
            </div>
            <p className="text-xl leading-relaxed text-muted-foreground max-w-3xl">
              The Yale School of Art community brings together artists, designers, scholars, and supporters dedicated to
              advancing contemporary visual culture through education, practice, and dialogue.
            </p>
          </div>
        </section>

        {/* Community Note */}
        <section className="py-12 border-b border-border bg-card">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <p className="text-muted-foreground leading-relaxed">
              For a calendar and archive of events, exhibitions, publications, and initiatives hosted by, led by, or
              featuring members of the School of Art community, visit{" "}
              <Link href="/soa-in-the-world" className="text-primary hover:underline font-medium">
                Yale School of Art in the World
              </Link>
            </p>
          </div>
        </section>

        {/* People Categories */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2">
              {peopleCategories.map((category) => (
                <Card key={category.title} className="group hover:shadow-xl transition-all">
                  <CardContent className="p-8">
                    <category.icon className="h-12 w-12 text-primary mb-6" />
                    <h2 className="font-serif text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                      {category.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">{category.description}</p>
                    <Button asChild variant="ghost" className="px-0">
                      <Link href={category.link}>
                        Learn more <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Community Highlights */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">Community Engagement</h2>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">~200</div>
                <div className="text-sm text-muted-foreground">Students & Faculty</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">60+</div>
                <div className="text-sm text-muted-foreground">Countries Represented</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">1000s</div>
                <div className="text-sm text-muted-foreground">Alumni Worldwide</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Join Our Community</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Become part of a vibrant community of artists, designers, and thinkers shaping the future of visual
              culture.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/apply">
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/public-events">Attend Events</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
