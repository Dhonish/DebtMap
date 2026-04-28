# DebtMap 🧭

> **Finally understand your money.**
> A financial navigator built specifically for first-generation college students and immigrants who have little to no financial literacy support.

DebtMap is a full-stack web application designed to feel like a knowledgeable, empathetic friend. It eschews the cold, clinical look of traditional fintech dashboards and the robotic feel of AI tools in favor of a warm, human, and trustworthy experience. 

## 🎨 Design Philosophy & Tone

If you are contributing to this project, please adhere to our core design principles:
* **Visuals:** Warm off-whites (`#FAF8F5`), deep navy (`#1B2A4A`), and muted sage green (`#6B8F71`). No neon, no glassmorphism, no overly rounded "AI" bubbles. Spacing should feel editorial.
* **Typography:** Clean but not sterile (Inter or Instrument Sans).
* **Tone:** Empathetic, jargon-free, and straightforward. Never use words like "leverage" or "optimize." Use accessible language like "pay off," "figure out," and "plan."
* **UX:** Error messages should be human ("Something went wrong — try again in a second"). Empty states should be encouraging.

## 🛠️ Tech Stack

**Frontend**
* [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
* [Tailwind CSS](https://tailwindcss.com/) (Custom palette config)
* [shadcn/ui](https://ui.shadcn.com/) (Restyled for warmth)
* [Framer Motion](https://www.framer.com/motion/) (Subtle, meaningful animations)
* [Recharts](https://recharts.org/) (Debt visualization)

**Backend & Data**
* [Node.js](https://nodejs.org/) with [Express](https://expressjs.com/)
* [PostgreSQL](https://www.postgresql.org/) (via [Prisma ORM](https://www.prisma.io/))
* [Redis](https://redis.io/) (Session caching & AI rate limiting)
* [NextAuth.js](https://next-auth.js.org/) (Email/Password, Google OAuth, Anonymous mode)

**AI Layer**
* OpenAI GPT-4o (Empathetic financial coach chatbot)

**Infrastructure**
* Docker & Docker Compose

## ✨ Key Features

1.  **Dashboard:** Personalized debt snapshot, progress rings, and a motivational streak tracker.
2.  **Debt Tracker:** Color-coded urgency mapping for various debt types (student, medical, payday).
3.  **Payoff Roadmap:** Interactive avalanche vs. snowball strategy comparisons and timelines.
4.  **Scenario Simulator:** "What if?" modeling for missed payments, consolidation, or income changes.
5.  **Financial Coach:** Plain-English, conversational AI assistant (iMessage style layout).
6.  **Learn Hub:** Bite-sized, beginner-friendly guides on financial fundamentals.
7.  **Alerts & Detector:** Analyzes loan offers and flags predatory terms with safer alternatives.
8.  **Community Stories:** Anonymous, relatable debt-payoff stories to inspire users.

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

* [Node.js](https://nodejs.org/en/download/) (v18 or higher)
* [Docker Desktop](https://www.docker.com/products/docker-desktop) (for PostgreSQL and Redis)
* [Git](https://git-scm.com/)

### 1. Clone the repository

```bash
git clone [https://github.com/your-username/DebtMap.git](https://github.com/your-username/DebtMap.git)
cd DebtMap
