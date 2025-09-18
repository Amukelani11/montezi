"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Clock, Zap, MessageCircle, Calendar, AlertCircle } from "lucide-react"
import Link from "next/link"
import { FloatingElements } from "@/components/floating-elements"
import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitOk, setSubmitOk] = useState(false)
  const [contact, setContact] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    jobTitle: "",
    serviceInterest: "",
    budgetRange: "",
    message: "",
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/50 glass-effect">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">ProCure Consulting</span>
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/#services"
                className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105"
              >
                Services
              </Link>
              <Link
                href="/#about"
                className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105"
              >
                About
              </Link>
              <Link href="/contact" className="text-primary font-medium">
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

      {/* Header Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-mesh-pattern">
        <FloatingElements />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in-up">Get In Touch</h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in-up animate-delay-100 leading-relaxed">
              Ready to transform your procurement and supply chain operations? Contact our experts today for a
              personalized consultation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="hover-lift border-0 shadow-xl bg-white/80 backdrop-blur-sm animate-fade-in-up">
                <CardHeader className="pb-6">
                  <div className="flex items-center space-x-3 mb-2">
                    <MessageCircle className="h-6 w-6 text-primary" />
                    <CardTitle className="text-2xl">Send us a message</CardTitle>
                  </div>
                  <CardDescription className="text-base">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form
                    className="space-y-6"
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setSubmitting(true)
                      setSubmitError(null)
                      setSubmitOk(false)
                      const { error } = await supabase.from("contact_messages").insert({
                        first_name: contact.firstName,
                        last_name: contact.lastName,
                        email: contact.email,
                        phone: contact.phone || null,
                        company: contact.company,
                        job_title: contact.jobTitle || null,
                        service_interest: contact.serviceInterest || null,
                        budget_range: contact.budgetRange || null,
                        message: contact.message,
                      })
                      if (error) {
                        setSubmitError(error.message)
                      } else {
                        setSubmitOk(true)
                        setContact({
                          firstName: "",
                          lastName: "",
                          email: "",
                          phone: "",
                          company: "",
                          jobTitle: "",
                          serviceInterest: "",
                          budgetRange: "",
                          message: "",
                        })
                      }
                      setSubmitting(false)
                    }}
                  >
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          placeholder="John"
                          value={contact.firstName}
                          onChange={(e) => setContact((p) => ({ ...p, firstName: e.target.value }))}
                          required
                          className="transition-all duration-300 focus:scale-105"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          placeholder="Doe"
                          value={contact.lastName}
                          onChange={(e) => setContact((p) => ({ ...p, lastName: e.target.value }))}
                          required
                          className="transition-all duration-300 focus:scale-105"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@company.com"
                          value={contact.email}
                          onChange={(e) => setContact((p) => ({ ...p, email: e.target.value }))}
                          required
                          className="transition-all duration-300 focus:scale-105"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          value={contact.phone}
                          onChange={(e) => setContact((p) => ({ ...p, phone: e.target.value }))}
                          className="transition-all duration-300 focus:scale-105"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        placeholder="Your Company Name"
                        value={contact.company}
                        onChange={(e) => setContact((p) => ({ ...p, company: e.target.value }))}
                        required
                        className="transition-all duration-300 focus:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="jobTitle">Job Title</Label>
                      <Input
                        id="jobTitle"
                        placeholder="Chief Procurement Officer"
                        value={contact.jobTitle}
                        onChange={(e) => setContact((p) => ({ ...p, jobTitle: e.target.value }))}
                        className="transition-all duration-300 focus:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="service">Service Interest</Label>
                      <Select
                        value={contact.serviceInterest}
                        onValueChange={(value) => setContact((p) => ({ ...p, serviceInterest: value }))}
                      >
                        <SelectTrigger className="transition-all duration-300 focus:scale-105">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cost-optimization">Cost Optimization</SelectItem>
                          <SelectItem value="supplier-management">Supplier Management</SelectItem>
                          <SelectItem value="process-improvement">Process Improvement</SelectItem>
                          <SelectItem value="supply-chain-strategy">Supply Chain Strategy</SelectItem>
                          <SelectItem value="compliance-governance">Compliance & Governance</SelectItem>
                          <SelectItem value="digital-transformation">Digital Transformation</SelectItem>
                          <SelectItem value="general-inquiry">General Inquiry</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="budget">Project Budget Range</Label>
                      <Select
                        value={contact.budgetRange}
                        onValueChange={(value) => setContact((p) => ({ ...p, budgetRange: value }))}
                      >
                        <SelectTrigger className="transition-all duration-300 focus:scale-105">
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-50k">Under $50,000</SelectItem>
                          <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                          <SelectItem value="100k-250k">$100,000 - $250,000</SelectItem>
                          <SelectItem value="250k-500k">$250,000 - $500,000</SelectItem>
                          <SelectItem value="over-500k">Over $500,000</SelectItem>
                          <SelectItem value="not-sure">Not sure yet</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your procurement and supply chain challenges..."
                        rows={5}
                        value={contact.message}
                        onChange={(e) => setContact((p) => ({ ...p, message: e.target.value }))}
                        required
                        className="transition-all duration-300 focus:scale-105"
                      />
                    </div>
                    {submitError && <p className="text-sm text-red-600">{submitError}</p>}
                    {submitOk && <p className="text-sm text-green-600">Thanks — we received your message.</p>}
                    <Button disabled={submitting} type="submit" size="lg" className="w-full hover-lift group">
                      {submitting ? "Sending..." : "Send Message"}
                      <MessageCircle className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <Card className="hover-lift border-0 shadow-lg bg-white/80 backdrop-blur-sm animate-fade-in-up animate-delay-100">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Phone className="h-5 w-5 text-primary" />
                    <span>Contact Information</span>
                  </CardTitle>
                  <CardDescription>Reach out to us directly through any of these channels.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start space-x-3 group">
                    <Mail className="h-5 w-5 text-primary mt-1 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-muted-foreground">info@procureconsulting.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 group">
                    <Phone className="h-5 w-5 text-primary mt-1 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 group">
                    <MapPin className="h-5 w-5 text-primary mt-1 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="font-medium text-foreground">Address</p>
                      <p className="text-muted-foreground">
                        123 Business Ave, Suite 100
                        <br />
                        New York, NY 10001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 group">
                    <Clock className="h-5 w-5 text-primary mt-1 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="font-medium text-foreground">Business Hours</p>
                      <p className="text-muted-foreground">
                        Monday - Friday: 9:00 AM - 6:00 PM EST
                        <br />
                        Saturday: 10:00 AM - 2:00 PM EST
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-lift border-0 shadow-lg bg-white/80 backdrop-blur-sm animate-fade-in-up animate-delay-200">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>Quick Assessment</span>
                  </CardTitle>
                  <CardDescription>Get a free evaluation of your current operations.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Take our comprehensive assessment to identify opportunities for improvement in your procurement and
                    supply chain processes.
                  </p>
                  <Link href="/assessment">
                    <Button variant="outline" className="w-full bg-transparent hover-lift">
                      Start Free Assessment
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover-lift border-0 shadow-lg bg-red-50/80 backdrop-blur-sm animate-fade-in-up animate-delay-300">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-red-700">
                    <AlertCircle className="h-5 w-5" />
                    <span>Emergency Support</span>
                  </CardTitle>
                  <CardDescription>Need immediate assistance with supply chain disruptions?</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Our emergency response team is available 24/7 for critical supply chain issues.
                  </p>
                  <Button variant="destructive" className="w-full hover-lift">
                    Emergency Hotline: +1 (555) 911-HELP
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-foreground mb-4">ProCure Consulting</h3>
              <p className="text-muted-foreground text-sm">
                Expert procurement and supply chain consulting services to optimize your business operations.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/#services" className="hover:text-primary transition-colors">
                    Cost Optimization
                  </Link>
                </li>
                <li>
                  <Link href="/#services" className="hover:text-primary transition-colors">
                    Supplier Management
                  </Link>
                </li>
                <li>
                  <Link href="/#services" className="hover:text-primary transition-colors">
                    Process Improvement
                  </Link>
                </li>
                <li>
                  <Link href="/#services" className="hover:text-primary transition-colors">
                    Supply Chain Strategy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/#about" className="hover:text-primary transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/assessment" className="hover:text-primary transition-colors">
                    Free Assessment
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>info@procureconsulting.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Business Ave, Suite 100</li>
                <li>New York, NY 10001</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 ProCure Consulting. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
