import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Mail, ArrowRight } from "lucide-react"
import Link from "next/link"

const mfaBooks = [
  {
    year: "2020",
    title: "Body of Work: Yale School of Art MFA 2020",
    pages: "304 pages",
    isbn: "978-1-948891-07-3",
    description:
      "Showcases the collected work of the graduating MFA class of 2020, featuring an afterword by Dean Marta Kuzma",
    cover: "/book-cover-2020.jpg",
  },
  {
    year: "2019",
    title: "Body of Work: Yale School of Art MFA 2019",
    pages: "256 pages",
    isbn: "978-1-948891-02-8",
    description: "Featuring the work of the 2019 MFA graduates with contributions from students across all departments",
    cover: "/book-cover-2019.jpg",
  },
  {
    year: "2018",
    title: "Yale School of Art MFA 2018",
    pages: "256 pages",
    isbn: "978-1-948891-00-4",
    description: "The second installment of Yale School of Art's all-school MFA book series",
    cover: "/book-cover-2018.jpg",
  },
  {
    year: "2017",
    title: "Yale School of Art MFA 2017",
    pages: "248 pages",
    description: "Initiated the annual publishing program in the first year of Marta Kuzma's appointment as Dean",
    cover: "/book-cover-2017.jpg",
  },
]

const commencementBooks = [
  {
    year: "2021",
    title: "Now Dig This",
    author: "Greg Tate",
    pages: "74 pages",
    isbn: "978-1-948891-09-7",
  },
  {
    year: "2020",
    title: "Art Dwells in the Present",
    author: "Gregg Bordowitz",
    pages: "30 pages",
    isbn: "978-1-948891-06-6",
  },
  {
    year: "2018",
    title: "Sermon of the Nonresponse",
    author: "Fred Moten",
    pages: "30 pages",
    isbn: "978-1-948891-04-2",
  },
]

export default function PublicationsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-background via-secondary/30 to-background py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">Publications</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
              Documenting the work and voices of the Yale School of Art community
            </p>
          </div>
        </section>

        {/* MFA Book Series */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">All-School MFA Book Series</h2>
              <p className="mt-4 text-lg text-muted-foreground">2017–Present</p>
              <p className="mt-4 text-muted-foreground leading-relaxed max-w-3xl">
                This series of printed publications was initiated in 2017 and features the work of each recently
                graduated MFA class. Often distributed for free at public School of Art events, these publications are
                also made available through the Yale University Library System.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {mfaBooks.map((book) => (
                <Card key={book.year} className="overflow-hidden transition-all hover:shadow-lg">
                  <div className="aspect-[3/4] bg-muted relative overflow-hidden">
                    <img
                      src={book.cover || "/placeholder.svg"}
                      alt={book.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="text-sm font-medium text-primary mb-2">Published {book.year}</div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">{book.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{book.pages}</p>
                    {book.isbn && <p className="mt-1 text-xs text-muted-foreground">ISBN: {book.isbn}</p>}
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{book.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Commencement Series */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Yale School of Art Commencement
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed max-w-3xl">
                This booklet series publishes the speeches by speakers invited by the Dean on the occasion of the
                commencement of students receiving their MFA degrees. Published bi-annually and launched with Fred
                Moten's 2018 commencement address, the series is intended to provide a reflection on the two years that
                defined the recently graduated class.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {commencementBooks.map((book) => (
                <Card key={book.year} className="transition-all hover:shadow-lg">
                  <CardContent className="p-6">
                    <BookOpen className="h-10 w-10 text-primary" />
                    <div className="mt-4">
                      <div className="text-sm font-medium text-primary mb-2">Published {book.year}</div>
                      <h3 className="font-serif text-xl font-semibold text-foreground">{book.title}</h3>
                      <p className="mt-2 text-muted-foreground">by {book.author}</p>
                      <div className="mt-4 space-y-1 text-sm text-muted-foreground">
                        <p>{book.pages}</p>
                        {book.isbn && <p>ISBN: {book.isbn}</p>}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <Mail className="mx-auto h-12 w-12 text-primary" />
            <h2 className="mt-6 font-serif text-3xl font-bold text-foreground sm:text-4xl">News from New Haven</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A monthly public newsletter about news and events happening at the Yale School of Art
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="#">
                Subscribe to Newsletter <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <div className="mt-12">
              <Link href="#" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
                View Newsletter Archive <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
