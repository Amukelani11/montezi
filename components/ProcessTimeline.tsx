"use client"

import { CheckCircle, Workflow, Target, Rocket, ClipboardList } from "lucide-react"

type Step = {
  icon: any
  title: string
  blurb: string
  duration: string
}

const STEPS: Step[] = [
  {
    icon: ClipboardList,
    title: "Quick Diagnostic",
    blurb:
      "We run a rapid check of your spend, suppliers and processes to spot cost leaks and risks.",
    duration: "1–2 days",
  },
  {
    icon: Workflow,
    title: "Collaborative Design",
    blurb:
      "We work with your team to build practical solutions tailored to your business — not generic reports.",
    duration: "~1 week",
  },
  {
    icon: Target,
    title: "Pilot & Prove",
    blurb: "We start small, test changes in one area and measure the results in weeks.",
    duration: "2–6 weeks",
  },
  {
    icon: Rocket,
    title: "Scale & Sustain",
    blurb:
      "Once proven, we roll out with training, dashboards and supplier governance to lock in results.",
    duration: "Rollout",
  },
]

export function ProcessTimeline() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle className="w-4 h-4" /> Our Playbook — How We Deliver Change
          </span>
          <h3 className="text-4xl md:text-5xl font-bold mt-3">Clear steps. Fast wins. Measurable results.</h3>
          <p className="text-muted-foreground mt-4">We diagnose, design, test and then scale what works.</p>
        </div>

        {/* Horizontal stepper */}
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            <div className="hidden md:block absolute left-0 right-0 top-8 h-[2px] bg-gradient-to-r from-primary/30 via-border to-secondary/30" />
            <div className="grid md:grid-cols-4 gap-6">
              {STEPS.map((step, idx) => (
                <div key={step.title} className="text-center md:text-left">
                  <div className="flex md:block items-center justify-center md:justify-start gap-3">
                    <div className="relative z-10 inline-flex">
                      <div className="h-12 w-12 rounded-full p-[1px] bg-gradient-to-br from-primary to-secondary">
                        <div className="h-full w-full rounded-full bg-background flex items-center justify-center">
                          <span className="text-sm font-semibold">{idx + 1}</span>
                        </div>
                      </div>
                    </div>
                    <div className="md:mt-3">
                      <div className="text-xs text-muted-foreground">{step.duration}</div>
                      <h4 className="text-lg font-semibold">{step.title}</h4>
                    </div>
                  </div>
                  <div className="mt-3 p-[1px] rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20">
                    <div className="rounded-xl bg-card border p-4 h-full">
                      <p className="text-muted-foreground leading-relaxed">{step.blurb}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile stacked */}
        <div className="md:hidden max-w-xl mx-auto mt-8">
          <ol className="border-s border-border">
            {STEPS.map((step, idx) => (
              <li key={step.title} className="ms-6 mb-8">
                <span className="absolute -ms-3 mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  {idx + 1}
                </span>
                <div className="mt-1">
                  <h4 className="text-lg font-semibold">{step.title}</h4>
                  <p className="text-muted-foreground mt-1">{step.blurb}</p>
                  <span className="text-xs text-muted-foreground">{step.duration}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function TimelineCard({ index, step, align }: { index: number; step: Step; align: "left" | "right" }) {
  return (
    <div className={`p-[1px] rounded-xl bg-gradient-to-r ${align === "left" ? "from-primary/30 to-transparent" : "from-transparent to-secondary/30"}`}>
      <div className="rounded-xl bg-card border p-5 shadow-sm">
        <div className="text-xs text-muted-foreground mb-1">Step {index}</div>
        <h4 className="text-xl font-semibold">{step.title}</h4>
        <p className="text-muted-foreground mt-1 leading-relaxed">{step.blurb}</p>
      </div>
    </div>
  )
}


