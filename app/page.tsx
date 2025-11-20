"use client"

import { useState } from "react"
import TopHeader from "@/components/top-header"
import BottomNav from "@/components/bottom-nav"
import HomePage from "@/components/pages/home-page"
import LeadsPage from "@/components/pages/leads-page"
import TutorialPage from "@/components/pages/tutorial-page"
import CalendarPage from "@/components/pages/calendar-page"
import SettingsPage from "@/components/pages/settings-page"
import ActiveRequestsPage from "@/components/pages/active-requests-page"
import MissedCallsPage from "@/components/pages/missed-calls-page"

export default function App() {
  const [currentPage, setCurrentPage] = useState("home")
  const [isOnline, setIsOnline] = useState(true)
  const [notifications, setNotifications] = useState(2)

  const handleSignOut = () => {
    alert("Signing out...")
  }

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />
      case "leads":
        return <LeadsPage onBack={() => setCurrentPage("home")} />
      case "tutorial":
        return <TutorialPage />
      case "calendar":
        return <CalendarPage onBack={() => setCurrentPage("home")} />
      case "settings":
        return <SettingsPage isOnline={isOnline} setIsOnline={setIsOnline} onBack={() => setCurrentPage("home")} />
      case "active-requests":
        return <ActiveRequestsPage />
      case "missed-calls":
        return <MissedCallsPage />
      default:
        return <HomePage onNavigate={setCurrentPage} />
    }
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Top Header */}
      <TopHeader
        isOnline={isOnline}
        notifications={notifications}
        onSignOut={handleSignOut}
        currentPage={currentPage}
        onBack={() => setCurrentPage("home")}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24">{renderPage()}</main>

      {/* Bottom Navigation */}
      <BottomNav currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  )
}
