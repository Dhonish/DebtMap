import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { SettingsClient } from "./SettingsClient"

export default async function SettingsPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      isAnonymous: true,
      createdAt: true
    }
  })

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="flex flex-col gap-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-medium tracking-tight text-[#1B2A4A]">Settings</h1>
        <p className="mt-2 text-[#1B2A4A]/70">
          Manage your account and preferences.
        </p>
      </div>

      <SettingsClient user={user} />
    </div>
  )
}
