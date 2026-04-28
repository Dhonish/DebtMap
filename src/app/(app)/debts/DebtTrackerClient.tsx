"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Debt } from "@prisma/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Pencil, Trash2, AlertTriangle } from "lucide-react"

export function DebtTrackerClient({ initialDebts }: { initialDebts: Debt[] }) {
  const router = useRouter()
  const [debts, setDebts] = useState<Debt[]>(initialDebts)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [editingDebt, setEditingDebt] = useState<Debt | null>(null)
  
  // Form State
  const [name, setName] = useState("")
  const [type, setType] = useState("")
  const [balance, setBalance] = useState("")
  const [interestRate, setInterestRate] = useState("")
  const [minimumPayment, setMinimumPayment] = useState("")
  const [dueDate, setDueDate] = useState("")

  const [isLoading, setIsLoading] = useState(false)

  const resetForm = () => {
    setName("")
    setType("")
    setBalance("")
    setInterestRate("")
    setMinimumPayment("")
    setDueDate("")
  }

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      const res = await fetch("/api/debts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, balance, interestRate, minimumPayment, dueDate })
      })
      if (res.ok) {
        const newDebt = await res.json()
        setDebts([newDebt, ...debts])
        setIsAddOpen(false)
        resetForm()
        router.refresh()
      }
    } finally {
      setIsLoading(false)
    }
  }

  const openEdit = (debt: Debt) => {
    setEditingDebt(debt)
    setName(debt.name)
    setType(debt.type)
    setBalance(debt.balance.toString())
    setInterestRate(debt.interestRate.toString())
    setMinimumPayment(debt.minimumPayment.toString())
    setDueDate(debt.dueDate.toString())
    setIsEditOpen(true)
  }

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingDebt) return
    setIsLoading(true)
    try {
      const res = await fetch(`/api/debts/${editingDebt.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, balance, interestRate, minimumPayment, dueDate })
      })
      if (res.ok) {
        const updated = await res.json()
        setDebts(debts.map(d => d.id === updated.id ? updated : d))
        setIsEditOpen(false)
        setEditingDebt(null)
        resetForm()
        router.refresh()
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this debt?")) return
    try {
      const res = await fetch(`/api/debts/${id}`, { method: "DELETE" })
      if (res.ok) {
        setDebts(debts.filter(d => d.id !== id))
        router.refresh()
      }
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-medium text-[#1B2A4A]">Your Accounts</h2>
        <Dialog open={isAddOpen} onOpenChange={(open) => {
          if (!open) resetForm()
          setIsAddOpen(open)
        }}>
          <DialogTrigger render={
            <Button className="bg-[#1B2A4A] text-white hover:bg-[#1B2A4A]/90 shadow-sm">
              <Plus className="mr-2 h-4 w-4" /> Add Debt
            </Button>
          } />
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add a new debt</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Account Name</Label>
                <Input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Chase Sapphire" />
              </div>
              <div className="space-y-2">
                <Label>Debt Type</Label>
                <Select required value={type} onValueChange={(val) => setType(val || "")}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="credit_card">Credit Card</SelectItem>
                    <SelectItem value="student_loan">Student Loan</SelectItem>
                    <SelectItem value="personal_loan">Personal Loan</SelectItem>
                    <SelectItem value="medical">Medical Debt</SelectItem>
                    <SelectItem value="payday_loan">Payday Loan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Current Balance ($)</Label>
                  <Input required type="number" step="0.01" min="0" value={balance} onChange={e => setBalance(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Interest Rate (%)</Label>
                  <Input required type="number" step="0.01" min="0" value={interestRate} onChange={e => setInterestRate(e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Min. Payment ($)</Label>
                  <Input required type="number" step="0.01" min="0" value={minimumPayment} onChange={e => setMinimumPayment(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Due Date (Day 1-31)</Label>
                  <Input required type="number" min="1" max="31" value={dueDate} onChange={e => setDueDate(e.target.value)} />
                </div>
              </div>
              <Button type="submit" className="w-full mt-4" disabled={isLoading}>
                {isLoading ? "Saving..." : "Save Account"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-lg border border-border/50 bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Account Name</TableHead>
              <TableHead className="text-right">Balance</TableHead>
              <TableHead className="text-right">APR</TableHead>
              <TableHead className="text-right">Min Payment</TableHead>
              <TableHead className="text-right">Due Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {debts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No debts added yet — that&apos;s either great news or a good place to start.
                </TableCell>
              </TableRow>
            ) : (
              debts.map((debt) => (
                <TableRow key={debt.id}>
                  <TableCell className="font-medium">
                    <div className="flex flex-col">
                      <span>{debt.name}</span>
                      <span className="text-xs text-muted-foreground capitalize">{debt.type.replace('_', ' ')}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">${debt.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</TableCell>
                  <TableCell className="text-right">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      debt.interestRate >= 15 ? 'bg-[#C8873A]/10 text-[#C8873A]' : 'bg-muted text-muted-foreground'
                    }`}>
                      {debt.interestRate >= 15 && <AlertTriangle className="w-3 h-3 mr-1" />}
                      {debt.interestRate}%
                    </span>
                  </TableCell>
                  <TableCell className="text-right">${debt.minimumPayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</TableCell>
                  <TableCell className="text-right">Day {debt.dueDate}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(debt)}>
                      <Pencil className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(debt.id)}>
                      <Trash2 className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isEditOpen} onOpenChange={(open) => {
        if (!open) {
          resetForm()
          setEditingDebt(null)
        }
        setIsEditOpen(open)
      }}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit account</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEdit} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Account Name</Label>
              <Input required value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Debt Type</Label>
              <Select required value={type} onValueChange={(val) => setType(val || "")}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="credit_card">Credit Card</SelectItem>
                  <SelectItem value="student_loan">Student Loan</SelectItem>
                  <SelectItem value="personal_loan">Personal Loan</SelectItem>
                  <SelectItem value="medical">Medical Debt</SelectItem>
                  <SelectItem value="payday_loan">Payday Loan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Current Balance ($)</Label>
                <Input required type="number" step="0.01" min="0" value={balance} onChange={e => setBalance(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Interest Rate (%)</Label>
                <Input required type="number" step="0.01" min="0" value={interestRate} onChange={e => setInterestRate(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Min. Payment ($)</Label>
                <Input required type="number" step="0.01" min="0" value={minimumPayment} onChange={e => setMinimumPayment(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Due Date (Day 1-31)</Label>
                <Input required type="number" min="1" max="31" value={dueDate} onChange={e => setDueDate(e.target.value)} />
              </div>
            </div>
            <Button type="submit" className="w-full mt-4" disabled={isLoading}>
              {isLoading ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
