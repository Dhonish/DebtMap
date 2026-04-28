import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, MessageSquare, TrendingUp, Calendar, AlertCircle } from "lucide-react"
import Link from "next/link"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  const firstName = session.user?.name?.split(" ")[0] || "Friend"

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-medium tracking-tight text-[#1B2A4A]">
          Hi, {session.user?.isAnonymous ? "Friend" : firstName}.
        </h1>
        <p className="mt-2 text-[#1B2A4A]/70">
          Here is your financial snapshot. You&apos;re doing great.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Debt Snapshot Card */}
        <Card className="md:col-span-2 bg-[#1B2A4A] text-white border-none">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-white/90">Total Debt Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div>
                <p className="text-5xl font-semibold tracking-tight">$0.00</p>
                <div className="flex items-center gap-2 mt-2 text-white/70 text-sm">
                  <TrendingUp className="h-4 w-4" />
                  <span>+$0.00 in interest this month</span>
                </div>
              </div>
              <div className="space-y-1 text-sm text-white/80">
                <div className="flex justify-between gap-8">
                  <span>Monthly Minimum:</span>
                  <span className="font-medium text-white">$0.00</span>
                </div>
                <div className="flex justify-between gap-8">
                  <span>Est. Payoff:</span>
                  <span className="font-medium text-white">Add debts to calculate</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions Card */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-[#1B2A4A]">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Link href="/debts" className="w-full">
              <Button variant="outline" className="w-full justify-start border-[#1B2A4A]/10 hover:bg-[#1B2A4A]/5">
                <Plus className="mr-2 h-4 w-4 text-[#6B8F71]" />
                Add a Debt
              </Button>
            </Link>
            <Link href="/coach" className="w-full">
              <Button variant="outline" className="w-full justify-start border-[#1B2A4A]/10 hover:bg-[#1B2A4A]/5">
                <MessageSquare className="mr-2 h-4 w-4 text-[#C8873A]" />
                Ask the Coach
              </Button>
            </Link>
            <Link href="/simulator" className="w-full">
              <Button variant="outline" className="w-full justify-start border-[#1B2A4A]/10 hover:bg-[#1B2A4A]/5">
                <TrendingUp className="mr-2 h-4 w-4 text-[#C4714F]" />
                Run a Scenario
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Activity / Reminders */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-[#1B2A4A]">Upcoming Dates</CardTitle>
            <CardDescription>Your payment schedule for this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Calendar className="h-10 w-10 text-muted-foreground/50 mb-3" />
              <p className="text-muted-foreground text-sm">
                No upcoming dates. Add a debt to see your schedule.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Progress Ring / Streak placeholder */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-[#1B2A4A]">Your Progress</CardTitle>
            <CardDescription>Stay consistent. Every bit helps.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-6 gap-4">
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-8 border-muted">
              <span className="text-2xl font-bold text-muted-foreground">0%</span>
            </div>
            <p className="text-sm text-center text-muted-foreground max-w-[200px]">
              Add your first debt to start tracking your progress to zero.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
