import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building, Wrench, Printer, Camera, Download } from "lucide-react"

export default function FacilitiesPage() {
  const locations = [
    {
      name: "1156 Chapel Street (Green Hall)",
      icon: Building,
      facilities: [
        { name: "Digital Technology Office", location: "2nd floor, Room 208" },
        { name: "Equipment Loan Office", location: "2nd floor, Room 215" },
        { name: "Photography Lab (G19) & Darkrooms (G11, G12)", location: "Ground floor" },
        { name: "Communications Office", location: "2nd floor, Room 208" },
        { name: "All-School Computer Lab", location: "" },
        { name: "Annex Computer Lab with 3D printers", location: "" },
      ],
    },
    {
      name: "353 Crown Street",
      icon: Printer,
      facilities: [
        { name: "Printshop", location: "Basement floor, Room C14" },
        { name: "Ralph Mayer Learning Center", location: "By appointment, contact kris.mandelbaum@yale.edu" },
        { name: "Finishing Shop", location: "Basement floor, Room C03" },
        { name: "Spray Booth", location: "2nd floor, Room C207" },
      ],
    },
    {
      name: "36 Edgewood Avenue",
      icon: Wrench,
      facilities: [
        { name: "Fabrication Shop", location: "1st floor, Room 110" },
        { name: "Laser Lab", location: "Basement floor, Room 20" },
        { name: "Production Studio", location: "Basement floor, Room 17" },
        { name: "Computer Lab with 3D printers", location: "Fourth floor" },
        { name: "Spray Booth", location: "1st floor, Room 110A" },
      ],
    },
    {
      name: "32 Edgewood Avenue",
      icon: Camera,
      facilities: [{ name: "Green Hall Gallery", location: "Exhibition space for student and faculty work" }],
    },
  ]

  const universityFacilities = [
    "Yale University Art Gallery, 1111 Chapel Street",
    "Yale Center for British Art, 1080 Chapel Street",
    "Center for Collaborative Arts and Media, 149 York Street",
    "Yale Center for Engineering Innovation and Design, 15 Prospect Street",
    "Yale Arts Library, 180 York Street",
    "Beinecke Rare Book & Manuscript Library, 121 Wall Street",
    "Yale University Libraries",
    "Yale Environmental Health & Safety",
  ]

  const policies = [
    { name: "Appropriate Use Policy", icon: Download },
    { name: "Gallery Rules", icon: Download },
    { name: "Safety Guidelines for Painting Studios at 353 Crown", icon: Download },
    { name: "Safety Guidelines for Sculpture & Photography Studios at 36 Edgewood", icon: Download },
    { name: "Painting & Sculpture Chemical Waste Q & A", icon: Download },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-background via-secondary/30 to-background py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-6">
              <Building className="h-8 w-8 text-primary" />
              <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">Facilities</h1>
            </div>
            <p className="text-xl leading-relaxed text-muted-foreground max-w-3xl">
              The Yale School of Art maintains state-of-the-art facilities across multiple buildings in New Haven,
              providing students with comprehensive resources for their artistic practice.
            </p>
          </div>
        </section>

        {/* School Facilities */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">
              School of Art Facilities
            </h2>
            <div className="space-y-8">
              {locations.map((location) => (
                <Card key={location.name}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <location.icon className="h-6 w-6 text-primary" />
                      <span className="font-serif text-2xl">{location.name}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {location.facilities.map((facility, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          <div>
                            <span className="font-medium text-foreground">{facility.name}</span>
                            {facility.location && (
                              <span className="text-sm text-muted-foreground"> - {facility.location}</span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* University Resources */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-8 text-center">University Facilities</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
              School of Art students have access to world-class university resources throughout campus
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {universityFacilities.map((facility) => (
                <Card key={facility} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground leading-relaxed">{facility}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Policies & Guidelines */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">
              Facility Rules & Policies
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {policies.map((policy) => (
                <Card key={policy.name} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <policy.icon className="h-8 w-8 text-primary shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-3">{policy.name}</h3>
                        <Button variant="outline" size="sm">
                          Download PDF
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Resources */}
        <section className="border-t border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6">3D Printing Resources</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Multiple 3D printers are available across campus locations for student use. Learn more about equipment,
              materials, and booking procedures.
            </p>
            <Button size="lg">View 3D Printing Guide</Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
