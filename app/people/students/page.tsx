import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, GraduationCap } from "lucide-react"
import Link from "next/link"

export default function StudentsPage() {
  const studentsByProgram = [
    {
      program: "Graphic Design",
      count: "~24 students",
      description: "First and second year MFA students working in visual communication and design",
    },
    {
      program: "Painting/Printmaking",
      count: "~24 students",
      description: "Graduate students exploring mark-making, color, and pictorial space",
    },
    {
      program: "Photography",
      count: "~20 students",
      description: "MFA candidates working with lens-based and photographic media",
    },
    {
      program: "Sculpture",
      count: "~22 students",
      description: "Students investigating three-dimensional form and spatial concepts",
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
              <GraduationCap className="h-8 w-8 text-primary" />
              <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">
                Current Students
              </h1>
            </div>
            <p className="text-xl leading-relaxed text-muted-foreground max-w-3xl">
              Talented MFA students from around the world comprise our vibrant community across four program areas.
            </p>
          </div>
        </section>

        {/* Students by Program */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">Students by Program</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {studentsByProgram.map((program) => (
                <Card key={program.program} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{program.program}</h3>
                    <div className="text-primary font-semibold mb-4">{program.count}</div>
                    <p className="text-muted-foreground leading-relaxed">{program.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Community Info */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-8 text-center">Student Community</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                Yale School of Art students come from diverse backgrounds and locations around the world. The intimate
                cohort size in each program fosters close relationships and intensive dialogue.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Students have access to individual studio spaces, extensive facilities, and comprehensive technical
                support. Regular critiques with faculty and visiting artists provide ongoing feedback and engagement
                with contemporary practice.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The two-year MFA program culminates in a thesis exhibition and written thesis, representing the
                synthesis of each student's artistic development and research.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-4 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">~90</div>
                <div className="text-sm text-muted-foreground">Total Students</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">4</div>
                <div className="text-sm text-muted-foreground">Program Areas</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">2</div>
                <div className="text-sm text-muted-foreground">Year Program</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground">Financial Aid</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Join Our Community</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Learn more about applying to the Yale School of Art MFA programs
            </p>
            <Button asChild size="lg">
              <Link href="/apply">Application Information</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
