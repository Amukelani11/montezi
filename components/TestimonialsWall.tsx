type Testimonial = {
  quote: string
  author: string
  role: string
  tag: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    tag: "Cost Savings",
    quote:
      "They helped us renegotiate supplier contracts and cut nearly 15% of our spend in under 3 months — without disrupting operations.",
    author: "CFO",
    role: "Manufacturing Client",
  },
  {
    tag: "Reliability / Delivery",
    quote:
      "We struggled with supplier delays for years. After working with them, our on-time delivery rate jumped from 72% to 96%.",
    author: "Head of Operations",
    role: "Retail Group",
  },
  {
    tag: "Compliance & Risk",
    quote:
      "The team uncovered compliance risks we hadn’t even noticed. Their process gave us peace of mind and prevented costly penalties.",
    author: "Procurement Manager",
    role: "Healthcare Client",
  },
  {
    tag: "Efficiency & Scale",
    quote:
      "They streamlined our supplier base and freed up cash flow. We finally feel in control of procurement instead of firefighting.",
    author: "COO",
    role: "Logistics Client",
  },
]

export function TestimonialsWall() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-10">What Clients Say</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t) => (
            <blockquote key={t.quote} className="p-6 rounded-xl border bg-card">
              <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">{t.tag}</span>
              <p className="leading-relaxed mt-3">“{t.quote}”</p>
              <footer className="mt-4 text-sm text-muted-foreground">
                <div className="font-medium text-foreground">{t.author}</div>
                <div>{t.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}


