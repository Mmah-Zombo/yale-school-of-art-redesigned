import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Heart, Users, Briefcase, Lightbulb } from "lucide-react"
import Link from "next/link"

export default function FriendsPage() {
  const benefits = [
    {
      icon: Users,
      title: "Mentorship Opportunities",
      description: "Connect with students and provide guidance on artistic practice and professional development",
    },
    {
      icon: Briefcase,
      title: "Professional Networks",
      description: "Facilitate connections between students and the broader art and design community",
    },
    {
      icon: Lightbulb,
      title: "Creative Dialogue",
      description: "Participate in critiques, lectures, and studio visits to enrich student learning",
    },
    {
      icon: Heart,
      title: "Financial Support",
      description: "Contribute to scholarships, facilities, and programs that enhance the educational experience",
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
              <Heart className="h-8 w-8 text-primary" />
              <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">
                Friends of the School
              </h1>
            </div>
            <p className="text-xl leading-relaxed text-muted-foreground max-w-3xl">
              The Friends of the School of Art support our mission through advocacy, mentorship, and resources that
              enhance the educational experience for students.
            </p>
          </div>
        </section>

        {/* Ways to Support */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">Ways to Support</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {benefits.map((benefit) => (
                <Card key={benefit.title} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <benefit.icon className="h-12 w-12 text-primary mb-4" />
                    <h3 className="font-serif text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Impact */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-8 text-center">Your Impact</h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-center mb-12 max-w-2xl mx-auto">
              Friends of the School play a vital role in maintaining Yale School of Art's position as a leading
              institution for graduate art education. Your support helps provide:
            </p>
            <div className="grid gap-6 md:grid-cols-3 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground">Student Financial Aid</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">State-of-Art</div>
                <div className="text-sm text-muted-foreground">Facilities & Equipment</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">World-Class</div>
                <div className="text-sm text-muted-foreground">Visiting Artists</div>
              </div>
            </div>
          </div>
        </section>

        {/* Get Involved */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-8 text-center">
              Join Friends of the School
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-center mb-12 max-w-2xl mx-auto">
              Whether through mentorship, professional connections, or financial support, there are many ways to engage
              with and support the Yale School of Art community.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg">Contact Us</Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/about">Learn More About the School</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
