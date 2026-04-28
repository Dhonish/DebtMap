import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/layout/Navbar"
import { ArrowRight, Compass, ShieldCheck, Sparkles } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative px-4 pt-24 pb-32 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          {/* Subtle noise texture background overlay could be added here */}
          <div className="mx-auto max-w-3xl">
            <h1 className="text-5xl font-medium tracking-tight text-[#1B2A4A] sm:text-7xl mb-6">
              Finally understand your money.
            </h1>
            <p className="mt-6 text-xl text-[#1B2A4A]/80 leading-relaxed max-w-2xl mx-auto">
              Built for first-generation college students and immigrants. No confusing jargon, no predatory offers — just human guidance to help you navigate debt and build a secure financial future.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="rounded-full bg-[#1B2A4A] text-[#FAF8F5] hover:bg-[#1B2A4A]/90 px-8 h-14 text-base font-medium shadow-sm">
                  Start for free — no signup needed
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-white border-y border-[#1B2A4A]/5">
          <div className="container px-4 mx-auto max-w-6xl">
            <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
              <div className="flex flex-col items-start">
                <div className="p-3 bg-[#6B8F71]/10 text-[#6B8F71] rounded-lg mb-5">
                  <Compass className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-medium text-[#1B2A4A] mb-3">Clear Payoff Roadmaps</h3>
                <p className="text-[#1B2A4A]/70 leading-relaxed">
                  Compare Snowball and Avalanche methods instantly. See exactly when you&apos;ll be debt-free down to the month.
                </p>
              </div>
              
              <div className="flex flex-col items-start">
                <div className="p-3 bg-[#C8873A]/10 text-[#C8873A] rounded-lg mb-5">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-medium text-[#1B2A4A] mb-3">Predatory Loan Alerts</h3>
                <p className="text-[#1B2A4A]/70 leading-relaxed">
                  Enter any loan offer before you sign. We&apos;ll flag dangerous terms and suggest safer community alternatives.
                </p>
              </div>

              <div className="flex flex-col items-start">
                <div className="p-3 bg-[#C4714F]/10 text-[#C4714F] rounded-lg mb-5">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-medium text-[#1B2A4A] mb-3">Empathetic AI Coach</h3>
                <p className="text-[#1B2A4A]/70 leading-relaxed">
                  Ask any financial question without judgment. Get plain-English answers tailored to your specific situation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Strip */}
        <section className="py-24 bg-[#F2EFE9]">
          <div className="container px-4 mx-auto max-w-5xl text-center">
            <h2 className="text-2xl font-medium text-[#1B2A4A] mb-12">Stories from our community</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#1B2A4A]/5">
                <p className="text-lg text-[#1B2A4A]/80 italic mb-6">
                  &quot;I didn&apos;t even know what APR meant when I got my first credit card. DebtMap broke it down like a friend would, without making me feel stupid. I paid off $4,000 this year.&quot;
                </p>
                <p className="font-medium text-[#1B2A4A]">— Maria, first-generation graduate</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#1B2A4A]/5">
                <p className="text-lg text-[#1B2A4A]/80 italic mb-6">
                  &quot;The scenario simulator showed me exactly what would happen if I consolidated my student loans. Seeing the timeline visually gave me so much peace of mind.&quot;
                </p>
                <p className="font-medium text-[#1B2A4A]">— David, paid off $18k in 3 years</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="bg-[#1B2A4A] text-white py-12">
        <div className="container mx-auto px-4 text-center text-sm text-white/60">
          <p>DebtMap is built to help. No tricks, just math and human guidance.</p>
          <p className="mt-2">© {new Date().getFullYear()} DebtMap.</p>
        </div>
      </footer>
    </div>
  )
}
