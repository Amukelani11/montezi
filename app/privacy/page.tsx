import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Privacy Policy</h1>
          <p className="text-muted-foreground mt-3">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </header>

      <main className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <aside className="lg:col-span-1">
              <Card className="bg-white/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle>On this page</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  {[
                    { id: "information", label: "Information We Collect" },
                    { id: "use", label: "How We Use Information" },
                    { id: "sharing", label: "Sharing & Disclosure" },
                    { id: "security", label: "Security" },
                    { id: "retention", label: "Data Retention" },
                    { id: "rights", label: "Your Rights" },
                    { id: "cookies", label: "Cookies" },
                    { id: "third-parties", label: "Third‑Party Services" },
                    { id: "transfers", label: "International Transfers" },
                    { id: "changes", label: "Changes to Policy" },
                    { id: "contact", label: "Contact Us" },
                  ].map((item) => (
                    <div key={item.id}>
                      <a href={`#${item.id}`} className="text-foreground hover:text-primary">
                        {item.label}
                      </a>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </aside>

            <div className="lg:col-span-2 space-y-10">
              <section id="intro" className="space-y-3">
                <p className="text-muted-foreground">
                  We respect your privacy. This policy explains what information we collect, how we use it, and your
                  choices.
                </p>
              </section>

              <section id="information" className="space-y-3">
                <h2 className="text-2xl font-semibold">Information We Collect</h2>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  <li>
                    Contact details you provide (for example: name, email, phone, company) when you submit the contact
                    form or assessment.
                  </li>
                  <li>Business context shared in forms (for example: challenges, spend ranges, supplier counts).</li>
                  <li>Usage data (for example: pages viewed, actions on the site) to improve the experience.</li>
                </ul>
              </section>

              <section id="use" className="space-y-3">
                <h2 className="text-2xl font-semibold">How We Use Information</h2>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  <li>To respond to your inquiries and deliver assessments or services.</li>
                  <li>To operate, protect, and improve our website and offerings.</li>
                  <li>To communicate updates, offers, or insights you may find useful (you can opt out at any time).</li>
                </ul>
              </section>

              <section id="sharing" className="space-y-3">
                <h2 className="text-2xl font-semibold">Sharing & Disclosure</h2>
                <p className="text-muted-foreground">
                  We do not sell your personal information. We may share information with trusted service providers who
                  help us operate the website (for example: analytics or hosting). These providers are bound by
                  confidentiality and security obligations. We may disclose information where required by law or to
                  protect our rights.
                </p>
              </section>

              <section id="security" className="space-y-3">
                <h2 className="text-2xl font-semibold">Security</h2>
                <p className="text-muted-foreground">
                  We take reasonable technical and organizational measures to protect your information. No method of
                  transmission or storage is 100% secure, so we cannot guarantee absolute security.
                </p>
              </section>

              <section id="retention" className="space-y-3">
                <h2 className="text-2xl font-semibold">Data Retention</h2>
                <p className="text-muted-foreground">
                  We keep information only as long as necessary for the purposes described in this policy or as required
                  by law. You can request deletion as described below.
                </p>
              </section>

              <section id="rights" className="space-y-3">
                <h2 className="text-2xl font-semibold">Your Rights</h2>
                <p className="text-muted-foreground">
                  Depending on your location, you may have rights to access, correct, delete, or restrict processing of
                  your information, and to object or request portability. To exercise these rights, contact us at
                  <a href="mailto:privacy@montezi.com" className="text-primary hover:underline"> privacy@montezi.com</a>.
                </p>
              </section>

              <section id="cookies" className="space-y-3">
                <h2 className="text-2xl font-semibold">Cookies</h2>
                <p className="text-muted-foreground">
                  We may use cookies and similar technologies to run the site and understand usage. You can control
                  cookies through your browser settings.
                </p>
              </section>

              <section id="third-parties" className="space-y-3">
                <h2 className="text-2xl font-semibold">Third‑Party Services</h2>
                <p className="text-muted-foreground">
                  We may use services such as analytics, hosting, or customer communication tools. These services may
                  process limited personal data on our behalf under appropriate safeguards.
                </p>
              </section>

              <section id="transfers" className="space-y-3">
                <h2 className="text-2xl font-semibold">International Transfers</h2>
                <p className="text-muted-foreground">
                  Your information may be processed outside of your country. Where we transfer data, we use safeguards
                  consistent with applicable law.
                </p>
              </section>

              <section id="changes" className="space-y-3">
                <h2 className="text-2xl font-semibold">Changes to This Policy</h2>
                <p className="text-muted-foreground">
                  We may update this policy from time to time. Changes will be posted on this page with an updated
                  date.
                </p>
              </section>

              <section id="contact" className="space-y-3">
                <h2 className="text-2xl font-semibold">Contact Us</h2>
                <p className="text-muted-foreground">
                  Questions about this policy? Email us at
                  <a href="mailto:privacy@montezi.com" className="text-primary hover:underline"> privacy@montezi.com</a>
                  . For general inquiries, visit our <Link href="/contact" className="text-primary hover:underline">Contact</Link> page.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}


