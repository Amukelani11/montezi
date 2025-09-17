import Image from "next/image"

export function TestimonialSpotlight() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-diagonal opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <blockquote className="p-8 rounded-2xl bg-card border ribbon shadow-sm">
            <p className="text-xl md:text-2xl leading-relaxed">
              “The team didn’t just hand us a deck. They worked shoulder‑to‑shoulder with operations and
              finance, shipped dashboards, and we banked savings in quarter one.”
            </p>
            <footer className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
              <Image src="/placeholder-user.jpg" alt="" width={40} height={40} className="rounded-full" />
              <div>
                <div className="font-medium text-foreground">COO, Manufacturing Client</div>
                <div>Series B, 1k+ suppliers</div>
              </div>
            </footer>
          </blockquote>
          <div className="rounded-2xl overflow-hidden border bg-card">
            <Image src="/placeholder.jpg" alt="team" width={900} height={700} className="object-cover w-full h-full" />
          </div>
        </div>
      </div>
    </section>
  )
}



