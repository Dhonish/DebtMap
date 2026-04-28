import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  // Export Data as CSV
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const debts = await prisma.debt.findMany({
      where: { userId: session.user.id }
    })

    const csvHeader = "Name,Type,Balance,Interest Rate,Minimum Payment,Due Date\n"
    const csvRows = debts.map(d => 
      `"${d.name}","${d.type}",${d.balance},${d.interestRate},${d.minimumPayment},${d.dueDate}`
    ).join("\n")

    return new NextResponse(csvHeader + csvRows, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": 'attachment; filename="debtmap_export.csv"'
      }
    })
  } catch (error) {
    console.error("EXPORT_ERROR", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}

export async function DELETE() {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    await prisma.user.delete({
      where: { id: session.user.id }
    })

    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error("DELETE_ACCOUNT_ERROR", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}
