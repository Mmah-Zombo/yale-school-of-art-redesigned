import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Mail } from "lucide-react"
import Link from "next/link"

export default function FacultyStaffPage() {
  const facultyByArea = [
    {
      area: "Graphic Design",
      members: [
        { name: "Sheila Levrant de Bretteville", title: "Professor Emerita" },
        { name: "Michael Rock", title: "Senior Critic & Director" },
        { name: "Natasha Jen", title: "Critic" },
      ],
    },
    {
      area: "Painting/Printmaking",
      members: [
        { name: "John Currin", title: "Lecturer" },
        { name: "Sharon Horvath", title: "Senior Critic" },
        { name: "Mary Reid Kelley", title: "Critic" },
      ],
    },
    {
      area: "Photography",
      members: [
        { name: "Gregory Crewdson", title: "Director of Graduate Studies" },
        { name: "Lisa Kereszi", title: "Associate Director of Graduate Studies" },
        { name: "Shane Lavalette", title: "Critic" },
      ],
    },
    {
      area: "Sculpture",
      members: [
        { name: "Jessica Stockholder", title: "Chair & Professor" },
        { name: "Pia Fries", title: "Critic" },
        { name: "Justin Peck", title: "Critic" },
      ],
    },
  ]

  const staff = [
    { name: "Marta Kuzma", title: "Dean" },
    { name: "Emily Cappa", title: "Assistant Dean" },
    { name: "Pamela Franks", title: "Registrar" },
    { name: "Christina Molina", title: "Financial Administrator" },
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

            <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">Faculty & Staff</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground max-w-3xl">
              Our distinguished faculty includes practicing artists, designers, and scholars who are leaders in their
              fields. Staff members provide essential support for academic programs and facilities.
            </p>
          </div>
        </section>

        {/* Faculty by Program */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">Faculty by Program</h2>
            <div className="space-y-12">
              {facultyByArea.map((program) => (
                <div key={program.area}>
                  <h3 className="font-serif text-2xl font-bold text-primary mb-6">{program.area}</h3>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {program.members.map((member) => (
                      <Card key={member.name} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 mb-4" />
                          <h4 className="font-semibold text-foreground mb-1">{member.name}</h4>
                          <p className="text-sm text-muted-foreground mb-3">{member.title}</p>
                          <Button variant="ghost" size="sm" className="px-0">
                            <Mail className="h-4 w-4 mr-2" />
                            Contact
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Administrative Staff */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">Administrative Staff</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {staff.map((member) => (
                <Card key={member.name} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-secondary/40 to-primary/20 mb-4 mx-auto" />
                    <h4 className="font-semibold text-foreground mb-1">{member.name}</h4>
                    <p className="text-sm text-muted-foreground">{member.title}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Note */}
        <section className="border-t border-border py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-muted-foreground">
              This is a representative sample. For a complete faculty and staff directory, please visit the official
              Yale School of Art website.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
