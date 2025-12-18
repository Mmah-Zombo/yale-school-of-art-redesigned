import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Globe, Calendar, Award, BookOpen } from "lucide-react"

export default function SoAInTheWorldPage() {
  const categories = [
    {
      icon: Calendar,
      title: "Events & Exhibitions",
      description: "Lectures, openings, and presentations by School of Art community members worldwide",
      count: "200+ annually",
    },
    {
      icon: BookOpen,
      title: "Publications",
      description: "Books, articles, and catalogues authored or designed by faculty, students, and alumni",
      count: "50+ per year",
    },
    {
      icon: Award,
      title: "Awards & Recognition",
      description: "Honors, grants, and fellowships received by community members",
      count: "100+ awards",
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "International exhibitions, residencies, and collaborations",
      count: "40+ countries",
    },
  ]

  const recentActivity = [
    {
      date: "March 2025",
      type: "Exhibition",
      title: "Alumni Group Show at MoMA PS1",
      description: "Five Yale School of Art alumni featured in major New York exhibition",
    },
    {
      date: "February 2025",
      type: "Publication",
      title: "Faculty Monograph Published",
      description: "Comprehensive survey of painting faculty member's work released by major publisher",
    },
    {
      date: "January 2025",
      type: "Award",
      title: "Guggenheim Fellowship Awarded",
      description: "Recent alumna receives prestigious fellowship for photography project",
    },
    {
      date: "December 2024",
      type: "Lecture",
      title: "International Symposium Keynote",
      description: "Graphic Design faculty delivers keynote at Berlin design conference",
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
              <Globe className="h-8 w-8 text-primary" />
              <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">
                Yale School of Art in the World
              </h1>
            </div>
            <p className="text-xl leading-relaxed text-muted-foreground max-w-3xl">
              A calendar and archive of events, exhibitions, publications, and initiatives hosted by, led by, or
              featuring members of the School of Art community around the globe.
            </p>
          </div>
        </section>

        {/* Stats Overview */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <Card key={category.title} className="text-center">
                  <CardContent className="p-8">
                    <category.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <div className="text-3xl font-bold text-foreground mb-2">{category.count}</div>
                    <h3 className="font-semibold text-foreground mb-2">{category.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{category.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">Recent Activity</h2>
            <div className="space-y-6">
              {recentActivity.map((item, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="shrink-0">
                        <div className="text-sm font-semibold text-primary">{item.date}</div>
                        <div className="text-xs text-muted-foreground mt-1">{item.type}</div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Community Impact */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-8 text-center">Global Reach</h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-center mb-12 max-w-2xl mx-auto">
              Yale School of Art community members are active across the globe, contributing to contemporary art and
              design through exhibitions, publications, teaching, and cultural leadership.
            </p>
            <div className="grid gap-8 md:grid-cols-3 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Annual Events</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">1,000+</div>
                <div className="text-sm text-muted-foreground">Active Alumni</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Countries</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Stay Updated</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Follow our news and events to stay connected with the Yale School of Art community
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg">
                <a href="/news">View News</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="/public-events">See Events</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
