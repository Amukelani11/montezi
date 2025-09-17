"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Contact = {
  id: string
  created_at: string
  first_name: string
  last_name: string
  email: string
  phone: string | null
  company: string
  job_title: string | null
  service_interest: string | null
  budget_range: string | null
  message: string
}

type Assessment = {
  id: string
  created_at: string
  company_name: string
  industry: string | null
  company_size: string | null
  annual_revenue: string | null
  first_name: string
  last_name: string
  email: string
  phone: string | null
  job_title: string | null
  primary_challenges: string[]
  spend_amount: string | null
  supplier_count: string | null
  current_systems: string | null
  cost_savings_goal: string | null
  timeframe: string | null
  biggest_pain_point: string | null
  previous_consulting: string | null
  additional_info: string | null
}

export default function AdminPage() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [assessments, setAssessments] = useState<Assessment[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    ;(async () => {
      const { data: user } = await supabase.auth.getUser()
      if (!user.user) {
        window.location.href = "/login"
        return
      }
      const [{ data: cData, error: cErr }, { data: aData, error: aErr }] = await Promise.all([
        supabase.from("contact_messages").select("*").order("created_at", { ascending: false }),
        supabase.from("assessments").select("*").order("created_at", { ascending: false }),
      ])
      if (cErr || aErr) setError((cErr || aErr)?.message || "Error loading data")
      setContacts((cData as Contact[]) || [])
      setAssessments((aData as Assessment[]) || [])
    })()
  }, [])

  return (
    <div className="min-h-screen px-4 py-10 container mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Admin Panel</CardTitle>
        </CardHeader>
        <CardContent>
          {error && <p className="text-sm text-red-600 mb-4">{error}</p>}
          <Tabs defaultValue="contacts">
            <TabsList>
              <TabsTrigger value="contacts">Contacts</TabsTrigger>
              <TabsTrigger value="assessments">Assessments</TabsTrigger>
            </TabsList>
            <TabsContent value="contacts">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left">
                      <th className="py-2 pr-4">Date</th>
                      <th className="py-2 pr-4">Name</th>
                      <th className="py-2 pr-4">Email</th>
                      <th className="py-2 pr-4">Company</th>
                      <th className="py-2 pr-4">Service</th>
                      <th className="py-2 pr-4">Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((c) => (
                      <tr key={c.id} className="border-t">
                        <td className="py-2 pr-4">{new Date(c.created_at).toLocaleString()}</td>
                        <td className="py-2 pr-4">{c.first_name} {c.last_name}</td>
                        <td className="py-2 pr-4">{c.email}</td>
                        <td className="py-2 pr-4">{c.company}</td>
                        <td className="py-2 pr-4">{c.service_interest || "-"}</td>
                        <td className="py-2 pr-4 max-w-[320px] truncate" title={c.message}>{c.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
            <TabsContent value="assessments">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left">
                      <th className="py-2 pr-4">Date</th>
                      <th className="py-2 pr-4">Company</th>
                      <th className="py-2 pr-4">Contact</th>
                      <th className="py-2 pr-4">Challenges</th>
                      <th className="py-2 pr-4">Spend</th>
                      <th className="py-2 pr-4">Pain Point</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assessments.map((a) => (
                      <tr key={a.id} className="border-t">
                        <td className="py-2 pr-4">{new Date(a.created_at).toLocaleString()}</td>
                        <td className="py-2 pr-4">{a.company_name}</td>
                        <td className="py-2 pr-4">{a.first_name} {a.last_name} ({a.email})</td>
                        <td className="py-2 pr-4 max-w-[240px] truncate" title={(a.primary_challenges || []).join(", ")}>{(a.primary_challenges || []).join(", ")}</td>
                        <td className="py-2 pr-4">{a.spend_amount || "-"}</td>
                        <td className="py-2 pr-4 max-w-[320px] truncate" title={a.biggest_pain_point || ""}>{a.biggest_pain_point || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}


