"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ShieldCheck, ShieldAlert, ArrowRight } from "lucide-react"
import Link from "next/link"

export function AlertsClient() {
  const [apr, setApr] = useState("")
  const [fees, setFees] = useState("")
  const [term, setTerm] = useState("")
  const [result, setResult] = useState<"safe" | "warning" | "predatory" | null>(null)

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault()
    
    const aprNum = parseFloat(apr)
    const feesNum = parseFloat(fees)
    
    // Predatory logic heuristics
    if (aprNum > 36 || feesNum > 200) {
      setResult("predatory")
    } else if (aprNum > 24 || feesNum > 100) {
      setResult("warning")
    } else {
      setResult("safe")
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl text-[#1B2A4A]">Check a Loan Offer</CardTitle>
          <CardDescription>Enter the details from the loan agreement.</CardDescription>
        </CardHeader>
        <form onSubmit={handleCheck}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Annual Percentage Rate (APR) %</Label>
              <Input required type="number" step="0.01" value={apr} onChange={e => setApr(e.target.value)} placeholder="e.g. 29.99" />
            </div>
            <div className="space-y-2">
              <Label>Upfront or Origination Fees ($)</Label>
              <Input required type="number" step="0.01" value={fees} onChange={e => setFees(e.target.value)} placeholder="e.g. 150" />
            </div>
            <div className="space-y-2">
              <Label>Loan Term (Months)</Label>
              <Input required type="number" value={term} onChange={e => setTerm(e.target.value)} placeholder="e.g. 12" />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full bg-[#1B2A4A] text-white hover:bg-[#1B2A4A]/90">
              Analyze Offer
            </Button>
          </CardFooter>
        </form>
      </Card>

      <div>
        {result === null ? (
          <Card className="border-border/50 shadow-sm h-full flex items-center justify-center bg-muted/20">
            <CardContent className="text-center py-12 text-muted-foreground">
              <ShieldCheck className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Enter loan details to see your safety analysis.</p>
            </CardContent>
          </Card>
        ) : result === "predatory" ? (
          <Card className="border-[#C4714F] shadow-sm h-full bg-[#C4714F]/5">
            <CardHeader>
              <div className="flex items-center gap-3 text-[#C4714F] mb-2">
                <ShieldAlert className="h-8 w-8" />
                <CardTitle className="text-2xl">Danger: Predatory Loan</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-[#1B2A4A]/80 leading-relaxed">
                This loan offer has an extremely high APR (&gt;36%) or excessive upfront fees. These types of loans are designed to trap you in a cycle of debt. 
              </p>
              <div className="space-y-2">
                <h4 className="font-medium text-[#1B2A4A]">Safer Alternatives:</h4>
                <ul className="list-disc pl-5 text-[#1B2A4A]/80 space-y-1">
                  <li>Look for a local Credit Union offering &quot;Payday Alternative Loans&quot; (PALs).</li>
                  <li>Ask your employer for a payroll advance.</li>
                  <li>Negotiate a payment plan with your current creditors.</li>
                </ul>
              </div>
              <Link href="/coach" className="inline-flex items-center text-[#1B2A4A] font-medium hover:underline mt-4">
                Ask the Coach for help finding alternatives <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        ) : result === "warning" ? (
          <Card className="border-[#C8873A] shadow-sm h-full bg-[#C8873A]/5">
            <CardHeader>
              <div className="flex items-center gap-3 text-[#C8873A] mb-2">
                <ShieldAlert className="h-8 w-8" />
                <CardTitle className="text-2xl">Warning: High Cost Loan</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-[#1B2A4A]/80 leading-relaxed">
                This loan is very expensive. While it might not technically be a &quot;payday loan,&quot; the interest rate will cost you a significant amount over time. 
              </p>
              <p className="text-[#1B2A4A]/80 leading-relaxed">
                If you must take this loan, try to pay it off as quickly as possible, well before the term ends, to avoid heavy interest charges.
              </p>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-[#6B8F71] shadow-sm h-full bg-[#6B8F71]/5">
            <CardHeader>
              <div className="flex items-center gap-3 text-[#6B8F71] mb-2">
                <ShieldCheck className="h-8 w-8" />
                <CardTitle className="text-2xl">Looks Safe</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-[#1B2A4A]/80 leading-relaxed">
                This loan falls within reasonable market rates. 
              </p>
              <p className="text-[#1B2A4A]/80 leading-relaxed">
                Before you sign, make sure the monthly payment comfortably fits into your budget using the Debt Tracker.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
