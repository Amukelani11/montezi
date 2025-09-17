import Image from "next/image"

type CaseStudy = {
  title: string
  impact: string
  tag: string
  image: string
  logo?: string
}

const CASES: CaseStudy[] = [
  {
    title: "Retail Group — Category Re‑design",
    impact: "−12% COGS in 90 days",
    tag: "Cost Optimization",
    image: "/placeholder.jpg",
    logo: "/placeholder-logo.svg",
  },
  {
    title: "Manufacturer — Supplier Consolidation",
    impact: "98% on‑time delivery",
    tag: "Supplier Management",
    image: "/placeholder.jpg",
    logo: "/placeholder-logo.svg",
  },
  {
    title: "Public Sector — eTender Analytics",
    impact: "+35% bid quality",
    tag: "Digital Transformation",
    image: "/placeholder.jpg",
    logo: "/placeholder-logo.svg",
  },
]

export function CaseStudies() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h3 className="text-4xl md:text-5xl font-bold">Selected Work</h3>
            <p className="text-muted-foreground mt-2">Real outcomes, not vanity metrics.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {CASES.map((c) => (
            <article key={c.title} className="relative group overflow-hidden rounded-xl border border-border bg-card">
              <div className="aspect-[4/3] relative">
                <Image src={c.image} alt="" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute left-3 top-3 text-xs px-2 py-1 rounded bg-primary text-primary-foreground">
                  {c.tag}
                </span>
                {c.logo && (
                  <div className="absolute bottom-3 left-3 px-2 py-1 rounded bg-white/90 backdrop-blur text-xs text-black inline-flex items-center gap-2">
                    <Image src={c.logo} alt="logo" width={16} height={16} />
                    <span>Client</span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h4 className="font-semibold">{c.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{c.impact}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}


