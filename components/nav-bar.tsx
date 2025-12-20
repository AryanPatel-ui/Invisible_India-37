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
    <nav className="bg-[#C5D89D] border-b border-[#A8B88A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link href="/impact" className="text-xl font-bold text-[#3D4A2C]">
              ImpactHub
            </Link>

            <div className="hidden md:flex gap-1">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive ? "bg-[#3D4A2C] text-white" : "text-[#3D4A2C] hover:bg-[#A8B88A]"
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
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-full">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-sm font-semibold text-[#3D4A2C]">{user?.points || 0} pts</span>
            </div>

            <Link href="/profile">
              <Avatar className="h-9 w-9 cursor-pointer ring-2 ring-white hover:ring-[#3D4A2C] transition-all">
                <AvatarFallback className="bg-[#3D4A2C] text-white">
                  {user?.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </Link>

            <Button
              onClick={logout}
              variant="outline"
              size="sm"
              className="border-[#3D4A2C] text-[#3D4A2C] hover:bg-[#3D4A2C] hover:text-white bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#3D4A2C] hover:bg-[#A8B88A]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#A8B88A] bg-[#F6F0D7]">
          <div className="px-4 py-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium ${
                    isActive ? "bg-[#C5D89D] text-[#3D4A2C]" : "text-[#5A6B4A] hover:bg-[#C5D89D]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </Link>
              )
            })}

            <div className="pt-4 border-t border-[#C5D89D] space-y-2">
              <Link
                href="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-[#5A6B4A] hover:bg-[#C5D89D]"
              >
                <User className="w-5 h-5" />
                Profile
              </Link>
              <button
                onClick={() => {
                  logout()
                  setMobileMenuOpen(false)
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-[#5A6B4A] hover:bg-[#C5D89D]"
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
