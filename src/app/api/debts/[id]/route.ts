import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const debt = await prisma.debt.findUnique({
      where: { id: params.id }
    })

    if (!debt || debt.userId !== session.user.id) {
      return new NextResponse("Not Found", { status: 404 })
    }

    await prisma.debt.delete({
      where: { id: params.id }
    })

    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error("DELETE_DEBT_ERROR", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await request.json()
    const { name, type, balance, interestRate, minimumPayment, dueDate } = body

    const debt = await prisma.debt.findUnique({
      where: { id: params.id }
    })

    if (!debt || debt.userId !== session.user.id) {
      return new NextResponse("Not Found", { status: 404 })
    }

    const updatedDebt = await prisma.debt.update({
      where: { id: params.id },
      data: {
        name: name !== undefined ? name : debt.name,
        type: type !== undefined ? type : debt.type,
        balance: balance !== undefined ? parseFloat(balance) : debt.balance,
        interestRate: interestRate !== undefined ? parseFloat(interestRate) : debt.interestRate,
        minimumPayment: minimumPayment !== undefined ? parseFloat(minimumPayment) : debt.minimumPayment,
        dueDate: dueDate !== undefined ? parseInt(dueDate) : debt.dueDate,
      }
    })

    return NextResponse.json(updatedDebt)
  } catch (error) {
    console.error("PUT_DEBT_ERROR", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}
