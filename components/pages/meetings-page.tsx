"use client"

import { Phone, Clock, X, Copy, ChevronDown, ChevronUp, Share2, Calendar, User, Eye, ListTodo } from 'lucide-react'
import { Card } from "@/components/ui/card"
import { useState } from "react"

interface MeetingsPageProps {
  onBack: () => void
}

export default function MeetingsPage({ onBack }: MeetingsPageProps) {
  const [showModal, setShowModal] = useState(false)
  const [expandedMeeting, setExpandedMeeting] = useState<number | null>(null)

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
    {
      id: 3,
      customerName: "John Smith",
      email: "john@example.com",
      mobileNumber: "+91 98765 43212",
      time: "5:30 PM",
      date: "Tomorrow",
      minutesAgo: "New",
      agentName: "Bhanu",
      agentId: "AG001",
      participantDetails: "1 participant",
      meetingDetails: "Contract discussion",
      leadDetails: "Enterprise lead",
      meetingUrl: "https://meet.example.com/ghi789",
    },
  ]

  return (
    <div className="p-4 sm:p-6 space-y-6 pb-32 bg-white">
      <h1 className="text-2xl sm:text-3xl font-bold text-black">Meetings</h1>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-sm bg-white border border-gray-200 shadow-xl rounded-2xl p-6 space-y-4 animate-in fade-in zoom-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-black">Choose Meeting Type</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-black transition">
                <X className="w-6 h-6" />
              </button>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="w-full p-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-semibold flex items-center justify-center gap-3 transition-all shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Instant Meeting
            </button>

            <button
              onClick={() => setShowModal(false)}
              className="w-full p-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-xl font-semibold flex items-center justify-center gap-3 transition-all shadow-lg"
            >
              <Clock className="w-5 h-5" />
              Schedule Meeting
            </button>
          </Card>
        </div>
      )}

      {/* Upcoming Meetings Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-lg sm:text-xl text-black">Upcoming Meetings</h2>
          <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full font-semibold">
            {upcomingMeetings.length} meetings
          </span>
        </div>

        {upcomingMeetings.length > 0 ? (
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
                        <Calendar className="w-5 h-5 text-blue-600 flex-shrink-0" />
                        <h4 className="font-bold text-gray-900 text-sm sm:text-base truncate group-hover:text-blue-600 transition">{meeting.customerName}</h4>
                      </div>
                      {/* Time */}
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-blue-600 flex-shrink-0" />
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
        ) : (
          <Card className="p-8 text-center border-2 border-dashed border-gray-300 bg-gray-50">
            <div className="text-4xl mb-2">☕</div>
            <p className="text-gray-500">No meetings scheduled</p>
            <p className="text-sm text-gray-400">Schedule your first meeting to get started</p>
          </Card>
        )}
      </div>
    </div>
  )
}
