"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowUp, User, Sparkles } from "lucide-react"
import Link from "next/link"

interface Message {
  id: string
  role: "user" | "coach"
  content: string
}

const SUGGESTIONS = [
  "What is APR?",
  "How do I build credit?",
  "Should I pay off debt or save first?"
]

export function CoachClient({ isAnonymous }: { isAnonymous: boolean }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "coach",
      content: "Hi there. I'm your financial coach. What's on your mind today? No question is too basic."
    }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [messageCount, setMessageCount] = useState(0)
  
  const endOfMessagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = async (content: string) => {
    if (!content.trim() || isLoading) return
    
    // Check limit for anonymous users
    if (isAnonymous && messageCount >= 5) {
      return // Soft block hit
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content.trim()
    }

    setMessages(prev => [...prev, newMessage])
    setInput("")
    setIsLoading(true)
    setMessageCount(prev => prev + 1)

    try {
      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content })
      })

      if (res.ok) {
        const data = await res.json()
        setMessages(prev => [
          ...prev, 
          { id: (Date.now() + 1).toString(), role: "coach", content: data.reply }
        ])
      }
    } catch (error) {
      setMessages(prev => [
        ...prev, 
        { id: (Date.now() + 1).toString(), role: "coach", content: "Sorry, I'm having trouble connecting right now. Can we try again in a bit?" }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const showSignUpNudge = isAnonymous && messageCount >= 5

  return (
    <div className="flex flex-col h-full bg-[#FAF8F5]/30">
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`flex items-end gap-2 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                msg.role === "user" ? "bg-[#1B2A4A]/10 text-[#1B2A4A]" : "bg-[#6B8F71]/20 text-[#6B8F71]"
              }`}>
                {msg.role === "user" ? <User className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
              </div>
              <div className={`px-4 py-3 rounded-2xl ${
                msg.role === "user" 
                  ? "bg-[#1B2A4A] text-white rounded-br-sm" 
                  : "bg-white border border-border/50 text-[#1B2A4A] shadow-sm rounded-bl-sm"
              }`}>
                <p className="text-[15px] leading-relaxed">{msg.content}</p>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-end gap-2 max-w-[80%]">
              <div className="flex-shrink-0 h-8 w-8 rounded-full bg-[#6B8F71]/20 text-[#6B8F71] flex items-center justify-center">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-white border border-border/50 shadow-sm rounded-bl-sm flex items-center gap-1">
                <div className="h-2 w-2 bg-muted-foreground/30 rounded-full animate-bounce" />
                <div className="h-2 w-2 bg-muted-foreground/30 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                <div className="h-2 w-2 bg-muted-foreground/30 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={endOfMessagesRef} />
      </div>

      <div className="p-4 bg-white border-t border-border/50">
        {showSignUpNudge ? (
          <div className="text-center p-4 bg-[#C8873A]/10 rounded-xl border border-[#C8873A]/20">
            <p className="text-[#1B2A4A] font-medium mb-3">You&apos;ve reached your limit for anonymous questions.</p>
            <Link href="/register">
              <Button className="bg-[#1B2A4A] text-white hover:bg-[#1B2A4A]/90">
                Create a free account to continue
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map(suggestion => (
                  <button 
                    key={suggestion}
                    onClick={() => handleSend(suggestion)}
                    className="px-4 py-2 bg-muted/50 hover:bg-muted text-sm text-[#1B2A4A] rounded-full border border-border/50 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
            <form 
              onSubmit={(e) => {
                e.preventDefault()
                handleSend(input)
              }} 
              className="relative flex items-center"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message your coach..."
                className="pr-12 py-6 rounded-2xl bg-[#FAF8F5] border-transparent focus-visible:ring-[#1B2A4A]/20 text-[15px]"
                disabled={isLoading}
              />
              <Button 
                type="submit" 
                size="icon" 
                disabled={!input.trim() || isLoading}
                className="absolute right-2 h-8 w-8 rounded-full bg-[#1B2A4A] hover:bg-[#1B2A4A]/90 text-white transition-all disabled:opacity-50"
              >
                <ArrowUp className="h-4 w-4" />
              </Button>
            </form>
            {isAnonymous && (
              <p className="text-center text-xs text-muted-foreground">
                You have {5 - messageCount} free messages remaining.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
