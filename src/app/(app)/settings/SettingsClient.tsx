"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signOut } from "next-auth/react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Download, Trash2, AlertTriangle, UserCircle2 } from "lucide-react"

interface UserProfile {
  id: string
  name: string | null
  email: string | null
  isAnonymous: boolean
  createdAt: Date
}

export function SettingsClient({ user }: { user: UserProfile }) {
  const router = useRouter()
  const [emailNotifs, setEmailNotifs] = useState(true)
  const [inAppNotifs, setInAppNotifs] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleExport = () => {
    window.open("/api/settings", "_blank")
  }

  const handleDelete = async () => {
    if (!confirm("Are you absolutely sure you want to delete your account? This action cannot be undone and all your data will be permanently wiped.")) {
      return
    }

    setIsDeleting(true)
    try {
      const res = await fetch("/api/settings", { method: "DELETE" })
      if (res.ok) {
        signOut({ callbackUrl: "/" })
      }
    } catch (error) {
      console.error(error)
      setIsDeleting(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Profile Information */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-[#1B2A4A]">Profile Information</CardTitle>
          <CardDescription>
            {user.isAnonymous 
              ? "You are currently using an anonymous session. Your data is saved temporarily."
              : "Update your personal details here."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center text-[#1B2A4A]">
              <UserCircle2 className="h-8 w-8" />
            </div>
            <div>
              <p className="font-medium text-[#1B2A4A]">{user.name || "Anonymous User"}</p>
              <p className="text-sm text-muted-foreground">{user.email || "No email linked"}</p>
              <p className="text-xs text-muted-foreground mt-1">Joined {new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          {!user.isAnonymous && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input defaultValue={user.name || ""} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input defaultValue={user.email || ""} disabled />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">To change these details, please contact support.</p>
            </>
          )}

          {user.isAnonymous && (
            <div className="p-4 bg-[#C8873A]/10 border border-[#C8873A]/20 rounded-xl mt-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-[#C8873A] mt-0.5" />
                <div>
                  <h4 className="font-medium text-[#1B2A4A]">Create an account to save your data</h4>
                  <p className="text-sm text-[#1B2A4A]/80 mt-1 mb-3">
                    If you log out or clear your cookies, your anonymous progress will be lost forever.
                  </p>
                  <Button onClick={() => router.push("/register")} className="bg-[#1B2A4A] text-white hover:bg-[#1B2A4A]/90">
                    Sign up and link data
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-[#1B2A4A]">Preferences</CardTitle>
          <CardDescription>Manage how we communicate with you.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base font-medium">Email Notifications</Label>
              <p className="text-sm text-muted-foreground">Receive milestone alerts and weekly summaries.</p>
            </div>
            <Switch 
              checked={emailNotifs} 
              onCheckedChange={setEmailNotifs}
              disabled={user.isAnonymous} 
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base font-medium">In-App Alerts</Label>
              <p className="text-sm text-muted-foreground">Show warnings and due dates on the dashboard.</p>
            </div>
            <Switch 
              checked={inAppNotifs} 
              onCheckedChange={setInAppNotifs} 
            />
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-[#1B2A4A]">Data Management</CardTitle>
          <CardDescription>You own your data. Download it or delete it completely.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="outline" className="w-full sm:w-auto" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" /> Export as CSV
            </Button>
          </div>
        </CardContent>
        <CardFooter className="pt-6 border-t border-border/50 bg-[#C4714F]/5 rounded-b-xl flex flex-col items-start gap-4">
          <div>
            <h4 className="font-medium text-[#C4714F]">Danger Zone</h4>
            <p className="text-sm text-[#1B2A4A]/70 mt-1">Once you delete your account, there is no going back. Please be certain.</p>
          </div>
          <Button 
            variant="destructive" 
            className="bg-[#C4714F] hover:bg-[#C4714F]/90 text-white"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            <Trash2 className="mr-2 h-4 w-4" /> {isDeleting ? "Deleting..." : "Delete Account"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
