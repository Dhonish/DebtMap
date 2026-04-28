"use client"

import { useState } from "react"
import { Story } from "@prisma/client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Send, Filter } from "lucide-react"

export function StoriesClient({ initialStories }: { initialStories: Story[] }) {
  const [stories, setStories] = useState<Story[]>(initialStories)
  const [isSubmitOpen, setIsSubmitOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  // Form state
  const [content, setContent] = useState("")
  const [debtType, setDebtType] = useState("")
  const [incomeRange, setIncomeRange] = useState("")
  const [timeToPayoff, setTimeToPayoff] = useState("")

  // Filter state
  const [filterType, setFilterType] = useState<string>("all")

  // React state (local only for demo)
  const [helpedList, setHelpedList] = useState<Set<string>>(new Set())

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      const res = await fetch("/api/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, debtType, incomeRange, timeToPayoff })
      })

      if (res.ok) {
        const newStory = await res.json()
        setStories([newStory, ...stories])
        setIsSubmitOpen(false)
        setContent("")
        setDebtType("")
        setIncomeRange("")
        setTimeToPayoff("")
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const toggleHelped = (id: string) => {
    const newSet = new Set(helpedList)
    if (newSet.has(id)) {
      newSet.delete(id)
    } else {
      newSet.add(id)
    }
    setHelpedList(newSet)
  }

  const filteredStories = filterType === "all" 
    ? stories 
    : stories.filter(s => s.debtType === filterType)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={filterType} onValueChange={(val) => setFilterType(val || "all")}>
            <SelectTrigger className="w-[180px] bg-white">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Stories</SelectItem>
              <SelectItem value="credit_card">Credit Card</SelectItem>
              <SelectItem value="student_loan">Student Loan</SelectItem>
              <SelectItem value="medical">Medical Debt</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Dialog open={isSubmitOpen} onOpenChange={setIsSubmitOpen}>
          <DialogTrigger render={
            <Button className="bg-[#1B2A4A] text-white hover:bg-[#1B2A4A]/90">
              <Send className="mr-2 h-4 w-4" /> Share your story
            </Button>
          } />
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Share your journey</DialogTitle>
              <DialogDescription>
                Your story is completely anonymous. It will only show your debt type, income range, and time to payoff.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Primary Debt Type</Label>
                <Select required value={debtType} onValueChange={(val) => setDebtType(val || "")}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="credit_card">Credit Card</SelectItem>
                    <SelectItem value="student_loan">Student Loan</SelectItem>
                    <SelectItem value="medical">Medical Debt</SelectItem>
                    <SelectItem value="multiple">Multiple Types</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Income Range</Label>
                  <Select required value={incomeRange} onValueChange={(val) => setIncomeRange(val || "")}>
                    <SelectTrigger>
                      <SelectValue placeholder="e.g. $30k - $50k" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="< $30k">Under $30k</SelectItem>
                      <SelectItem value="$30k - $50k">$30k - $50k</SelectItem>
                      <SelectItem value="$50k - $80k">$50k - $80k</SelectItem>
                      <SelectItem value="$80k+">Over $80k</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Time to Payoff</Label>
                  <Select required value={timeToPayoff} onValueChange={(val) => setTimeToPayoff(val || "")}>
                    <SelectTrigger>
                      <SelectValue placeholder="e.g. 2 years" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="< 1 year">Less than 1 year</SelectItem>
                      <SelectItem value="1-2 years">1-2 years</SelectItem>
                      <SelectItem value="3-5 years">3-5 years</SelectItem>
                      <SelectItem value="5+ years">5+ years</SelectItem>
                      <SelectItem value="Still paying">Still paying</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Your Story</Label>
                <Textarea 
                  required 
                  value={content} 
                  onChange={e => setContent(e.target.value)} 
                  placeholder="How did you do it? What was the hardest part? What advice would you give your past self?"
                  className="min-h-[150px] resize-none"
                />
              </div>
              <Button type="submit" className="w-full mt-4 bg-[#1B2A4A] hover:bg-[#1B2A4A]/90 text-white" disabled={isLoading}>
                {isLoading ? "Submitting..." : "Submit Anonymously"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6">
        {filteredStories.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground border border-dashed rounded-xl bg-white/50">
            No stories found for this filter.
          </div>
        ) : (
          filteredStories.map(story => (
            <Card key={story.id} className="border-border/50 shadow-sm bg-white overflow-hidden">
              <div className="bg-muted/30 px-6 py-3 border-b border-border/50 flex flex-wrap gap-4 text-sm">
                <span className="font-medium text-[#1B2A4A] capitalize">{story.debtType.replace('_', ' ')}</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">Income: {story.incomeRange}</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">Time: {story.timeToPayoff}</span>
              </div>
              <CardContent className="p-6">
                <p className="text-[#1B2A4A]/80 leading-relaxed whitespace-pre-wrap">
                  "{story.content}"
                </p>
              </CardContent>
              <CardFooter className="px-6 py-4 bg-muted/10 border-t border-border/50">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={helpedList.has(story.id) ? "text-[#C4714F] hover:text-[#C4714F]/80 hover:bg-[#C4714F]/10" : "text-muted-foreground"}
                  onClick={() => toggleHelped(story.id)}
                >
                  <Heart className={`mr-2 h-4 w-4 ${helpedList.has(story.id) ? "fill-current" : ""}`} />
                  This helped me {helpedList.has(story.id) && <span className="ml-1">(You and others)</span>}
                </Button>
              </CardFooter>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
