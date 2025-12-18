import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar } from "lucide-react"
import Link from "next/link"

const newsItems = [
  {
    date: "March 31, 2025",
    title: "News from New Haven: March 2025",
    description:
      "Join us this weekend for Open Studios! Experience Part I and Part II of the 2025 Painting/Printmaking thesis show, Power Line. Announcing 63 Audubon, a collaborative community art space & more!",
  },
  {
    date: "February 28, 2025",
    title: "News from New Haven: February 2025",
    description:
      "Highlights from Art & Activism talk with Jane Schoenbrun. Congrats to faculty and alums on recent awards & grants! Thesis tours continue into their second year & more!",
  },
  {
    date: "January 29, 2025",
    title: "News from New Haven: January 2025",
    description:
      "Join us on Monday for Art & Activism with Jane Schoenbrun, Director of I Saw the TV Glow, & Gregory Crewdson. Spring 2025 curricular happenings & highlights & more.",
  },
  {
    date: "January 27, 2025",
    title: "Kite Appointed Spring 2025 Post-Colonial Critic",
    description:
      "The Yale School of Art is pleased to announce the appointment of Kite as the Spring 2025 Post-Colonial Critic.",
  },
  {
    date: "January 13, 2025",
    title: "Sarah Oppenheimer Appointed Professor in the Practice",
    description: "Sarah Oppenheimer has been appointed Professor in the Practice at the Yale School of Art.",
  },
  {
    date: "December 19, 2024",
    title: "News from New Haven: December 2024",
    description:
      "Interdepartmental & collaborative events this fall. Updates from Yale Alumni Association delegate. Experience the Fall Undergraduate Exhibition & more!",
  },
]

export default function NewsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-background via-secondary/30 to-background py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">News</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
              Stay updated on events, announcements, and happenings at the Yale School of Art
            </p>
          </div>
        </section>

        {/* News Grid */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              {newsItems.map((item, index) => (
                <Card key={index} className="group transition-all hover:shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <time>{item.date}</time>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Archives Section */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Archives & Resources</h2>

            <div className="mt-8 space-y-4">
              <Link
                href="#"
                className="block rounded-lg border border-border bg-background p-6 transition-all hover:border-primary hover:shadow-md"
              >
                <h3 className="font-semibold text-foreground">Events Archive</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  A continuously maintained archive initiated in the spring of 2021 of event series hosted by the Yale
                  School of Art
                </p>
              </Link>

              <Link
                href="#"
                className="block rounded-lg border border-border bg-background p-6 transition-all hover:border-primary hover:shadow-md"
              >
                <h3 className="font-semibold text-foreground">Newsletter Archive</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Mailchimp emails and announcements sent out by the Yale School of Art's Communications Office
                </p>
              </Link>

              <Link
                href="#"
                className="block rounded-lg border border-border bg-background p-6 transition-all hover:border-primary hover:shadow-md"
              >
                <h3 className="font-semibold text-foreground">Alumni News Submission</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Send alumni news to the School of Art as we re-envision "School of Art in the World"
                </p>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
