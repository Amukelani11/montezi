import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, TrendingUp, Users, Target, BarChart3, Star, Award, Zap } from "lucide-react"
import Link from "next/link"
import { AnimatedCounter } from "@/components/animated-counter"
import { FloatingElements } from "@/components/floating-elements"
import { ProcessTimeline } from "@/components/ProcessTimeline"
import { CaseStudies } from "@/components/CaseStudies"
import { TestimonialSpotlight } from "@/components/TestimonialSpotlight"
import { TestimonialsWall } from "@/components/TestimonialsWall"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/50 glass-effect">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary-foreground" />
                </div>
                <h1 className="text-xl font-bold text-foreground">Montezi</h1>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="#services"
                className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105"
              >
                Services
              </Link>
              <Link
                href="#about"
                className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105"
              >
                Contact
              </Link>
              <Link href="/assessment">
                <Button variant="default" size="sm" className="hover-lift">
                  Free Assessment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-32 lg:py-40 overflow-hidden bg-mesh-pattern bg-grain">
        <FloatingElements />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 animate-fade-in-up px-4 py-2 text-sm font-medium">
              <Star className="w-4 h-4 mr-2" />
              Practical procurement, supply and tender intelligence
            </Badge>
            <div className="ribbon">
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance animate-fade-in-up animate-delay-100">
                Stop Losing Money on Suppliers. Build Supply Chains that <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Outperform</span>
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 text-pretty max-w-3xl mx-auto animate-fade-in-up animate-delay-200 leading-relaxed">
              Cut spend, de‑risk suppliers, and get real‑time tender insights. Less hype, more outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up animate-delay-300">
              <Link href="/assessment">
                <Button size="lg" className="text-lg px-10 py-4 hover-lift group">
                  Start Saving Today
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="text-lg px-10 py-4 bg-transparent hover-lift">
                  Talk to an Expert
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center animate-fade-in-up animate-delay-400">
              <AnimatedCounter end={500} suffix="+" />
              <p className="text-muted-foreground mt-2">Companies Served</p>
            </div>
            <div className="text-center animate-fade-in-up animate-delay-500">
              <AnimatedCounter end={30} suffix="%" />
              <p className="text-muted-foreground mt-2">Average Cost Savings</p>
            </div>
            <div className="text-center animate-fade-in-up animate-delay-600">
              <AnimatedCounter end={15} suffix="+" />
              <p className="text-muted-foreground mt-2">Years Experience</p>
            </div>
            <div className="text-center animate-fade-in-up animate-delay-700">
              <AnimatedCounter end={98} suffix="%" />
              <p className="text-muted-foreground mt-2">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-muted/30 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <Badge variant="outline" className="mb-4 animate-fade-in-up">
              <Award className="w-4 h-4 mr-2" />
              Our Expertise
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in-up animate-delay-100">
              Comprehensive Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up animate-delay-200">
              Tailored to your unique procurement and supply chain challenges with proven methodologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Cost Optimization",
                description: "Lower supplier prices without burning relationships",
                features: [
                  "Spend analysis & category management",
                  "Supplier negotiation strategies",
                  "Contract optimization",
                ],
                delay: "animate-delay-100",
              },
              {
                icon: Users,
                title: "Supplier Management & Contract Management",
                description: "Fewer supplier risks, better performance, clearer scorecards",
                features: [
                  "Supplier evaluation & selection",
                  "Performance monitoring",
                  "Contract repository & renewals",
                ],
                delay: "animate-delay-200",
              },
              {
                icon: Target,
                title: "Procurement Process Optimization",
                description: "Fix friction that slows POs, approvals and sourcing",
                features: ["Lead‑time reduction", "Approval flow redesign", "Supplier onboarding"],
                delay: "animate-delay-300",
              },
              {
                icon: BarChart3,
                title: "Supply Chain Strategy",
                description: "Shorter lead times and resilience when markets shift",
                features: ["Network optimization", "Demand planning", "Risk management"],
                delay: "animate-delay-400",
              },
              {
                icon: CheckCircle,
                title: "Compliance & Governance",
                description: "Stay compliant with lightweight controls and clear ownership",
                features: ["Policy development", "Audit & compliance", "Delegations & approvals"],
                delay: "animate-delay-500",
              },
              {
                icon: Zap,
                title: "Procurement Analytics & Automation",
                description: "Dashboards, automation and tender analytics that teams actually use",
                features: ["System selection & implementation", "Spend dashboards", "Tender & workflow automation"],
                delay: "animate-delay-600",
              },
              {
                icon: Users,
                title: "Outsourced Procurement Team",
                description: "On‑demand sourcing, negotiation and contract management",
                features: ["Vendor sourcing", "RFPs & negotiations", "Contract lifecycle"],
                delay: "animate-delay-700",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className={`hover-lift group animate-fade-in-up ${service.delay} border-0 shadow-lg bg-white/80 backdrop-blur-sm`}
              >
                <CardHeader className="pb-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{service.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start text-sm">
                        <CheckCircle className="h-4 w-4 text-primary mr-3 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline />
      <CaseStudies />
      <TestimonialSpotlight />
      <TestimonialsWall />

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-secondary"></div>
        <div className="absolute inset-0 bg-mesh-pattern opacity-20"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
              Ready to Optimize Your Operations?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-10 max-w-3xl mx-auto animate-fade-in-up animate-delay-100 leading-relaxed">
              Get a quick read on where money leaks and delays hide. See the exact moves to lower supplier prices,
              speed up deliveries and reduce risk.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up animate-delay-200">
              <Link href="/assessment">
                <Button variant="secondary" size="lg" className="text-lg px-10 py-4 hover-lift group">
                  Start Saving Today
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-10 py-4 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent hover-lift"
                >
                  Talk to an Expert
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="animate-fade-in-up">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-foreground">Montezi</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Procurement, supply and tender intelligence for teams who care about outcomes.
              </p>
            </div>
            <div className="animate-fade-in-up animate-delay-100">
              <h4 className="font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {["Cost Optimization", "Supplier Management", "Process Improvement", "Supply Chain Strategy"].map(
                  (service) => (
                    <li key={service}>
                      <Link href="#services" className="hover:text-primary transition-colors duration-300">
                        {service}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div className="animate-fade-in-up animate-delay-200">
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {[
                  { label: "About Us", href: "#about" },
                  { label: "Contact", href: "/contact" },
                  { label: "Free Assessment", href: "/assessment" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="hover:text-primary transition-colors duration-300">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="animate-fade-in-up animate-delay-300">
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>info@procureconsulting.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Business Ave, Suite 100</li>
                <li>New York, NY 10001</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground animate-fade-in-up animate-delay-400">
            <p>&copy; 2024 ProCure Consulting. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
