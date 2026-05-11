import { Debt } from "@prisma/client"

export type PayoffStrategy = "avalanche" | "snowball"

export interface PayoffMonth {
  month: number
  totalPaid: number
  totalInterest: number
  remainingBalance: number
  debtsPaidOff: string[]
  debtBalances: Record<string, number>
}

export interface PayoffResult {
  monthsToPayoff: number
  totalInterestPaid: number
  schedule: PayoffMonth[]
}

export function calculatePayoff(
  debts: Debt[],
  strategy: PayoffStrategy,
  extraPayment: number
): PayoffResult {
  // Clone debts so we don't mutate the originals
  let currentDebts = debts.map(d => ({ ...d }))
  
  let totalInterestPaid = 0
  let monthsToPayoff = 0
  const schedule: PayoffMonth[] = []
  
  // Sort for order of extra payments
  if (strategy === "avalanche") {
    // Highest interest rate first
    currentDebts.sort((a, b) => b.interestRate - a.interestRate)
  } else {
    // Smallest balance first
    currentDebts.sort((a, b) => a.balance - b.balance)
  }

  while (currentDebts.length > 0 && monthsToPayoff < 360) { // Max 30 years to prevent infinite loops
    monthsToPayoff++
    let monthInterest = 0
    let monthPaid = 0
    let availableExtra = extraPayment
    const newlyPaidOff: string[] = []

    // 1. Pay minimums and calculate interest for all debts
    for (let i = 0; i < currentDebts.length; i++) {
      const debt = currentDebts[i]
      const monthlyInterestRate = (debt.interestRate / 100) / 12
      const interestForMonth = debt.balance * monthlyInterestRate
      
      monthInterest += interestForMonth
      totalInterestPaid += interestForMonth
      
      // Add interest to balance
      debt.balance += interestForMonth
      
      // Determine minimum payment (must cover interest at least in a real scenario, but we'll use the defined min payment or balance if smaller)
      const payment = Math.min(debt.minimumPayment, debt.balance)
      
      debt.balance -= payment
      monthPaid += payment
      
      // If a debt's minimum payment clears it, any excess from minimum payment isn't strictly added to availableExtra in this simple model,
      // but in real life it frees up cash flow. We will add the freed up minimum payment to extraPayment next month implicitly if we assume fixed total monthly budget.
      // For simplicity, availableExtra is a flat additional amount per month.
    }

    // 2. Apply extra payments to the target debt
    for (let i = 0; i < currentDebts.length; i++) {
      const debt = currentDebts[i]
      if (availableExtra > 0 && debt.balance > 0) {
        const extraToApply = Math.min(availableExtra, debt.balance)
        debt.balance -= extraToApply
        availableExtra -= extraToApply
        monthPaid += extraToApply
      }
    }

    // 3. Track paid off debts and remaining balances
    const balances: Record<string, number> = {}
    const remainingDebts = []
    
    for (const debt of currentDebts) {
      if (debt.balance <= 0.01) { // Floating point safety
        newlyPaidOff.push(debt.name)
      } else {
        remainingDebts.push(debt)
        balances[debt.id] = debt.balance
      }
    }

    currentDebts = remainingDebts

    schedule.push({
      month: monthsToPayoff,
      totalPaid: monthPaid,
      totalInterest: monthInterest,
      remainingBalance: currentDebts.reduce((sum, d) => sum + d.balance, 0),
      debtsPaidOff: newlyPaidOff,
      debtBalances: balances
    })
  }

  return {
    monthsToPayoff,
    totalInterestPaid,
    schedule
  }
}
