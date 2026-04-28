import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const debts = await prisma.debt.findMany({
      where: {
        userId: session.user.id
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(debts)
  } catch (error) {
    console.error("GET_DEBTS_ERROR", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await request.json()
    const { name, type, balance, interestRate, minimumPayment, dueDate } = body

    if (!name || !type || balance === undefined || interestRate === undefined || minimumPayment === undefined || dueDate === undefined) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    const debt = await prisma.debt.create({
      data: {
        userId: session.user.id,
        name,
        type,
        balance: parseFloat(balance),
        interestRate: parseFloat(interestRate),
        minimumPayment: parseFloat(minimumPayment),
        dueDate: parseInt(dueDate)
      }
    })

    return NextResponse.json(debt)
  } catch (error) {
    console.error("POST_DEBT_ERROR", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}
