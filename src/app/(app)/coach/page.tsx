import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { CoachClient } from "./CoachClient"

export default async function CoachPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div>
        <h1 className="text-3xl font-medium tracking-tight text-[#1B2A4A]">Financial Coach</h1>
        <p className="mt-2 text-[#1B2A4A]/70 mb-6">
          Ask me anything. No judgment, just plain English answers.
        </p>
      </div>

      <div className="flex-1 overflow-hidden border border-border/50 rounded-2xl bg-white shadow-sm flex flex-col">
        <CoachClient isAnonymous={!!session.user.isAnonymous} />
      </div>
    </div>
  )
}
