"use client"
import { ChevronLeft, ChevronRight, Maximize2, X, ListTodo, Copy, ChevronDown, ChevronUp, Share2, Calendar, User, Eye, Clock} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface CalendarPageProps {
  onBack?: () => void
}

export default function CalendarPage({ onBack }: CalendarPageProps) {
    const [expandedMeeting, setExpandedMeeting] = useState<number | null>(null)
  const [currentDate, setCurrentDate] = useState(new Date(2025, 9, 10))
  const [isFullScreen, setIsFullScreen] = useState(false)

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const upcomingMeetings = [
    {
      id: 1,
      customerName: "Ruchika",
      email: "ruchika@example.com",
      mobileNumber: "+91 98765 43210",
      time: "2:30 PM",
      date: "Today",
      minutesAgo: "5 mins",
      agentName: "Bhanu",
      agentId: "AG001",
      participantDetails: "1 participant",
      meetingDetails: "Product demo and pricing discussion",
      leadDetails: "High priority lead",
      meetingUrl: "https://meet.example.com/abc123",
    },
    {
      id: 2,
      customerName: "Democall-1",
      email: "democall@example.com",
      mobileNumber: "+91 98765 43211",
      time: "4:00 PM",
      date: "Today",
      minutesAgo: "2 mins",
      agentName: "Priya",
      agentId: "AG002",
      participantDetails: "2 participants",
      meetingDetails: "Follow-up on previous inquiry",
      leadDetails: "Medium priority lead",
      meetingUrl: "https://meet.example.com/def456",
    },
  ]

  const monthName = currentDate.toLocaleString("default", { month: "long", year: "numeric" })
  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)
  const days = []

  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  const isToday = (day: number | null) => {
    if (!day) return false
    const today = new Date()
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    )
  }

  const calendarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 text-black rounded-2xl p-4 text-center shadow-lg">
            <div className="text-3xl font-bold">{currentDate.getDate()}</div>
            <div className="text-xs font-semibold mt-1">{monthName.split(" ")[0]}</div>
          </div>
          <div>
            <div className="font-bold text-black text-lg">{monthName}</div>
            <p className="text-sm text-gray-600">Calendar view</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
            className="rounded-full bg-gray-100 text-black hover:bg-gray-200 shadow-md hover:shadow-lg transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
            className="rounded-full bg-gray-100 text-black hover:bg-gray-200 shadow-md hover:shadow-lg transition"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-7 gap-2 text-center">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="font-bold text-sm text-gray-700 py-2">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => (
            <div
              key={index}
              className={`p-3 text-center rounded-xl font-semibold text-sm transition-all cursor-pointer ${day === null
                ? ""
                : isToday(day)
                  ? "bg-gradient-to-br from-yellow-400 to-yellow-500 text-black shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md"
                }`}
            >
              {day}
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const meetingsContent = (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base sm:text-xl font-bold text-black">Upcoming Meetings</h3>
        <button className="text-xs text-blue-600 hover:text-blue-700 font-semibold">View All</button>
      </div>
      <div className="space-y-3">
        {upcomingMeetings.map((meeting) => (
          <Card
            key={meeting.id}
            onClick={() => setExpandedMeeting(expandedMeeting === meeting.id ? null : meeting.id)}
            className="bg-white border-2 border-blue-300 rounded-2xl hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer hover:border-blue-400 group"
          >
            {/* Collapsed View */}
            <div className="p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3 sm:gap-4">
                {/* Left Content */}
                <div className="flex-1 min-w-0 space-y-3">
                  {/* Title */}
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0" />
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base truncate group-hover:text-blue-600 transition">{meeting.customerName}</h4>
                  </div>
                  {/* Time */}
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0" />
                    <p className="text-sm sm:text-base text-gray-700">
                      <span className="font-semibold">{meeting.time}</span>
                      <span className="text-gray-500 ml-1">in {meeting.minutesAgo}</span>
                    </p>
                  </div>
                </div>

                {/* Right Content */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="px-4 sm:px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    Start
                  </button>
                  {expandedMeeting === meeting.id ? (
                    <ChevronUp className="w-6 h-6 text-blue-600 flex-shrink-0 transition-transform" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-600 flex-shrink-0 transition-transform group-hover:text-blue-600" />
                  )}
                </div>
              </div>
            </div>

            {/* Expanded View */}
            {expandedMeeting === meeting.id && (
              <div className="border-t-2 border-blue-200 px-4 sm:px-5 py-4 sm:py-5 space-y-4 bg-blue-50">
                {/* Agent Info */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    <User className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide">Agent</p>
                      <p className="text-sm font-bold text-gray-900 mt-1 truncate">{meeting.agentName}</p>
                      <p className="text-xs text-gray-500 truncate">{meeting.email}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="flex items-start gap-3">
                  <ListTodo className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide">Description</p>
                    <p className="text-sm font-semibold text-gray-900 mt-1">{meeting.meetingDetails}</p>
                  </div>
                </div>

                {/* Meeting Details Button */}
                <button className="w-full flex items-center justify-between p-3 border-2 border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-all group/details">
                  <div className="flex items-center gap-2">
                    <Eye className="w-5 h-5 text-gray-600" />
                    <span className="text-sm font-semibold text-gray-900">Meeting Details</span>
                  </div>
                  <Share2 className="w-5 h-5 text-gray-400 group-hover/details:text-blue-600 transition" />
                </button>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => navigator.clipboard.writeText(meeting.meetingUrl)}
                    className="flex-1 p-3 bg-white border-2 border-gray-300 hover:bg-gray-50 text-gray-900 rounded-lg font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    Copy URL
                  </button>
                  <button className="flex-1 p-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg">
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                </div>

                {/* Additional Details Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-blue-200">
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-xs text-gray-600 font-semibold">Participants</p>
                    <p className="text-sm font-bold text-gray-900 mt-1">{meeting.participantDetails}</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-xs text-gray-600 font-semibold">Lead Priority</p>
                    <p className="text-sm font-bold text-gray-900 mt-1">{meeting.leadDetails}</p>
                  </div>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )

  if (isFullScreen) {
    return (
      <div className="fixed inset-0 bg-white z-50 p-4 sm:p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-black">Upcoming Meetings</h1>
          <button
            onClick={() => setIsFullScreen(false)}
            className="text-gray-600 hover:text-black transition p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <Card className="p-6 bg-white border border-gray-200 shadow-lg rounded-2xl space-y-6">
          {calendarContent}
          {meetingsContent}
        </Card>
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 space-y-6 pb-28 bg-white">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl sm:text-3xl font-bold text-black">Upcoming Meetings</h1>
        <button
          onClick={() => setIsFullScreen(true)}
          className="text-gray-600 hover:text-black transition p-2 hover:bg-gray-100 rounded-lg shadow-md hover:shadow-lg"
          title="Full screen calendar"
        >
          <Maximize2 className="w-5 h-5" />
        </button>
      </div>

      <Card className="p-6 bg-white border border-gray-200 shadow-lg rounded-2xl">
        {calendarContent}
        {meetingsContent}
      </Card>
    </div>
  )
}
