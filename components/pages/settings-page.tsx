"use client"

import { LogOut, Building2, Bell, Shield, User } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface SettingsPageProps {
  isOnline: boolean
  setIsOnline: (online: boolean) => void
  onBack: () => void
}

export default function SettingsPage({ isOnline, setIsOnline, onBack }: SettingsPageProps) {
  const [showNotifications, setShowNotifications] = useState(true)

  return (
    <div className="p-4 sm:p-6 space-y-5 pb-28 bg-white">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-black">Settings</h1>
        <p className="text-sm text-gray-600 mt-1">Manage your account and preferences</p>
      </div>

      <Card className="p-6 space-y-4 bg-gradient-to-br from-blue-50 to-white border-2 border-green-500 shadow-lg rounded-2xl">
        <h2 className="font-bold text-lg text-black flex items-center gap-2">
          <User className="w-5 h-5" />
          Profile
        </h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-bold text-lg border-3 border-green-400 shadow-md">
              B
            </div>
            <div>
              <p className="font-bold text-black text-lg">Bhanu</p>
              <p className="text-sm text-gray-600">bhanu@saleassist.ai</p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6 space-y-4 bg-white border border-gray-200 shadow-md rounded-2xl">
        <h2 className="font-bold text-lg text-black flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Status
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <span className="text-gray-700 font-semibold">Online Status</span>
              <p className="text-xs text-gray-600 mt-1">Let others know you're available</p>
            </div>
            <button
              onClick={() => setIsOnline(!isOnline)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors shadow-md ${
                isOnline ? "bg-green-500" : "bg-red-500"
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  isOnline ? "translate-x-7" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>
      </Card>

      <Card className="p-6 space-y-4 bg-white border border-gray-200 shadow-md rounded-2xl">
        <h2 className="font-bold text-lg text-black flex items-center gap-2">
          <Building2 className="w-5 h-5" />
          Organization
        </h2>
        <Button
          variant="outline"
          className="w-full justify-start gap-3 bg-gray-50 border-gray-300 text-black hover:bg-gray-100 hover:text-black shadow-md hover:shadow-lg transition rounded-xl p-4 h-auto"
        >
          <Building2 className="w-5 h-5" />
          <div className="text-left">
            <p className="font-semibold">Switch Organization</p>
            <p className="text-xs text-gray-600">Change your current organization</p>
          </div>
        </Button>
      </Card>

      <Card className="p-6 space-y-4 bg-white border border-gray-200 shadow-md rounded-2xl">
        <h2 className="font-bold text-lg text-black flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Invitations
        </h2>
        <Button
          variant="outline"
          className="w-full justify-start gap-3 bg-gray-50 border-gray-300 text-black hover:bg-gray-100 hover:text-black shadow-md hover:shadow-lg transition rounded-xl p-4 h-auto"
        >
          <Bell className="w-5 h-5" />
          <div className="text-left">
            <p className="font-semibold">Accept Pending Invitations</p>
            <p className="text-xs text-gray-600">You have 2 pending invitations</p>
          </div>
        </Button>
      </Card>

      <Card className="p-6 space-y-4 bg-white border border-gray-200 shadow-md rounded-2xl">
        <h2 className="font-bold text-lg text-black flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Notifications
        </h2>
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <div>
            <span className="text-gray-700 font-semibold">Enable Notifications</span>
            <p className="text-xs text-gray-600 mt-1">Receive alerts and updates</p>
          </div>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors shadow-md ${
              showNotifications ? "bg-blue-500" : "bg-gray-400"
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                showNotifications ? "translate-x-7" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </Card>

      <Button
        variant="destructive"
        className="w-full justify-start gap-3 bg-red-600 hover:bg-red-700 shadow-lg hover:shadow-xl text-white rounded-xl p-4 h-auto transition"
      >
        <LogOut className="w-5 h-5" />
        <div className="text-left">
          <p className="font-semibold">Sign Out</p>
          <p className="text-xs text-red-100">You will be logged out of your account</p>
        </div>
      </Button>
    </div>
  )
}
