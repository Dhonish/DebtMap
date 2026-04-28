import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { DebtTrackerClient } from "./DebtTrackerClient"

export default async function DebtsPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  const debts = await prisma.debt.findMany({
    where: {
      userId: session.user.id
    },
    orderBy: {
      createdAt: 'desc'
    }
  })

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-medium tracking-tight text-[#1B2A4A]">Debt Tracker</h1>
        <p className="mt-2 text-[#1B2A4A]/70">
          Manage all your debts in one place. Add new accounts, update balances, and track your interest rates.
        </p>
      </div>

      <DebtTrackerClient initialDebts={debts} />
    </div>
  )
}
