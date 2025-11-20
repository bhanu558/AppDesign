"use client"

import { Home, Users, BookOpen, Calendar, Phone, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useState } from "react"

interface BottomNavProps {
  currentPage: string
  onNavigate: (page: string) => void
}

export default function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  const [showMeetingModal, setShowMeetingModal] = useState(false)

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "leads", label: "Leads", icon: Users },
    { id: "calendar", label: "Upcoming Meetings", icon: Calendar },
    { id: "tutorial", label: "Tutorials", icon: BookOpen },
  ]

  const handlePlusClick = () => {
    setShowMeetingModal(true)
  }

  return (
    <>
      {showMeetingModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-sm bg-white border border-gray-200 shadow-2xl rounded-3xl p-8 space-y-6 animate-in fade-in zoom-in">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Phone className="w-8 h-8 text-black" />
              </div>
              <h2 className="text-2xl font-bold text-black">Start a Meeting</h2>
              <p className="text-gray-600 text-sm mt-2">Choose how you want to connect</p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  setShowMeetingModal(false)
                  onNavigate("meetings")
                }}
                className="w-full p-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl font-semibold flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Instant Meeting
              </button>

              <button
                onClick={() => {
                  setShowMeetingModal(false)
                  onNavigate("meetings")
                }}
                className="w-full p-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-2xl font-semibold flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Clock className="w-5 h-5" />
                Schedule Meeting
              </button>
            </div>

            <button
              onClick={() => setShowMeetingModal(false)}
              className="w-full p-3 text-gray-700 hover:text-black hover:bg-gray-100 transition text-sm font-medium rounded-lg"
            >
              Cancel
            </button>
          </Card>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl">
        <div className="flex items-center justify-around px-2 py-3 sm:py-4 gap-1 sm:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.id

            return (
              <Button
                key={item.id}
                variant="ghost"
                size="icon"
                onClick={() => onNavigate(item.id)}
                className={`rounded-2xl transition-all duration-200 ${
                  isActive
                    ? "text-black bg-gray-100 shadow-md"
                    : "text-gray-600 hover:text-black hover:bg-gray-100 shadow-sm"
                }`}
                title={item.label}
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
              </Button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
