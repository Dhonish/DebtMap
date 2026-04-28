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

    const { content, debtType, incomeRange, timeToPayoff } = await request.json()

    if (!content || !debtType || !incomeRange || !timeToPayoff) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    const story = await prisma.story.create({
      data: {
        userId: session.user.id,
        content,
        debtType,
        incomeRange,
        timeToPayoff,
        approved: true // Auto-approve for the MVP/demo
      }
    })

    return NextResponse.json(story)
  } catch (error) {
    console.error("POST_STORY_ERROR", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}
