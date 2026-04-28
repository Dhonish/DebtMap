import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { AlertsClient } from "./AlertsClient"

export default async function AlertsPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-medium tracking-tight text-[#1B2A4A]">Loan Safety Checker</h1>
        <p className="mt-2 text-[#1B2A4A]/70">
          Not sure if a loan offer is safe? Check it here before you sign anything.
        </p>
      </div>

      <AlertsClient />
    </div>
  )
}
