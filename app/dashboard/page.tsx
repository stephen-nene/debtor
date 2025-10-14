"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { DebtDashboard } from "@/components/debt-dashboard"
import { useAppSelector } from "@/lib/redux/hooks"

export default function DashboardPage() {
  const router = useRouter()
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)

  useEffect(() => {
    if (!isAuthenticated) {
<<<<<<< HEAD
      router.push("/")
=======
      router.push("/login")
>>>>>>> df5b0ebe8843ea416d176db39fd1aea41a8f11a7
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto p-4 md:p-6">
<<<<<<< HEAD
=======
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your debt portfolio</p>
        </div>
>>>>>>> df5b0ebe8843ea416d176db39fd1aea41a8f11a7
        <DebtDashboard />
      </main>
    </div>
  )
}
