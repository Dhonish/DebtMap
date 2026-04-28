"use client"

import { useState, useMemo } from "react"
import { Debt } from "@prisma/client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { calculatePayoff } from "@/lib/payoffCalculator"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { AlertTriangle, Briefcase, Plus, ArrowRightLeft } from "lucide-react"

type ScenarioType = "baseline" | "miss_payment" | "consolidate" | "raise" | "new_debt"

interface ScenarioOption {
  id: ScenarioType
  title: string
  description: string
  icon: React.ReactNode
}

const SCENARIOS: ScenarioOption[] = [
  {
    id: "miss_payment",
    title: "Miss a payment",
    description: "What happens if you can't make the minimums this month?",
    icon: <AlertTriangle className="h-5 w-5 text-[#C4714F]" />
  },
  {
    id: "consolidate",
    title: "Consolidate loans",
    description: "Combine debts into one 10% APR loan.",
    icon: <ArrowRightLeft className="h-5 w-5 text-[#1B2A4A]" />
  },
  {
    id: "raise",
    title: "Get a 10% raise",
    description: "Apply $300 extra monthly from a new raise.",
    icon: <Briefcase className="h-5 w-5 text-[#6B8F71]" />
  },
  {
    id: "new_debt",
    title: "Take on new debt",
    description: "Add a $5,000 car loan at 8% APR.",
    icon: <Plus className="h-5 w-5 text-[#C8873A]" />
  }
]

export function SimulatorClient({ debts }: { debts: Debt[] }) {
  const [activeScenario, setActiveScenario] = useState<ScenarioType | null>(null)

  const baselineResult = useMemo(() => calculatePayoff(debts, "avalanche", 0), [debts])

  const simulatedResult = useMemo(() => {
    if (!activeScenario || activeScenario === "baseline") return baselineResult

    let simulatedDebts = debts.map(d => ({ ...d }))
    let extraPayment = 0

    if (activeScenario === "miss_payment") {
      // Add a late fee and don't reduce balance for month 1, add 1 month of interest
      simulatedDebts = simulatedDebts.map(d => ({
        ...d,
        balance: d.balance + 35 + (d.balance * ((d.interestRate / 100) / 12))
      }))
    } else if (activeScenario === "consolidate") {
      // Consolidate everything into one 10% loan, 5 year term minimum payment approx
      const totalBal = simulatedDebts.reduce((sum, d) => sum + d.balance, 0)
      simulatedDebts = [{
        id: "consolidated",
        userId: "sim",
        name: "Consolidated Loan",
        type: "personal_loan",
        balance: totalBal,
        interestRate: 10,
        minimumPayment: totalBal * 0.0212, // approx 5 yr
        dueDate: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      }]
    } else if (activeScenario === "raise") {
      extraPayment = 300
    } else if (activeScenario === "new_debt") {
      simulatedDebts.push({
        id: "new_car",
        userId: "sim",
        name: "New Car Loan",
        type: "personal_loan",
        balance: 5000,
        interestRate: 8,
        minimumPayment: 150,
        dueDate: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      })
    }

    return calculatePayoff(simulatedDebts, "avalanche", extraPayment)
  }, [debts, activeScenario, baselineResult])

  const chartData = useMemo(() => {
    const data = []
    const maxMonths = Math.max(baselineResult.monthsToPayoff, simulatedResult.monthsToPayoff)
    
    for (let i = 0; i < maxMonths; i++) {
      data.push({
        month: `Month ${i+1}`,
        baseline: i < baselineResult.schedule.length ? Math.round(baselineResult.schedule[i].remainingBalance) : 0,
        simulated: i < simulatedResult.schedule.length ? Math.round(simulatedResult.schedule[i].remainingBalance) : 0
      })
    }
    return data
  }, [baselineResult, simulatedResult])

  if (debts.length === 0) {
    return (
      <Card className="border-border/50 shadow-sm">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-lg font-medium text-[#1B2A4A]">No debts added yet</p>
          <p className="text-muted-foreground max-w-md mt-2">
            Add your debts in the Debt Tracker to run scenarios.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {SCENARIOS.map(scenario => (
          <Card 
            key={scenario.id} 
            className={`cursor-pointer transition-all ${activeScenario === scenario.id ? 'ring-2 ring-primary border-primary bg-primary/5' : 'border-border/50 hover:border-primary/50'}`}
            onClick={() => setActiveScenario(activeScenario === scenario.id ? null : scenario.id)}
          >
            <CardHeader className="pb-2">
              <div className="mb-2 p-2 w-fit rounded-lg bg-white border border-border/50 shadow-sm">
                {scenario.icon}
              </div>
              <CardTitle className="text-base text-[#1B2A4A]">{scenario.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{scenario.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {activeScenario && (
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-[#1B2A4A]">
              Impact: {SCENARIOS.find(s => s.id === activeScenario)?.title}
            </CardTitle>
            <CardDescription>Comparing your current path to this scenario</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-muted/30 p-4 rounded-xl border border-border/50">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Current Payoff Time</p>
                <p className="font-medium text-[#1B2A4A]">{baselineResult.monthsToPayoff} months</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">New Payoff Time</p>
                <p className={`font-medium ${simulatedResult.monthsToPayoff > baselineResult.monthsToPayoff ? 'text-[#C4714F]' : 'text-[#6B8F71]'}`}>
                  {simulatedResult.monthsToPayoff} months
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Current Total Interest</p>
                <p className="font-medium text-[#1B2A4A]">${Math.round(baselineResult.totalInterestPaid).toLocaleString()}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">New Total Interest</p>
                <p className={`font-medium ${simulatedResult.totalInterestPaid > baselineResult.totalInterestPaid ? 'text-[#C4714F]' : 'text-[#6B8F71]'}`}>
                  ${Math.round(simulatedResult.totalInterestPaid).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="h-[400px] w-full">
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
                    formatter={(value: any, name: any) => [`$${Number(value).toLocaleString()}`, name === 'baseline' ? 'Current Path' : 'Simulated Path']}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Line 
                    type="monotone" 
                    dataKey="baseline" 
                    name="Current Path"
                    stroke="#9CA3AF" 
                    strokeWidth={2} 
                    dot={false}
                    strokeDasharray="5 5"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="simulated" 
                    name="Simulated Path"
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
      )}
    </div>
  )
}
