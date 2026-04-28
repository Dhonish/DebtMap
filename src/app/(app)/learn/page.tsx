import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { LearnClient } from "./LearnClient"

export default async function LearnPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  const completedGuides = await prisma.guideProgress.findMany({
    where: {
      userId: session.user.id
    }
  })

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-medium tracking-tight text-[#1B2A4A]">Learn Hub</h1>
        <p className="mt-2 text-[#1B2A4A]/70">
          Plain English guides to help you understand the financial system.
        </p>
      </div>

      <LearnClient completedSlugs={completedGuides.map(g => g.guideSlug)} />
    </div>
  )
}
