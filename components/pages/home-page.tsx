"use client"

import { Phone, CheckCircle, ListTodo, Copy, ChevronDown, PhoneCall, ChevronUp, Share2, Calendar, User, Eye, Clock } from 'lucide-react'
import { Card } from "@/components/ui/card"
import { useState } from "react"
import { useRouter } from 'next/navigation'

interface HomePageProps {
  onNavigate?: (page: string) => void
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const router = useRouter()
  const [expandedRequest, setExpandedRequest] = useState<number | null>(null)
  const [expandedMeeting, setExpandedMeeting] = useState<number | null>(null)

  const quickAccessCards = [
    {
      id: 1,
      title: "Active Calls",
      icon: Phone,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      count: "3",
      description: "Ongoing calls",
      action: () => onNavigate?.("active-requests"),
    },
    {
      id: 2,
      title: "Missed Calls",
      icon: CheckCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      count: "5",
      description: "Missed today",
      action: () => onNavigate?.("missed-calls"),
    },
    {
      id: 3,
      title: "To-Do Tasks",
      icon: ListTodo,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      count: "8",
      description: "Pending tasks",
    },
  ]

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

  const activeRequests = [
    {
      id: 1,
      customerName: "Deep",
      mobileNumber: "+91 98765 43210",
      date: "Today",
      time: "1:15 PM",
      meetingType: "Live Call",
      agentName: "Bhanu",
      status: "active",
    },
    {
      id: 2,
      customerName: "Chetan",
      mobileNumber: "+91 98765 43211",
      date: "Today",
      time: "3:45 PM",
      meetingType: "Scheduled Call",
      agentName: "Priya",
      status: "active",
    },
  ]

  return (
    <div className="p-3 sm:p-6 space-y-5 pb-32 bg-white">
      {/* User Profile Card */}
      <Card className="p-4 sm:p-6 bg-white border-2 border-green-500 shadow-lg rounded-2xl hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full border-3 border-green-500 flex items-center justify-center flex-shrink-0 shadow-md bg-gradient-to-br from-green-50 to-white">
            <span className="text-xl sm:text-3xl font-bold text-black">B</span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-base sm:text-2xl font-bold text-black truncate">Bhanu</h2>
            <p className="text-gray-500 text-xs sm:text-sm truncate">bhanu@saleassist.ai</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-xs sm:text-sm font-medium text-green-600">Online</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Active Requests Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base sm:text-xl font-bold text-black">Active Requests</h3>
          <button
            onClick={() => router.push("/active-requests")}
            className="text-xs text-blue-600 hover:text-blue-700 font-semibold"
          >
            View All
          </button>
        </div>
        <div className="space-y-3">
          {activeRequests.map((request) => (
            <Card
              key={request.id}
              onClick={() => setExpandedRequest(expandedRequest === request.id ? null : request.id)}
              className="bg-white border-2 border-red-300 rounded-2xl hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer hover:border-red-400 group"
            >
              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3 sm:gap-4">
                  {/* Left Content */}
                  <div className="flex-1 min-w-0 space-y-2">
                    {/* Title */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-red-600">{request.customerName.charAt(0)}</span>
                        </div>
                        <h4 className="font-bold text-gray-900 text-sm sm:text-base truncate group-hover:text-red-600 transition">{request.customerName}</h4>
                        <div className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0"></div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <button className="flex-1 p-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold text-xs transition shadow-md flex items-center justify-center gap-1">
                          <PhoneCall className="w-4 h-4" />
                        </button>
                        <button className="flex-1 p-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold text-xs transition shadow-md flex items-center justify-center gap-1 line-through">
                          <Phone className="w-4 h-4" />
                        </button>
                      </div>


                    </div>
                    {/* Phone */}
                    <p className="text-xs sm:text-sm text-gray-600 ml-10">{request.mobileNumber}</p>
                  </div>

                  {/* Right Content */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {expandedRequest === request.id ? (
                      <ChevronUp className="w-6 h-6 text-red-600 flex-shrink-0 transition-transform" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-600 flex-shrink-0 transition-transform group-hover:text-red-600" />
                    )}
                  </div>
                </div>


              </div>

              {/* Expanded View */}
              {expandedRequest === request.id && (
                <div className="border-t-2 border-red-200 px-4 sm:px-5 py-4 sm:py-5 space-y-3 bg-red-50">
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-gray-600 font-medium">Date & Time</p>
                      <p className="text-black font-semibold mt-1">
                        {request.date} at {request.time}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600 font-medium">Meeting Type</p>
                      <p className="text-black font-semibold mt-1">{request.meetingType}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-600 font-medium text-xs">Agent</p>
                    <p className="text-black font-semibold text-xs mt-1">{request.agentName}</p>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Upcoming Meetings Section */}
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

      {/* Quick Access Section - Redesigned */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base sm:text-xl font-bold text-black">Quick Access</h3>
          <span className="text-xs text-gray-500 font-medium">3 options</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {quickAccessCards.map((card) => {
            const Icon = card.icon
            return (
              <Card
                key={card.id}
                onClick={card.action}
                className={`p-4 sm:p-5 border-2 cursor-pointer transition-all duration-200 transform hover:scale-105 bg-white rounded-2xl shadow-md hover:shadow-lg ${card.borderColor}`}
              >
                <div className="flex flex-col gap-3">
                  <div className={`${card.bgColor} p-3 rounded-lg w-fit`}>
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${card.color}`} />
                  </div>
                  <div>
                    <p className="font-semibold text-black text-xs sm:text-sm">{card.title}</p>
                    <p className={`text-lg sm:text-xl font-bold ${card.color} mt-1`}>{card.count}</p>
                    <p className="text-xs text-gray-500 mt-1">{card.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
