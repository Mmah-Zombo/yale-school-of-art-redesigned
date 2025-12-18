import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Clock, ExternalLink } from "lucide-react"

const upcomingEvents = [
  {
    date: "May 2, 2025",
    time: "6:00 PM – 8:00 PM",
    title: "Tell It Slant Opening Reception",
    location: "Green Hall Gallery",
    description: "2025 Undergraduate Thesis Exhibition opening reception",
  },
  {
    date: "May 16, 2025",
    time: "6:00 PM – 8:00 PM",
    title: "Graphic Design MFA Thesis Exhibition Opening",
    location: "Green Hall Gallery",
    description: "Celebrating the work of our graduating Graphic Design MFA students",
  },
]

export default function PublicEventsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-background via-secondary/30 to-background py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">Public Events</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
              Join us for lectures, exhibitions, and community gatherings hosted by the Yale School of Art
            </p>
          </div>
        </section>

        {/* Welcome Message */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Welcome to the School of Art's public events calendar. To stay updated on new events as they're confirmed,
              all members of the public are invited to subscribe to this calendar using the button below. Public events
              hosted by the Yale School of Art are free and open to all.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg">
                <Calendar className="mr-2 h-4 w-4" />
                Subscribe to Calendar
              </Button>
              <Button variant="outline" size="lg">
                <ExternalLink className="mr-2 h-4 w-4" />
                View on Facebook
              </Button>
            </div>

            <div className="mt-8 p-6 rounded-lg border border-border bg-card">
              <h3 className="font-semibold text-foreground">Land Acknowledgement</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                The Yale School of Art acknowledges that indigenous peoples and nations, including Mohegan, Mashantucket
                Pequot, Eastern Pequot, Schaghticoke, Golden Hill Paugussett, Niantic, and the Quiripi and Mattabesic
                peoples, have stewarded through generations the lands and waterways of what is now the state of
                Connecticut.
              </p>
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl mb-12">Upcoming Events</h2>

            <div className="grid gap-8 lg:grid-cols-2">
              {upcomingEvents.map((event, index) => (
                <Card key={index} className="transition-all hover:shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-2 text-sm font-medium text-primary mb-4">
                      <Calendar className="h-4 w-4" />
                      <span>{event.date}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-foreground">{event.title}</h3>

                    <p className="mt-3 text-muted-foreground leading-relaxed">{event.description}</p>

                    <div className="mt-6 space-y-3">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>

                    <Button variant="outline" className="mt-6 bg-transparent">
                      Add to Calendar
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Event Types */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl mb-12 text-center">
              Types of Events
            </h2>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Visiting Artist Lectures",
                  description: "Distinguished artists and designers share their work and insights",
                },
                {
                  title: "Exhibition Openings",
                  description: "Celebrate new exhibitions featuring student and faculty work",
                },
                {
                  title: "All-School Lectures",
                  description: "Cross-disciplinary presentations exploring critical ideas",
                },
                {
                  title: "Public Critiques",
                  description: "Open dialogues and discussions about artistic practice",
                },
              ].map((eventType) => (
                <Card key={eventType.title}>
                  <CardContent className="p-6 text-center">
                    <h3 className="font-serif text-lg font-semibold text-foreground">{eventType.title}</h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{eventType.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Calendars */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl mb-8">Additional Calendars</h2>

            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-background p-6">
                <h3 className="font-semibold text-foreground">Yale School of Art in the World</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Exhibitions and events hosted by, led by, or featuring members of the School of Art community
                </p>
              </div>

              <div className="rounded-lg border border-border bg-background p-6">
                <h3 className="font-semibold text-foreground">Community Calendar</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Events open only to the School of Art community (requires Yale ID)
                </p>
              </div>
            </div>

            <p className="mt-8 text-sm text-muted-foreground">
              For questions, please email the School of Art Communications Office.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
