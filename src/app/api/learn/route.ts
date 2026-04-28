import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const { guideSlug } = await request.json()

    if (!guideSlug) {
      return new NextResponse("Missing guide slug", { status: 400 })
    }

    const existing = await prisma.guideProgress.findUnique({
      where: {
        userId_guideSlug: {
          userId: session.user.id,
          guideSlug
        }
      }
    })

    if (existing) {
      // Toggle off
      await prisma.guideProgress.delete({
        where: { id: existing.id }
      })
      return NextResponse.json({ status: "removed" })
    } else {
      // Toggle on
      await prisma.guideProgress.create({
        data: {
          userId: session.user.id,
          guideSlug
        }
      })
      return NextResponse.json({ status: "added" })
    }
  } catch (error) {
    console.error("LEARN_ERROR", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}
