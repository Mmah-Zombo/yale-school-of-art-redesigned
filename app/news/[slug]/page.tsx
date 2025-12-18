import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, Tag } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

// Sample news data - in a real app this would come from a CMS or database
const newsArticles: Record<string, any> = {
  "2025-01-fall-symposium": {
    title: "2025 Fall Symposium: Contemporary Art & Technology",
    date: "January 15, 2025",
    category: "Events",
    image: "/contemporary-art-symposium-lecture-hall.jpg",
    content: `
      <p>The Yale School of Art is pleased to announce the 2025 Fall Symposium, exploring the intersection of contemporary art and emerging technologies. This two-day event will bring together leading artists, designers, and theorists to discuss how digital tools are reshaping artistic practice.</p>
      
      <h2>Featured Speakers</h2>
      <p>The symposium will feature keynote presentations from internationally recognized artists working at the forefront of digital media, AI-assisted creation, and virtual reality. Panel discussions will examine topics including the ethics of AI in art-making, the future of design education, and new models for artistic collaboration.</p>
      
      <h2>Schedule</h2>
      <p>Day one will focus on theoretical frameworks and historical context, with presentations exploring how technology has always shaped artistic movements. Day two will feature hands-on workshops and demonstrations of emerging tools and techniques.</p>
      
      <h2>Public Access</h2>
      <p>The symposium is free and open to the public, though registration is required. Yale students, faculty, and staff will have priority seating. A limited number of virtual attendance spots will also be available for those unable to attend in person.</p>
    `,
  },
  "2024-12-thesis-exhibitions": {
    title: "MFA Thesis Exhibitions Opening Spring 2025",
    date: "December 10, 2024",
    category: "Exhibitions",
    image: "/art-gallery-with-thesis-exhibition.jpg",
    content: `
      <p>The Yale School of Art will present thesis exhibitions by graduating MFA students from all four programs beginning in April 2025. These exhibitions represent the culmination of two years of intensive study and artistic development.</p>
      
      <h2>Exhibition Schedule</h2>
      <p>Graphic Design thesis work will be on view April 10-20 at 32 Edgewood Avenue and Green Hall Gallery. Painting/Printmaking exhibitions open April 24 and continue through May 4. Photography thesis shows run May 8-18, with Sculpture exhibitions closing out the season May 22-June 1.</p>
      
      <h2>Opening Receptions</h2>
      <p>Each program area will host opening receptions featuring the work of graduating students. These events provide an opportunity to meet the artists, view their thesis work, and celebrate their achievements. All receptions are free and open to the public.</p>
      
      <h2>Publications</h2>
      <p>In conjunction with the thesis exhibitions, the school will publish catalogues featuring the work of each graduating student. These publications will be available for purchase at the exhibitions and through the school's online bookstore.</p>
    `,
  },
  "2024-11-visiting-artist-series": {
    title: "Spring 2025 Visiting Artist Series Announced",
    date: "November 20, 2024",
    category: "Lectures",
    image: "/visiting-artist-giving-lecture.jpg",
    content: `
      <p>The School of Art is excited to announce the Spring 2025 Visiting Artist Series, featuring twelve distinguished artists, designers, and critics. The series provides students and the broader Yale community with exposure to diverse contemporary practices and critical perspectives.</p>
      
      <h2>This Season's Focus</h2>
      <p>This semester's programming emphasizes global perspectives on contemporary art-making, with visitors from Europe, Asia, Africa, and South America. Lectures will explore themes of cultural identity, environmental concerns, and the role of art in social change.</p>
      
      <h2>Format</h2>
      <p>Each visitor will present their work in a public lecture, followed by a Q&A session. Visiting artists also conduct studio visits with students, offering individual feedback and engaging in critical dialogue about work in progress.</p>
      
      <h2>Attendance</h2>
      <p>All lectures are free and open to the public. The lecture series has become a vital part of New Haven's cultural landscape, attracting audiences from across Connecticut and beyond.</p>
    `,
  },
}

export default function NewsDetailPage({ params }: { params: { slug: string } }) {
  const article = newsArticles[params.slug]

  if (!article) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-background via-secondary/30 to-background py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Button asChild variant="ghost" size="sm" className="mb-8 -ml-4">
              <Link href="/news">
                <ArrowLeft className="mr-2 h-4 w-4" />
                All News
              </Link>
            </Button>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5">
                <Tag className="h-3 w-3 text-primary" />
                <span className="text-sm font-medium text-primary">{article.category}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <time>{article.date}</time>
              </div>
            </div>

            <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl text-balance">{article.title}</h1>
          </div>
        </section>

        {/* Featured Image */}
        <section className="py-8 sm:py-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-lg">
              <img
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="pb-16 sm:pb-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: article.content }}
              style={{
                fontSize: "1.125rem",
                lineHeight: "1.75",
                color: "hsl(var(--muted-foreground))",
              }}
            />
          </div>
        </section>

        {/* Related News CTA */}
        <section className="border-t border-border bg-card py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">More from Yale School of Art</h2>
            <p className="text-muted-foreground mb-8">Stay updated with the latest news, events, and announcements</p>
            <Button asChild size="lg">
              <Link href="/news">View All News</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
