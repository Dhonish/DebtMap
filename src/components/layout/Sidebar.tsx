"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { 
  LayoutDashboard, 
  WalletCards, 
  Map, 
  LineChart, 
  MessageSquare, 
  BookOpen, 
  Bell, 
  Users, 
  Settings 
} from "lucide-react"

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Debt Tracker", href: "/debts", icon: WalletCards },
  { name: "Payoff Roadmap", href: "/roadmap", icon: Map },
  { name: "Simulator", href: "/simulator", icon: LineChart },
  { name: "Financial Coach", href: "/coach", icon: MessageSquare },
  { name: "Learn Hub", href: "/learn", icon: BookOpen },
  { name: "Alerts", href: "/alerts", icon: Bell },
  { name: "Community Stories", href: "/stories", icon: Users },
]

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname()

  return (
    <aside className={cn("flex flex-col h-[calc(100vh-4rem)] w-64 border-r border-border bg-background py-6 px-4", className)}>
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.name}
            </Link>
          )
        })}
      </nav>
      
      <div className="mt-auto pt-6 border-t border-border">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
            pathname === "/settings"
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <Settings className="h-4 w-4" />
          Settings
        </Link>
      </div>
    </aside>
  )
}
