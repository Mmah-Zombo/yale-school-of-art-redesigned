import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, DollarSign, BookOpen, Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function ApplyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-background via-secondary/30 to-background py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl text-balance">
              Apply to the School
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
              Join a community of artists and designers at one of Yale's Graduate & Professional Schools
            </p>
          </div>
        </section>

        {/* Status Alert */}
        <section className="border-b border-border bg-accent py-8">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-lg font-medium text-accent-foreground">
              The application for Fall 2025 Admission to Yale's MFA program has closed for the year.
            </p>
            <p className="mt-2 text-accent-foreground/90">The application for Fall 2026 will open in October 2025.</p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <h2 className="font-serif text-3xl font-bold text-foreground">MFA Programs</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The Yale School of Art is a graduate school that confers Master of Fine Arts Degrees in Graphic Design,
                Painting/Printmaking, Photography, and Sculpture.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                For information on applications to the MFA program, please see the resources below. The undergraduate
                admissions process is handled entirely through Yale College. Please refer all undergraduate admissions
                questions to the Yale College Undergraduate Admissions Office.
              </p>
            </div>
          </div>
        </section>

        {/* Info Sessions */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                2026 Admission Virtual Information Sessions
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">Registration now open for Virtual Visit 1</p>
              <Button size="lg" className="mt-8">
                Register Now
              </Button>
            </div>

            {/* Video Placeholder */}
            <div className="mt-12 mx-auto max-w-4xl">
              <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                <img
                  src="/yale-school-of-art-campus.jpg"
                  alt="Virtual Information Session"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Resources Grid */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-center text-foreground sm:text-4xl mb-12">
              Application Resources
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: FileText,
                  title: "Graduate Admission",
                  description: "Complete information about the MFA application process",
                  href: "#",
                },
                {
                  icon: DollarSign,
                  title: "Tuition & Financial Aid",
                  description: "Learn about tuition, fees, and financing your education",
                  href: "#",
                },
                {
                  icon: BookOpen,
                  title: "Study Areas",
                  description: "Explore our four MFA programs in depth",
                  href: "/about",
                },
                {
                  icon: Calendar,
                  title: "Courses",
                  description: "Browse our course offerings and curriculum",
                  href: "#",
                },
                {
                  icon: FileText,
                  title: "Brochures",
                  description: "Download program brochures and documentation",
                  href: "#",
                },
                {
                  icon: Calendar,
                  title: "Visit Campus",
                  description: "Plan your visit to the School of Art",
                  href: "#",
                },
              ].map((resource) => (
                <Link key={resource.title} href={resource.href} className="group">
                  <Card className="h-full transition-all hover:shadow-lg">
                    <CardContent className="p-6">
                      <resource.icon className="h-10 w-10 text-primary" />
                      <h3 className="mt-4 font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {resource.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{resource.description}</p>
                      <div className="mt-4 flex items-center text-sm font-medium text-primary">
                        Learn more <ArrowRight className="ml-1 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
