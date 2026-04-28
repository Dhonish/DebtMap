import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

const MOCK_RESPONSES = [
  "That's a great question. Basically, APR is the true cost of borrowing money for a year. It includes the interest rate plus any fees. If you have a card with 20% APR and carry a $100 balance for a year, it'll cost you roughly $20. Does that make sense, or would you like me to explain how it's calculated monthly?",
  "Building credit is like building trust with a bank. The easiest way to start is by getting a secured credit card, using it for small things like groceries, and paying it off completely every single month. Would you like to know how long it usually takes to see a good score?",
  "It's a tough choice, but generally, if your debt has an interest rate higher than 6-7% (like credit cards), you should prioritize paying that off first. The interest you pay will eat up any savings you make. But always keep a small emergency fund first! What's the interest rate on your current debt?",
  "I hear you, and it can feel overwhelming. Let's take it one step at a time. Have you tried looking into the Avalanche or Snowball methods? Both are great ways to tackle this.",
  "I don't have the exact math for that specific scenario without knowing your exact balances, but generally consolidating can lower your monthly payment by stretching out the term, though you might pay more overall. Have you checked out our Scenario Simulator tool?"
]

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const { message } = await request.json()

    // Mock an AI delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Pick a random mock response (in production this calls OpenAI GPT-4o)
    const reply = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)]

    // We could save it to DB here if we wanted to preserve history
    // await prisma.chatMessage.create(...)

    return NextResponse.json({ reply })
  } catch (error) {
    console.error("COACH_ERROR", error)
    return new NextResponse("Internal Error", { status: 500 })
  }
}
