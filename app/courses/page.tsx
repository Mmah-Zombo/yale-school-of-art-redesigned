import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Download, ExternalLink } from "lucide-react"

export default function CoursesPage() {
  const courseCategories = [
    {
      number: "110-499",
      title: "Studio Electives",
      description:
        "Studio electives offered to students from Yale College and the graduate and professional schools. Permission of the instructor is required for enrollment in all courses.",
    },
    {
      number: "500+",
      title: "Graduate Courses",
      description:
        "Offered only to graduate students of the School of Art. In exceptional cases qualified Yale College students may enroll with permission of both instructor and director of undergraduate studies.",
    },
  ]

  const sampleCourses = [
    {
      code: "ART 132",
      title: "Introduction to Graphic Design",
      description: "Fundamental principles of visual communication, typography, and design systems.",
      level: "Undergraduate",
    },
    {
      code: "ART 262",
      title: "Advanced Painting",
      description: "Studio course exploring contemporary approaches to painting and pictorial space.",
      level: "Undergraduate",
    },
    {
      code: "ART 321",
      title: "Photography: Contemporary Practices",
      description: "Examination of photography's evolving role in contemporary art and culture.",
      level: "Undergraduate",
    },
    {
      code: "ART 387",
      title: "Sculpture: Materials and Methods",
      description: "Hands-on exploration of traditional and contemporary sculptural materials and techniques.",
      level: "Undergraduate",
    },
    {
      code: "ART 510",
      title: "Graduate Graphic Design Studio",
      description: "Intensive studio course for MFA students focusing on advanced design research and practice.",
      level: "Graduate",
    },
    {
      code: "ART 622",
      title: "Graduate Painting Critique",
      description: "Group critiques and individual consultations with faculty and visiting artists.",
      level: "Graduate",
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
              <BookOpen className="h-8 w-8 text-primary" />
              <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">Courses</h1>
            </div>
            <p className="text-xl leading-relaxed text-muted-foreground max-w-3xl">
              The School of Art offers a comprehensive range of studio courses for both undergraduate and graduate
              students, emphasizing hands-on practice and critical engagement with contemporary art.
            </p>
          </div>
        </section>

        {/* Course Description Overview */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Course Descriptions</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                In the following listings, courses numbered 110 through 499 are studio electives offered to students
                from Yale College and the graduate and professional schools. Permission of the instructor is required
                for enrollment in all courses. Graduate students of the School of Art who wish to broaden their
                experience outside their area of concentration have priority in enrollment.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Courses numbered 500 and above are offered only to graduate students of the School of Art. In
                exceptional cases qualified Yale College students may enroll in a graduate course, with the permission
                of both the instructor and the director of undergraduate studies. Please refer to the section on
                Academic Regulations for further pertinent details.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                It should be noted that, as a matter of policy, all faculty members teach on both the graduate and
                undergraduate levels, although the degree and the nature of contact may vary.
              </p>
            </div>
          </div>
        </section>

        {/* Course Categories */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">Course Categories</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {courseCategories.map((category) => (
                <Card key={category.number}>
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl">
                      <span className="text-primary">{category.number}</span> - {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{category.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Sample Courses */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">Sample Course Offerings</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {sampleCourses.map((course) => (
                <Card key={course.code} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="font-semibold text-primary">{course.code}</div>
                      <span className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                        {course.level}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{course.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{course.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Tutorials Section */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Tutorials</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Tutorials are special courses that cannot be obtained through regular class content. They require a
              proposal written by the student and the faculty member concerned, defining both content and requirements.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Proposals must be presented to the Academic Subcommittee for approval.
            </p>
          </div>
        </section>

        {/* Resources Section */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">Course Resources</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Download className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-semibold text-lg text-foreground mb-2">Program Requirements</h3>
                  <p className="text-sm text-muted-foreground mb-4">2025-2026 meeting times and program requirements</p>
                  <Button variant="outline" size="sm" asChild>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      Download PDF
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Download className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-semibold text-lg text-foreground mb-2">Course Schedule</h3>
                  <p className="text-sm text-muted-foreground mb-4">School of Art 2025-2026 course schedule</p>
                  <Button variant="outline" size="sm" asChild>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      Download PDF
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 text-center">
              <h3 className="font-semibold text-lg text-foreground mb-4">Current Course Offerings & Preregistration</h3>
              <Button asChild size="lg">
                <a href="https://courses.yale.edu/" target="_blank" rel="noopener noreferrer">
                  Yale Course Search <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
