"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, CheckCircle, FileText, Users, TrendingUp, Zap } from "lucide-react"
import Link from "next/link"
import { FloatingElements } from "@/components/floating-elements"
import { supabase } from "@/lib/supabaseClient"

export default function AssessmentPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Company Information
    companyName: "",
    industry: "",
    companySize: "",
    annualRevenue: "",

    // Contact Information
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    jobTitle: "",

    // Current Challenges
    primaryChallenges: [] as string[],
    spendAmount: "",
    supplierCount: "",
    currentSystems: "",

    // Assessment Questions
    costSavingsGoal: "",
    timeframe: "",
    biggestPainPoint: "",
    previousConsulting: "",

    // Additional Information
    additionalInfo: "",
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitOk, setSubmitOk] = useState(false)

  const totalSteps = 5
  const progress = (currentStep / totalSteps) * 100

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleChallengeChange = (challenge: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        primaryChallenges: [...prev.primaryChallenges, challenge],
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        primaryChallenges: prev.primaryChallenges.filter((c) => c !== challenge),
      }))
    }
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    setSubmitError(null)
    setSubmitOk(false)
    const { error } = await supabase.from("assessments").insert({
      company_name: formData.companyName,
      industry: formData.industry || null,
      company_size: formData.companySize || null,
      annual_revenue: formData.annualRevenue || null,
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      phone: formData.phone || null,
      job_title: formData.jobTitle || null,
      primary_challenges: formData.primaryChallenges,
      spend_amount: formData.spendAmount || null,
      supplier_count: formData.supplierCount || null,
      current_systems: formData.currentSystems || null,
      cost_savings_goal: formData.costSavingsGoal || null,
      timeframe: formData.timeframe || null,
      biggest_pain_point: formData.biggestPainPoint || null,
      previous_consulting: formData.previousConsulting || null,
      additional_info: formData.additionalInfo || null,
      raw: formData,
    })
    if (error) {
      setSubmitError(error.message)
    } else {
      setSubmitOk(true)
      setCurrentStep(6)
    }
    setSubmitting(false)
  }

  const stepIcons = [Users, Users, TrendingUp, FileText, CheckCircle]
  const StepIcon = stepIcons[currentStep - 1]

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
              <Link
                href="/contact"
                className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105"
              >
                Contact
              </Link>
              <span className="text-primary font-medium">Free Assessment</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {currentStep <= totalSteps && (
          <>
            {/* Header */}
            <div className="max-w-4xl mx-auto text-center mb-12 relative">
              <FloatingElements />
              <div className="relative z-10">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 animate-fade-in-up">
                  Free Procurement Assessment
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-fade-in-up animate-delay-100">
                  Get personalized insights and recommendations for your business in just 5 minutes.
                </p>
                <div className="w-full bg-muted rounded-full h-3 mb-4 animate-fade-in-up animate-delay-200">
                  <Progress value={progress} className="h-3 transition-all duration-500 ease-out" />
                </div>
                <p className="text-sm text-muted-foreground animate-fade-in-up animate-delay-300">
                  Step {currentStep} of {totalSteps}
                </p>
              </div>
            </div>

            {/* Form Steps */}
            <div className="max-w-3xl mx-auto">
              <Card className="hover-lift border-0 shadow-xl bg-white/90 backdrop-blur-sm animate-scale-in">
                <CardHeader className="pb-6">
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                      <StepIcon className="h-6 w-6 text-primary" />
                    </div>
                    {currentStep === 1 && "Company Information"}
                    {currentStep === 2 && "Contact Information"}
                    {currentStep === 3 && "Current Situation"}
                    {currentStep === 4 && "Assessment Questions"}
                    {currentStep === 5 && "Additional Information"}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {currentStep === 1 && "Tell us about your company and industry"}
                    {currentStep === 2 && "How can we reach you with your results?"}
                    {currentStep === 3 && "Help us understand your current challenges"}
                    {currentStep === 4 && "Let's dive deeper into your specific needs"}
                    {currentStep === 5 && "Any additional details you'd like to share?"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Step 1: Company Information */}
                  {currentStep === 1 && (
                    <div className="space-y-6 animate-fade-in-up">
                      <div className="space-y-2">
                        <Label htmlFor="companyName">Company Name *</Label>
                        <Input
                          id="companyName"
                          value={formData.companyName}
                          onChange={(e) => setFormData((prev) => ({ ...prev, companyName: e.target.value }))}
                          placeholder="Your Company Name"
                          required
                          className="transition-all duration-300 focus:scale-105"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="industry">Industry *</Label>
                        <Select
                          value={formData.industry}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, industry: value }))}
                        >
                          <SelectTrigger className="transition-all duration-300 focus:scale-105">
                            <SelectValue placeholder="Select your industry" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="manufacturing">Manufacturing</SelectItem>
                            <SelectItem value="healthcare">Healthcare</SelectItem>
                            <SelectItem value="retail">Retail</SelectItem>
                            <SelectItem value="technology">Technology</SelectItem>
                            <SelectItem value="automotive">Automotive</SelectItem>
                            <SelectItem value="construction">Construction</SelectItem>
                            <SelectItem value="food-beverage">Food & Beverage</SelectItem>
                            <SelectItem value="energy">Energy</SelectItem>
                            <SelectItem value="financial">Financial Services</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="companySize">Company Size *</Label>
                          <Select
                            value={formData.companySize}
                            onValueChange={(value) => setFormData((prev) => ({ ...prev, companySize: value }))}
                          >
                            <SelectTrigger className="transition-all duration-300 focus:scale-105">
                              <SelectValue placeholder="Number of employees" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1-50">1-50 employees</SelectItem>
                              <SelectItem value="51-200">51-200 employees</SelectItem>
                              <SelectItem value="201-1000">201-1,000 employees</SelectItem>
                              <SelectItem value="1001-5000">1,001-5,000 employees</SelectItem>
                              <SelectItem value="5000+">5,000+ employees</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="annualRevenue">Annual Revenue</Label>
                          <Select
                            value={formData.annualRevenue}
                            onValueChange={(value) => setFormData((prev) => ({ ...prev, annualRevenue: value }))}
                          >
                            <SelectTrigger className="transition-all duration-300 focus:scale-105">
                              <SelectValue placeholder="Select revenue range" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="under-1m">Under $1M</SelectItem>
                              <SelectItem value="1m-10m">$1M - $10M</SelectItem>
                              <SelectItem value="10m-50m">$10M - $50M</SelectItem>
                              <SelectItem value="50m-100m">$50M - $100M</SelectItem>
                              <SelectItem value="100m-500m">$100M - $500M</SelectItem>
                              <SelectItem value="500m+">$500M+</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Contact Information */}
                  {currentStep === 2 && (
                    <div className="grid md:grid-cols-2 gap-4 animate-fade-in-up">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))}
                          placeholder="John"
                          required
                          className="transition-all duration-300 focus:scale-105"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value }))}
                          placeholder="Doe"
                          required
                          className="transition-all duration-300 focus:scale-105"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 3: Current Situation */}
                  {currentStep === 3 && (
                    <div className="space-y-6 animate-fade-in-up">
                      <div className="space-y-4">
                        <Label>
                          What are your primary procurement and supply chain challenges? (Select all that apply)
                        </Label>
                        <div className="grid md:grid-cols-2 gap-3">
                          {[
                            "High procurement costs",
                            "Supplier performance issues",
                            "Lack of spend visibility",
                            "Manual processes",
                            "Supply chain disruptions",
                            "Compliance issues",
                            "Limited supplier diversity",
                            "Poor contract management",
                            "Inventory optimization",
                            "Technology limitations",
                          ].map((challenge) => (
                            <div key={challenge} className="flex items-center space-x-2">
                              <Checkbox
                                id={challenge}
                                checked={formData.primaryChallenges.includes(challenge)}
                                onCheckedChange={(checked) => handleChallengeChange(challenge, checked as boolean)}
                              />
                              <Label htmlFor={challenge} className="text-sm">
                                {challenge}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="spendAmount">Annual Procurement Spend</Label>
                          <Select
                            value={formData.spendAmount}
                            onValueChange={(value) => setFormData((prev) => ({ ...prev, spendAmount: value }))}
                          >
                            <SelectTrigger className="transition-all duration-300 focus:scale-105">
                              <SelectValue placeholder="Select spend range" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="under-1m">Under $1M</SelectItem>
                              <SelectItem value="1m-5m">$1M - $5M</SelectItem>
                              <SelectItem value="5m-25m">$5M - $25M</SelectItem>
                              <SelectItem value="25m-100m">$25M - $100M</SelectItem>
                              <SelectItem value="100m+">$100M+</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="supplierCount">Number of Active Suppliers</Label>
                          <Select
                            value={formData.supplierCount}
                            onValueChange={(value) => setFormData((prev) => ({ ...prev, supplierCount: value }))}
                          >
                            <SelectTrigger className="transition-all duration-300 focus:scale-105">
                              <SelectValue placeholder="Select supplier count" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="under-50">Under 50</SelectItem>
                              <SelectItem value="50-200">50-200</SelectItem>
                              <SelectItem value="200-500">200-500</SelectItem>
                              <SelectItem value="500-1000">500-1,000</SelectItem>
                              <SelectItem value="1000+">1,000+</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="currentSystems">Current Procurement Systems/Tools</Label>
                        <Textarea
                          id="currentSystems"
                          value={formData.currentSystems}
                          onChange={(e) => setFormData((prev) => ({ ...prev, currentSystems: e.target.value }))}
                          placeholder="e.g., SAP Ariba, Oracle Procurement Cloud, Excel spreadsheets, etc."
                          rows={3}
                          className="transition-all duration-300 focus:scale-105"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 4: Assessment Questions */}
                  {currentStep === 4 && (
                    <div className="space-y-6 animate-fade-in-up">
                      <div className="space-y-4">
                        <Label>What is your primary cost savings goal?</Label>
                        <RadioGroup
                          value={formData.costSavingsGoal}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, costSavingsGoal: value }))}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="5-10%" id="5-10%" />
                            <Label htmlFor="5-10%">5-10% cost reduction</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="10-20%" id="10-20%" />
                            <Label htmlFor="10-20%">10-20% cost reduction</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="20%+" id="20%+" />
                            <Label htmlFor="20%+">20%+ cost reduction</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="not-sure" id="not-sure" />
                            <Label htmlFor="not-sure">Not sure / Need assessment</Label>
                          </div>
                        </RadioGroup>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="timeframe">Desired Implementation Timeframe</Label>
                        <Select
                          value={formData.timeframe}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, timeframe: value }))}
                        >
                          <SelectTrigger className="transition-all duration-300 focus:scale-105">
                            <SelectValue placeholder="Select timeframe" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="immediate">Immediate (within 3 months)</SelectItem>
                            <SelectItem value="short-term">Short-term (3-6 months)</SelectItem>
                            <SelectItem value="medium-term">Medium-term (6-12 months)</SelectItem>
                            <SelectItem value="long-term">Long-term (12+ months)</SelectItem>
                            <SelectItem value="planning">Just planning/researching</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="biggestPainPoint">What's your biggest procurement pain point right now?</Label>
                        <Textarea
                          id="biggestPainPoint"
                          value={formData.biggestPainPoint}
                          onChange={(e) => setFormData((prev) => ({ ...prev, biggestPainPoint: e.target.value }))}
                          placeholder="Describe your most pressing challenge..."
                          rows={4}
                          className="transition-all duration-300 focus:scale-105"
                        />
                      </div>

                      <div className="space-y-4">
                        <Label>Have you worked with procurement consultants before?</Label>
                        <RadioGroup
                          value={formData.previousConsulting}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, previousConsulting: value }))}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="yes-positive" id="yes-positive" />
                            <Label htmlFor="yes-positive">Yes, with positive results</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="yes-mixed" id="yes-mixed" />
                            <Label htmlFor="yes-mixed">Yes, with mixed results</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="no" id="no" />
                            <Label htmlFor="no">No, this would be our first time</Label>
                          </div>
                        </RadioGroup>
                      </div>
                    </div>
                  )}

                  {/* Step 5: Additional Information */}
                  {currentStep === 5 && (
                    <div className="space-y-6 animate-fade-in-up">
                      <div className="space-y-2">
                        <Label htmlFor="additionalInfo">Additional Information</Label>
                        <Textarea
                          id="additionalInfo"
                          value={formData.additionalInfo}
                          onChange={(e) => setFormData((prev) => ({ ...prev, additionalInfo: e.target.value }))}
                          placeholder="Any additional details about your business, specific requirements, or questions you'd like us to address in your assessment..."
                          rows={6}
                          className="transition-all duration-300 focus:scale-105"
                        />
                      </div>

                      <div className="bg-muted p-4 rounded-lg">
                        <h4 className="font-semibold text-foreground mb-2">What happens next?</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• We'll review your assessment within 24 hours</li>
                          <li>• Our experts will prepare a customized analysis</li>
                          <li>• You'll receive a detailed report with actionable recommendations</li>
                          <li>• We'll schedule a consultation to discuss your results</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between pt-8 border-t border-border">
                    <Button
                      variant="outline"
                      onClick={handlePrevious}
                      disabled={currentStep === 1}
                      className="hover-lift group bg-transparent"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                      Previous
                    </Button>

                    {currentStep < totalSteps ? (
                      <Button onClick={handleNext} className="hover-lift group">
                        Next
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    ) : (
                      <Button disabled={submitting} onClick={handleSubmit} className="hover-lift group">
                        {submitting ? "Submitting..." : "Submit Assessment"}
                        <CheckCircle className="ml-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                      </Button>
                    )}
                  </div>
                  {submitError && <p className="text-sm text-red-600">{submitError}</p>}
                  {submitOk && currentStep !== 6 && <p className="text-sm text-green-600">Thanks — we received your assessment.</p>}
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {/* Thank You Page */}
        {currentStep === 6 && (
          <div className="max-w-3xl mx-auto text-center">
            <Card className="hover-lift border-0 shadow-xl bg-white/90 backdrop-blur-sm animate-scale-in">
              <CardContent className="pt-12 pb-12">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                  <CheckCircle className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-4xl font-bold text-foreground mb-6 animate-fade-in-up">
                  Thank You for Your Assessment!
                </h2>
                <p className="text-xl text-muted-foreground mb-10 animate-fade-in-up animate-delay-100">
                  We've received your information and our experts are already reviewing your responses.
                </p>

                <div className="bg-muted/50 p-8 rounded-xl mb-8 animate-fade-in-up animate-delay-200">
                  <h3 className="font-semibold text-foreground mb-6 text-xl">What's Next?</h3>
                  <div className="space-y-6 text-left">
                    {[
                      {
                        step: "1",
                        title: "Assessment Review",
                        desc: "Our team will analyze your responses within 24 hours",
                      },
                      {
                        step: "2",
                        title: "Custom Report",
                        desc: "You'll receive a detailed assessment report with recommendations",
                      },
                      {
                        step: "3",
                        title: "Consultation Call",
                        desc: "We'll schedule a call to discuss your results and next steps",
                      },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className={`flex items-start space-x-4 animate-fade-in-up animate-delay-${300 + index * 100}`}
                      >
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-primary-foreground text-sm font-bold">{item.step}</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-lg">{item.title}</p>
                          <p className="text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animate-delay-600">
                  <Link href="/">
                    <Button variant="outline" size="lg" className="hover-lift bg-transparent">
                      Return to Home
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button size="lg" className="hover-lift">
                      Contact Us Directly
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
