import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { StoriesClient } from "./StoriesClient"

export default async function StoriesPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  // Only fetch approved stories
  const stories = await prisma.story.findMany({
    where: {
      approved: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  })

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-medium tracking-tight text-[#1B2A4A]">Community Stories</h1>
        <p className="mt-2 text-[#1B2A4A]/70">
          Real stories from people who have been exactly where you are right now.
        </p>
      </div>

      <StoriesClient initialStories={stories} />
    </div>
  )
}
