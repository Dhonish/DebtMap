"use client"

import { useState, useMemo } from "react"
import { Debt } from "@prisma/client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { calculatePayoff, PayoffStrategy } from "@/lib/payoffCalculator"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { AlertCircle, Calendar, DollarSign, TrendingDown } from "lucide-react"

export function RoadmapClient({ debts }: { debts: Debt[] }) {
  const [extraPayment, setExtraPayment] = useState<number>(0)
  const [strategy, setStrategy] = useState<PayoffStrategy>("avalanche")

  const totalMinimums = useMemo(() => debts.reduce((sum, d) => sum + d.minimumPayment, 0), [debts])
  const totalBalance = useMemo(() => debts.reduce((sum, d) => sum + d.balance, 0), [debts])

  const avalancheResult = useMemo(() => calculatePayoff(debts, "avalanche", extraPayment), [debts, extraPayment])
  const snowballResult = useMemo(() => calculatePayoff(debts, "snowball", extraPayment), [debts, extraPayment])

  const currentResult = strategy === "avalanche" ? avalancheResult : snowballResult

  const chartData = useMemo(() => {
    return currentResult.schedule.map(month => ({
      month: `Month ${month.month}`,
      balance: Math.round(month.remainingBalance),
      paidOff: month.debtsPaidOff.length > 0 ? month.debtsPaidOff.join(", ") : null
    }))
  }, [currentResult])

  if (debts.length === 0) {
    return (
      <Card className="border-border/50 shadow-sm">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <AlertCircle className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <p className="text-lg font-medium text-[#1B2A4A]">No debts added yet</p>
          <p className="text-muted-foreground max-w-md mt-2">
            Add your debts in the Debt Tracker to see your customized payoff roadmap and compare strategies.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-8">
      {/* Strategies Comparison */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className={`cursor-pointer transition-all ${strategy === 'avalanche' ? 'ring-2 ring-primary border-primary bg-primary/5' : 'border-border/50 hover:border-primary/50'}`}
              onClick={() => setStrategy("avalanche")}>
          <CardHeader>
            <CardTitle className="text-[#1B2A4A]">Avalanche Strategy</CardTitle>
            <CardDescription>Highest interest rate first</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4"/> Time to debt-free</span>
              <span className="font-medium text-[#1B2A4A]">{avalancheResult.monthsToPayoff} months</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground flex items-center gap-2"><DollarSign className="h-4 w-4"/> Total Interest</span>
              <span className="font-medium text-[#1B2A4A]">${Math.round(avalancheResult.totalInterestPaid).toLocaleString()}</span>
            </div>
            {avalancheResult.totalInterestPaid < snowballResult.totalInterestPaid && (
              <p className="text-xs text-[#6B8F71] font-medium mt-2 bg-[#6B8F71]/10 p-2 rounded-md inline-block">
                Saves ${Math.round(snowballResult.totalInterestPaid - avalancheResult.totalInterestPaid).toLocaleString()} in interest
              </p>
            )}
          </CardContent>
        </Card>

        <Card className={`cursor-pointer transition-all ${strategy === 'snowball' ? 'ring-2 ring-primary border-primary bg-primary/5' : 'border-border/50 hover:border-primary/50'}`}
              onClick={() => setStrategy("snowball")}>
          <CardHeader>
            <CardTitle className="text-[#1B2A4A]">Snowball Strategy</CardTitle>
            <CardDescription>Smallest balance first</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4"/> Time to debt-free</span>
              <span className="font-medium text-[#1B2A4A]">{snowballResult.monthsToPayoff} months</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground flex items-center gap-2"><DollarSign className="h-4 w-4"/> Total Interest</span>
              <span className="font-medium text-[#1B2A4A]">${Math.round(snowballResult.totalInterestPaid).toLocaleString()}</span>
            </div>
            {snowballResult.monthsToPayoff < avalancheResult.monthsToPayoff && (
              <p className="text-xs text-[#6B8F71] font-medium mt-2 bg-[#6B8F71]/10 p-2 rounded-md inline-block">
                Pays off {avalancheResult.monthsToPayoff - snowballResult.monthsToPayoff} months faster
              </p>
            )}
            {snowballResult.monthsToPayoff >= avalancheResult.monthsToPayoff && snowballResult.totalInterestPaid >= avalancheResult.totalInterestPaid && (
               <p className="text-xs text-muted-foreground mt-2 bg-muted p-2 rounded-md inline-block">
                 Better for psychological wins early on
               </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Interactive Simulator */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-[#1B2A4A] flex items-center gap-2">
            <TrendingDown className="h-5 w-5 text-[#6B8F71]" />
            Accelerate Your Payoff
          </CardTitle>
          <CardDescription>What if you paid a little extra each month?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm font-medium text-[#1B2A4A]">Extra Monthly Payment</span>
              <span className="text-sm font-medium bg-[#1B2A4A] text-white px-2 py-1 rounded-md">${extraPayment}</span>
            </div>
            <Slider
              defaultValue={[0]}
              max={2000}
              step={50}
              value={[extraPayment]}
              onValueChange={(vals) => setExtraPayment(Array.isArray(vals) ? vals[0] : vals)}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>$0</span>
              <span>$1,000</span>
              <span>$2,000+</span>
            </div>
          </div>

          <div className="h-[300px] w-full mt-8">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{fontSize: 12, fill: '#6B7280'}} axisLine={false} tickLine={false} />
                <YAxis 
                  tickFormatter={(val) => `$${val/1000}k`} 
                  tick={{fontSize: 12, fill: '#6B7280'}} 
                  axisLine={false} 
                  tickLine={false} 
                />
                <Tooltip 
                  formatter={(value: any) => [`$${Number(value).toLocaleString()}`, 'Remaining Balance']}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="balance" 
                  stroke="#1B2A4A" 
                  strokeWidth={3} 
                  dot={false}
                  activeDot={{ r: 6, fill: '#1B2A4A', stroke: '#fff', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
