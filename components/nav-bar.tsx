"use client"

import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Menu, X, User, TrendingUp, AlertCircle, Award, DollarSign, MessageCircle, LogOut } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function NavBar() {
  const { user, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navigation = [
    { name: "Impact", href: "/impact", icon: TrendingUp },
    { name: "Issues", href: "/issues", icon: AlertCircle },
    { name: "Rewards", href: "/rewards", icon: Award },
    { name: "Fundraisers", href: "/fundraisers", icon: DollarSign },
    { name: "AI Chat", href: "/chat", icon: MessageCircle },
  ]

  return (
    <nav className="bg-background border-b-4 border-double border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link href="/impact" className="text-xl font-headline font-black text-foreground tracking-tight">
              THE CIVIC GAZETTE
            </Link>

            <div className="hidden md:flex gap-1">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-2 px-3 py-2 text-sm font-mono uppercase tracking-wide transition-colors border-2 ${
                      isActive
                        ? "bg-primary text-primary-foreground border-foreground"
                        : "text-foreground border-transparent hover:border-primary hover:bg-secondary"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                )
              })}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-card rounded-none border-2 border-primary">
              <Award className="w-4 h-4 text-primary" />
              <span className="text-sm font-mono font-semibold text-foreground">{user?.points || 0} pts</span>
            </div>

            <Link href="/profile">
              <Avatar className="h-9 w-9 cursor-pointer ring-2 ring-primary hover:ring-foreground transition-all rounded-none">
                <AvatarFallback className="bg-primary text-primary-foreground rounded-none">
                  {user?.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </Link>

            <Button
              onClick={logout}
              variant="outline"
              size="sm"
              className="border-2 border-foreground text-foreground hover:bg-foreground hover:text-background font-mono text-xs uppercase tracking-wide bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:bg-secondary border-2 border-transparent hover:border-primary"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-primary bg-secondary">
          <div className="px-4 py-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-mono uppercase tracking-wide border-2 ${
                    isActive
                      ? "bg-primary text-primary-foreground border-foreground"
                      : "text-foreground border-transparent hover:border-primary"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </Link>
              )
            })}

            <div className="pt-4 border-t-2 border-dashed border-primary space-y-2">
              <Link
                href="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-sm font-mono uppercase tracking-wide text-foreground hover:bg-card border-2 border-transparent hover:border-primary"
              >
                <User className="w-5 h-5" />
                Profile
              </Link>
              <button
                onClick={() => {
                  logout()
                  setMobileMenuOpen(false)
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-mono uppercase tracking-wide text-foreground hover:bg-card border-2 border-transparent hover:border-primary"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
