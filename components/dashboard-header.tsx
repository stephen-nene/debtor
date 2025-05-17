"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks"
import { logout } from "@/lib/redux/slices/authSlice"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LogOut, PlusCircle } from "lucide-react"

export function DashboardHeader() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const username = useAppSelector((state) => state.auth.username)

  const handleLogout = () => {
    dispatch(logout())
    router.push("/")
  }

  return (
    <header className="sticky top-0 z-10 border-b bg-background">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="text-xl font-bold">
            Debt Manager
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard/add">
            <Button variant="outline" size="sm" className="gap-1">
              <PlusCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Add Debt</span>
            </Button>
          </Link>
          <ThemeToggle />
          <div className="hidden items-center gap-2 sm:flex">
            <span className="text-sm">Welcome, {username}</span>
          </div>
          <Button variant="ghost" size="icon" onClick={handleLogout}>
            <LogOut className="h-5 w-5" />
            <span className="sr-only">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
