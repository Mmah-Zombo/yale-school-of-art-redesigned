import Link from "next/link"
import { Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground">Yale School of Art</h3>
            <address className="mt-4 not-italic text-sm text-muted-foreground leading-relaxed">
              1156 Chapel Street
              <br />
              POB 208339
              <br />
              New Haven, CT 06520-8339
            </address>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Programs</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/programs/graphic-design" className="hover:text-foreground transition-colors">
                  Graphic Design
                </Link>
              </li>
              <li>
                <Link href="/programs/painting-printmaking" className="hover:text-foreground transition-colors">
                  Painting/Printmaking
                </Link>
              </li>
              <li>
                <Link href="/programs/photography" className="hover:text-foreground transition-colors">
                  Photography
                </Link>
              </li>
              <li>
                <Link href="/programs/sculpture" className="hover:text-foreground transition-colors">
                  Sculpture
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Resources</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/apply" className="hover:text-foreground transition-colors">
                  Apply
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-foreground transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-foreground transition-colors">
                  Facilities
                </Link>
              </li>
              <li>
                <Link href="/people" className="hover:text-foreground transition-colors">
                  People
                </Link>
              </li>
              <li>
                <Link href="/exhibitions" className="hover:text-foreground transition-colors">
                  Exhibitions
                </Link>
              </li>
              <li>
                <Link href="/publications" className="hover:text-foreground transition-colors">
                  Publications
                </Link>
              </li>
              <li>
                <Link href="/public-events" className="hover:text-foreground transition-colors">
                  Public Events
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Connect</h3>
            <div className="mt-4 flex gap-4">
              <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Stay connected with Yale School of Art</p>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Yale School of Art. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
