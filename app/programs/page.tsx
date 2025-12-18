import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Palette, Camera, Box, Pen } from "lucide-react"
import Link from "next/link"

export default function ProgramsPage() {
  const programs = [
    {
      id: "graphic-design",
      title: "Graphic Design",
      icon: Pen,
      description:
        "The Graphic Design program offers a two-year course of study in which students explore the intersections of design, technology, and culture. The program emphasizes critical thinking about design and its cultural role.",
      features: [
        "Visual communication systems",
        "Typography and type design",
        "Interactive and motion design",
        "Publication and editorial design",
        "Design research and theory",
      ],
      image: "/graphic-design-studio.png",
    },
    {
      id: "painting-printmaking",
      title: "Painting/Printmaking",
      icon: Palette,
      description:
        "The Painting/Printmaking program provides students with a rich environment to explore traditional and contemporary approaches to mark-making, image creation, and pictorial thinking.",
      features: [
        "Painting techniques and materials",
        "Traditional and digital printmaking",
        "Color theory and composition",
        "Contemporary art discourse",
        "Individual studio practice",
      ],
      image: "/painting-studio-with-easels-and-artwork.jpg",
    },
    {
      id: "photography",
      title: "Photography",
      icon: Camera,
      description:
        "The Photography program encourages students to develop their vision and craft while engaging with the medium's evolving role in contemporary art and culture.",
      features: [
        "Analog and digital photography",
        "Contemporary photographic practices",
        "Alternative processes",
        "Critical theory and image analysis",
        "Documentary and conceptual approaches",
      ],
      image: "/photography-darkroom-and-studio.jpg",
    },
    {
      id: "sculpture",
      title: "Sculpture",
      icon: Box,
      description:
        "The Sculpture program provides students with the space, tools, and critical dialogue to develop their three-dimensional practice across a wide range of materials and conceptual frameworks.",
      features: [
        "Traditional and digital fabrication",
        "Installation and site-specific work",
        "Material exploration and processes",
        "Spatial concepts and theory",
        "New media and interdisciplinary approaches",
      ],
      image: "/sculpture-studio-with-metal-and-wood-tools.jpg",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-background via-secondary/30 to-background py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl text-balance">
                MFA Programs
              </h1>
              <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
                Yale School of Art offers Master of Fine Arts degrees in four distinct areas of concentration. Each
                program provides an intensive two-year course of study focused on developing individual artistic vision
                and professional practice.
              </p>
            </div>
          </div>
        </section>

        {/* Programs Grid */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-24">
              {programs.map((program, index) => (
                <div
                  key={program.id}
                  className={`grid gap-12 lg:grid-cols-2 lg:gap-16 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                >
                  <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5">
                      <program.icon className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium text-primary">MFA Program</span>
                    </div>
                    <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">{program.title}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{program.description}</p>

                    <div className="mt-8">
                      <h3 className="font-semibold text-foreground mb-4">Areas of Focus</h3>
                      <ul className="space-y-3">
                        {program.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button asChild className="mt-8">
                      <Link href={`/programs/${program.id}`}>
                        Explore {program.title} <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>

                  <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <Card className="overflow-hidden h-full">
                      <CardContent className="p-0">
                        <img
                          src={program.image || "/placeholder.svg"}
                          alt={`${program.title} studio`}
                          className="w-full h-full object-cover min-h-[400px]"
                        />
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* General Info Section */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Program Structure</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Each MFA program is a two-year, full-time course of study. Students work in individual studios and
                  participate in regular critiques with faculty and visiting artists. The curriculum emphasizes studio
                  practice while providing opportunities for engagement with critical theory and art history.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  All students complete 42 credit hours over four semesters, culminating in a thesis exhibition and
                  written thesis. The program fosters a collaborative environment where students from all four areas
                  interact through shared facilities, lectures, and exhibitions.
                </p>
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Community & Resources</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Students have access to state-of-the-art facilities including dedicated studios, fabrication shops,
                  printmaking facilities, digital labs, and darkrooms. The School provides extensive technical support
                  and equipment resources.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  The program benefits from its location within Yale University, offering access to the Yale University
                  Art Gallery, Yale Center for British Art, and other university resources.
                </p>
              </div>
            </div>

            <div className="mt-12 flex justify-center">
              <Button asChild size="lg">
                <Link href="/apply">
                  Application Information <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
