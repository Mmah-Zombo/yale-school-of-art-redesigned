import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, MapPin } from "lucide-react"

const exhibitions = [
  {
    title: "Tell It Slant",
    subtitle: "2025 Undergraduate Thesis Exhibition",
    dates: "April 29 – May 6, 2025",
    reception: "Friday, May 2nd from 6–8PM",
    location: "Green Hall Gallery",
  },
  {
    title: "Painting/Printmaking MFA Thesis Exhibition Group 1",
    dates: "January 20 – 29, 2025",
    reception: "Friday, January 24th from 6–8PM",
    location: "Green Hall Gallery",
  },
  {
    title: "Painting/Printmaking MFA Thesis Exhibition Group 2",
    dates: "February 8 – 17, 2025",
    reception: "Friday, February 14th from 6–8PM",
    location: "Green Hall Gallery",
  },
  {
    title: "Sculpture MFA Thesis Exhibition Group 1",
    dates: "March 1 – 9, 2025",
    reception: "Friday, March 7th from 6–8PM",
    location: "Green Hall Gallery",
  },
  {
    title: "Sculpture MFA Thesis Exhibition Group 2",
    dates: "March 25 – April 2, 2025",
    reception: "Friday, March 28th from 6–8PM",
    location: "Green Hall Gallery",
  },
  {
    title: "Photography MFA Thesis Exhibition",
    dates: "April 12 – 19, 2025",
    reception: "Friday, April 18th from 6–8PM",
    location: "Green Hall Gallery",
  },
  {
    title: "Graphic Design MFA Thesis Exhibition",
    dates: "May 15 – 20, 2025",
    reception: "Friday, May 16th from 6–8PM",
    location: "Green Hall Gallery",
  },
]

export default function ExhibitionsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-background via-secondary/30 to-background py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">Exhibitions</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
              The School of Art galleries in Green Hall provide a year-round forum for the exhibition of work by
              students, faculty, and special guests
            </p>
          </div>
        </section>

        {/* Current Exhibition Highlight */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="relative h-[400px] overflow-hidden rounded-lg bg-muted">
                <img src="/art-exhibition-gallery.png" alt="Current Exhibition" className="h-full w-full object-cover" />
              </div>
              <div>
                <div className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary mb-4">
                  Current Exhibition
                </div>
                <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Tell It Slant</h2>
                <p className="mt-2 text-lg text-muted-foreground">2025 Undergraduate Thesis Exhibition</p>
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>April 29 – May 6, 2025</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Green Hall Gallery</span>
                  </div>
                </div>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Public reception on Friday, May 2nd from 6–8PM
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Exhibition Schedule */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl mb-12">
              Spring 2025 Exhibition Schedule
            </h2>

            <div className="grid gap-6 lg:grid-cols-2">
              {exhibitions.map((exhibition, index) => (
                <Card key={index} className="transition-all hover:shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-foreground">{exhibition.title}</h3>
                    {exhibition.subtitle && <p className="mt-1 text-sm text-muted-foreground">{exhibition.subtitle}</p>}
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{exhibition.dates}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{exhibition.location}</span>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-primary font-medium">{exhibition.reception}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Visiting Info */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Visiting Information</h2>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                Yale School of Art's Spring 2025 receptions are open to the public. During all other gallery hours,
                exhibitions are only open to the Yale Community (current ID holders) and their invited accompanied
                guests.
              </p>
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold text-foreground text-xl">Spring 2025 Gallery Hours</h3>
                <p className="mt-3 text-muted-foreground">
                  Monday–Friday: 11AM–6PM
                  <br />
                  Saturday & Sunday: 12–4PM
                </p>
              </div>
              <p>
                The School of Art's galleries in Green Hall provide a year-round forum for the exhibition of work by
                students, faculty, and special guests in the four graduate departments of the School and the
                undergraduate program.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
