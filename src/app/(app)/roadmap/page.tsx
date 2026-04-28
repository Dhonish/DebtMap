import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { RoadmapClient } from "./RoadmapClient"

export default async function RoadmapPage() {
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
        <h1 className="text-3xl font-medium tracking-tight text-[#1B2A4A]">Payoff Roadmap</h1>
        <p className="mt-2 text-[#1B2A4A]/70">
          Compare payoff strategies and see exactly when you&apos;ll be debt-free.
        </p>
      </div>

      <RoadmapClient debts={debts} />
    </div>
  )
}
