"use client"

import { Bell, LogOut, ArrowLeft, RotateCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Card } from "@/components/ui/card"

interface TopHeaderProps {
  isOnline: boolean
  notifications: number
  onSignOut: () => void
  currentPage?: string
  onBack?: () => void
}

export default function TopHeader({
  isOnline,
  notifications,
  onSignOut,
  currentPage = "home",
  onBack,
}: TopHeaderProps) {
  const [showNotificationPopup, setShowNotificationPopup] = useState(false)

  const showNavigationButtons = currentPage !== "home"

  const invitations = [
    { id: 1, name: "John Doe", message: "Wants to add you to team" },
    { id: 2, name: "Jane Smith", message: "Sent you a meeting invite" },
  ]

  return (
    <>
      {showNotificationPopup && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-white border border-gray-200 shadow-2xl rounded-3xl p-6 space-y-4 animate-in fade-in zoom-in">
            <h2 className="text-xl font-bold text-black">Invitations</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {invitations.map((invite) => (
                <Card key={invite.id} className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
                  <p className="font-semibold text-black text-sm">{invite.name}</p>
                  <p className="text-gray-600 text-xs mt-1">{invite.message}</p>
                  <div className="flex gap-2 mt-3">
                    <button className="flex-1 p-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold text-xs transition shadow-md">
                      Accept
                    </button>
                    <button className="flex-1 p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold text-xs transition shadow-md">
                      Decline
                    </button>
                  </div>
                </Card>
              ))}
            </div>
            <button
              onClick={() => setShowNotificationPopup(false)}
              className="w-full p-3 text-gray-700 hover:text-black hover:bg-gray-100 transition text-sm font-medium rounded-lg"
            >
              Close
            </button>
          </Card>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-md">
        <div className="flex items-center justify-between px-3 sm:px-4 py-3 gap-2 sm:gap-4">
          {/* Left Section - Back and Refresh buttons */}
          <div className="flex items-center gap-1 sm:gap-2">
            {showNavigationButtons && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onBack}
                  className="rounded-lg hover:bg-gray-100 transition-colors text-black"
                  title="Back"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-lg hover:bg-gray-100 transition-colors text-black"
                  title="Refresh"
                >
                  <RotateCw className="w-5 h-5" />
                </Button>
              </>
            )}
            {!showNavigationButtons && <div className="w-10"></div>}
          </div>

          {/* Center Section - Online Status */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full">
            <div className={`w-2 h-2 rounded-full ${isOnline ? "bg-green-500" : "bg-red-500"}`} />
            <span className="text-xs font-medium text-black hidden sm:inline">{isOnline ? "Online" : "Offline"}</span>
            <span className="text-xs font-medium text-black sm:hidden">{isOnline ? "On" : "Off"}</span>
          </div>

          {/* Right Section - Notifications and Sign Out */}
          <div className="flex items-center gap-1 sm:gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowNotificationPopup(true)}
              className="rounded-lg hover:bg-gray-100 transition-colors text-black relative"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {notifications > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {notifications}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onSignOut}
              className="rounded-lg hover:bg-gray-100 transition-colors text-black"
              title="Sign out"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>
    </>
  )
}
