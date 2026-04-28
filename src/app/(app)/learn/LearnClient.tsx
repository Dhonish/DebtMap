"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Circle, BookOpen } from "lucide-react"

const GUIDES = [
  {
    slug: "credit-scores-explained",
    title: "Credit Scores Explained",
    level: "Beginner",
    content: "A credit score is a number between 300 and 850 that depicts a consumer's creditworthiness. The higher the score, the better a borrower looks to potential lenders. A credit score is based on credit history: number of open accounts, total levels of debt, and repayment history, and other factors."
  },
  {
    slug: "how-student-loans-work",
    title: "How Student Loans Actually Work",
    level: "Beginner",
    content: "Student loans are money you borrow to pay for college that you have to pay back with interest. Federal student loans are funded by the government, while private student loans are made by a lender such as a bank or credit union. Federal loans generally have more flexible repayment options."
  },
  {
    slug: "what-happens-if-you-default",
    title: "What Happens If You Default",
    level: "Intermediate",
    content: "Defaulting means you failed to make your payments on your student loan as scheduled according to the terms of your promissory note, the binding legal document you signed at the time you took out your loan. Consequences can include wage garnishment, tax refund withholding, and damage to your credit score."
  },
  {
    slug: "taxes-for-first-timers",
    title: "Taxes for First-Timers",
    level: "Beginner",
    content: "Taxes are mandatory contributions levied on individuals or corporations by a government entity. You have to file taxes if you earn over a certain amount of income. The deadline is usually April 15. You might get a refund if you overpaid throughout the year."
  },
  {
    slug: "how-to-open-a-bank-account",
    title: "How to Open a Bank Account Safely",
    level: "Beginner",
    content: "Opening a bank account is simple. You need a government-issued ID, your Social Security Number or ITIN, and sometimes an initial deposit. Look for accounts with no monthly maintenance fees and no overdraft fees. Credit unions often have better terms than big banks."
  },
  {
    slug: "predatory-loans-how-to-spot",
    title: "Predatory Loans: How to Spot Them",
    level: "Intermediate",
    content: "Predatory lending is any lending practice that imposes unfair or abusive loan terms on a borrower. Look out for extremely high interest rates (over 36%), hidden fees, pressure to rush the paperwork, and lenders who don't care about your ability to repay."
  }
]

export function LearnClient({ completedSlugs }: { completedSlugs: string[] }) {
  const [completed, setCompleted] = useState<Set<string>>(new Set(completedSlugs))
  const [activeGuide, setActiveGuide] = useState<typeof GUIDES[0] | null>(null)

  const toggleComplete = async (slug: string) => {
    const newSet = new Set(completed)
    if (newSet.has(slug)) {
      newSet.delete(slug)
    } else {
      newSet.add(slug)
    }
    setCompleted(newSet)

    try {
      await fetch("/api/learn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guideSlug: slug })
      })
    } catch (error) {
      console.error(error)
      // revert on error
      const reverted = new Set(completed)
      setCompleted(reverted)
    }
  }

  const progressPercentage = Math.round((completed.size / GUIDES.length) * 100)

  return (
    <div className="space-y-8">
      {/* Progress Tracker */}
      <Card className="border-border/50 shadow-sm bg-[#1B2A4A] text-white border-none">
        <CardContent className="py-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-white/90">Your Learning Progress</h2>
            <span className="text-xl font-bold">{completed.size} / {GUIDES.length}</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2.5">
            <div className="bg-[#6B8F71] h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
          </div>
          <p className="mt-4 text-sm text-white/70">
            {progressPercentage === 100 ? "Amazing! You've completed all the guides." : "Keep going! Financial literacy is a superpower."}
          </p>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Guide List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="font-medium text-[#1B2A4A] mb-4 text-lg">Topics</h3>
          {GUIDES.map(guide => {
            const isCompleted = completed.has(guide.slug)
            const isActive = activeGuide?.slug === guide.slug

            return (
              <button
                key={guide.slug}
                onClick={() => setActiveGuide(guide)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3
                  ${isActive ? 'border-[#1B2A4A] bg-[#1B2A4A]/5 ring-1 ring-[#1B2A4A]' : 'border-border/50 bg-white hover:border-[#1B2A4A]/30'}
                `}
              >
                <div className="mt-0.5">
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-[#6B8F71]" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground/30" />
                  )}
                </div>
                <div>
                  <h4 className={`font-medium ${isActive ? 'text-[#1B2A4A]' : 'text-[#1B2A4A]/80'}`}>
                    {guide.title}
                  </h4>
                  <span className={`text-xs mt-1 inline-block px-2 py-0.5 rounded-full ${
                    guide.level === 'Beginner' ? 'bg-[#6B8F71]/10 text-[#6B8F71]' : 'bg-[#C8873A]/10 text-[#C8873A]'
                  }`}>
                    {guide.level}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Guide Content Reader */}
        <div className="lg:col-span-2">
          {activeGuide ? (
            <Card className="border-border/50 shadow-sm h-full flex flex-col">
              <CardHeader className="pb-4 border-b border-border/50">
                <div className="flex justify-between items-start">
                  <div>
                    <span className={`text-xs mb-3 inline-block px-2 py-1 rounded-full ${
                      activeGuide.level === 'Beginner' ? 'bg-[#6B8F71]/10 text-[#6B8F71]' : 'bg-[#C8873A]/10 text-[#C8873A]'
                    }`}>
                      {activeGuide.level}
                    </span>
                    <CardTitle className="text-2xl text-[#1B2A4A] leading-tight">
                      {activeGuide.title}
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6 flex-1">
                <div className="prose prose-slate max-w-none text-[#1B2A4A]/80 leading-relaxed space-y-4">
                  <p>{activeGuide.content}</p>
                  <p className="p-4 bg-muted/50 rounded-lg italic text-sm mt-8 border-l-4 border-[#1B2A4A]/20">
                    This is a short-form guide designed for quick comprehension. Always consult a certified professional for personalized financial advice.
                  </p>
                </div>
              </CardContent>
              <CardFooter className="pt-4 border-t border-border/50 flex justify-between items-center bg-muted/10 rounded-b-xl">
                <span className="text-sm text-muted-foreground">
                  Did you finish reading this?
                </span>
                <Button 
                  variant={completed.has(activeGuide.slug) ? "outline" : "default"}
                  onClick={() => toggleComplete(activeGuide.slug)}
                  className={completed.has(activeGuide.slug) ? "text-[#6B8F71] border-[#6B8F71]/30 hover:bg-[#6B8F71]/5" : "bg-[#1B2A4A] text-white hover:bg-[#1B2A4A]/90"}
                >
                  {completed.has(activeGuide.slug) ? (
                    <><CheckCircle2 className="mr-2 h-4 w-4" /> Marked as Read</>
                  ) : (
                    "Mark as Read"
                  )}
                </Button>
              </CardFooter>
            </Card>
          ) : (
            <Card className="border-dashed border-2 border-border/50 shadow-none h-full flex flex-col items-center justify-center bg-transparent py-24">
              <BookOpen className="h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="text-[#1B2A4A] font-medium">Select a guide to start reading</p>
              <p className="text-sm text-muted-foreground max-w-sm text-center mt-2">
                Our guides are short, jargon-free, and designed specifically for first-time navigators of the financial system.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
