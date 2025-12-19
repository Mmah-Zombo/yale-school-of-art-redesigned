import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

const programsData = {
  "graphic-design": {
    title: "Graphic Design",
    tagline: "Visual Communication & Design Thinking",
    description:
      "The two-year Graphic Design program at Yale School of Art is one of the oldest in the nation. It offers students the opportunity to study design as a discipline with historical roots as well as contemporary relevance.",
    curriculum: [
      "Core Design Studios - Intensive project-based courses exploring typography, systems, and visual language",
      "Design Criticism - Reading and writing about design in its cultural context",
      "Typography - Historical and contemporary approaches to letterforms and text",
      "Design Systems - Creating cohesive visual identities and modular frameworks",
      "Interactive Design - Screen-based and time-based media",
      "Thesis Project - Independent research and design project culminating in exhibition",
    ],
    facilities:
      "Students have access to dedicated design studios, state-of-the-art computer labs with professional software, letterpress facilities, risograph printing, digital fabrication including laser cutters and 3D printers, and the school's extensive design library.",
    culture:
      "The program emphasizes critical dialogue and experimental approaches to design. Students engage with visiting designers, participate in the annual Public Program lecture series, and collaborate across disciplines with students from other programs.",
  },
  "painting-printmaking": {
    title: "Painting/Printmaking",
    tagline: "Mark-Making & Pictorial Thinking",
    description:
      "The Painting/Printmaking program provides students with an environment that encourages both individual artistic growth and community dialogue. Students explore traditional and contemporary approaches to mark-making across a range of media.",
    curriculum: [
      "Studio Practice - Individual studio work with regular critiques",
      "Drawing - Foundational and experimental drawing practices",
      "Color Theory - Advanced study of color relationships and application",
      "Printmaking Techniques - Lithography, etching, screenprinting, monotype, and relief",
      "Contemporary Art Seminars - Critical engagement with current discourse",
      "Thesis Exhibition - Culminating solo exhibition and written thesis",
    ],
    facilities:
      "Students receive individual studio spaces and have access to extensive printmaking facilities including lithography, etching, screenprinting, and relief printing equipment. The Ralph Mayer Learning Center provides resources on materials and techniques.",
    culture:
      "The program fosters a community of diverse approaches to painting and printmaking. Regular critiques with faculty, visiting artists, and peers create a rich dialogue. Students participate in exhibitions both on campus and in New Haven galleries.",
  },
  photography: {
    title: "Photography",
    tagline: "Lens-Based Media & Contemporary Practice",
    description:
      "The Photography program at Yale engages with the evolving nature of photography in contemporary art. Students develop their vision while exploring the technical, conceptual, and critical dimensions of the medium.",
    curriculum: [
      "Advanced Photography - Developing personal vision and technical mastery",
      "Alternative Processes - Historical and experimental photographic techniques",
      "Digital Imaging - Contemporary digital photography and post-production",
      "Photography Theory - Critical analysis of photographic images and practices",
      "Documentary & Conceptual Approaches - Various modes of photographic practice",
      "Thesis Project - Independent photographic project and exhibition",
    ],
    facilities:
      "Students have access to individual studios, fully-equipped darkrooms for black-and-white and color processing, digital labs with professional editing software, alternative process facilities, studio lighting equipment, and a comprehensive equipment loan office.",
    culture:
      "The program brings together students working across analog and digital media, from documentary to conceptual approaches. Regular critiques, visiting artist lectures, and exhibitions provide exposure to diverse photographic practices.",
  },
  sculpture: {
    title: "Sculpture",
    tagline: "Three-Dimensional Form & Spatial Concepts",
    description:
      "The Sculpture program provides students with the physical space, technical resources, and critical framework to develop ambitious three-dimensional work across traditional and new media.",
    curriculum: [
      "Studio Practice - Individual sculpture work with regular critiques",
      "Material Studies - Exploration of traditional and contemporary materials",
      "Fabrication Techniques - Metal, wood, ceramics, plastics, and digital fabrication",
      "Installation Art - Site-specific and spatial practices",
      "New Media - Video, sound, and digital technologies in sculpture",
      "Thesis Exhibition - Culminating exhibition and written thesis",
    ],
    facilities:
      "Students receive generous individual studio spaces and have access to a fully-equipped metal shop, wood shop, ceramics studio, digital fabrication lab with 3D printers and laser cutters, video production studio, and spray booths for finishing work.",
    culture:
      "The program supports diverse approaches to sculpture from traditional object-making to installation, performance, and new media. The collaborative culture encourages experimentation and risk-taking while maintaining rigorous critical dialogue.",
  },
}

export async function generateStaticParams() {
  return Object.keys(programsData).map((slug) => ({
    slug,
  }));
}

export default async function ProgramDetailPage({params,}: {params: Promise<{ slug: string }>}) {
  const { slug } = await params;  // ← Important: await here
  const program = programsData[slug as keyof typeof programsData];

  if (!program) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-background via-secondary/30 to-background py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Button asChild variant="ghost" size="sm" className="mb-8 -ml-4">
              <Link href="/programs">
                <ArrowLeft className="mr-2 h-4 w-4" />
                All Programs
              </Link>
            </Button>

            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 mb-6">
              <span className="text-sm font-medium text-primary">MFA Program</span>
            </div>

            <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl text-balance">
              {program.title}
            </h1>
            <p className="mt-4 text-xl text-primary font-medium">{program.tagline}</p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{program.description}</p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {/* Curriculum */}
            <div className="mb-16">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Curriculum</h2>
              <div className="space-y-6">
                {program.curriculum.map((item, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <p className="text-muted-foreground leading-relaxed">{item}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Facilities */}
            <div className="mb-16">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Facilities & Resources</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">{program.facilities}</p>
            </div>

            {/* Culture */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Program Culture</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">{program.culture}</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Ready to Apply?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Learn more about the application process, requirements, and deadlines for the {program.title} program.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/apply">
                  Application Information <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/programs">View All Programs</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
