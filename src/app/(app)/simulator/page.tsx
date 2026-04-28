import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { SimulatorClient } from "./SimulatorClient"

export default async function SimulatorPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  const debts = await prisma.debt.findMany({
    where: {
      userId: session.user.id
    }
  })

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-medium tracking-tight text-[#1B2A4A]">Scenario Simulator</h1>
        <p className="mt-2 text-[#1B2A4A]/70">
          See how different life events or financial choices will impact your journey to becoming debt-free.
        </p>
      </div>

      <SimulatorClient debts={debts} />
    </div>
  )
}
