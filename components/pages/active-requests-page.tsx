"use client"

import { Phone, Video, ChevronDown, PhoneCall } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useState } from "react"

export default function ActiveRequestsPage() {
  const [expandedRequest, setExpandedRequest] = useState<number | null>(null)

  const activeRequests = [
    {
      id: 1,
      customerName: "Deep",
      mobileNumber: "+91 98765 43210",
      date: "Today",
      time: "1:15 PM",
      meetingType: "Live Call",
      agentName: "Bhanu",
      agentId: "AG001",
      status: "active",
      description: "Customer inquiry about product features",
    },
    {
      id: 2,
      customerName: "Chetan",
      mobileNumber: "+91 98765 43211",
      date: "Today",
      time: "3:45 PM",
      meetingType: "Scheduled Call",
      agentName: "Priya",
      agentId: "AG002",
      status: "active",
      description: "Follow-up on previous discussion",
    },
    {
      id: 3,
      customerName: "Ruchika",
      mobileNumber: "+91 98765 43212",
      date: "Today",
      time: "2:30 PM",
      meetingType: "Live Call",
      agentName: "Bhanu",
      agentId: "AG001",
      status: "active",
      description: "Demo session scheduled",
    },
    {
      id: 4,
      customerName: "Democall-1",
      mobileNumber: "+91 98765 43213",
      date: "Today",
      time: "4:00 PM",
      meetingType: "Scheduled Call",
      agentName: "Priya",
      agentId: "AG002",
      status: "active",
      description: "Pricing discussion",
    },
  ]

  return (
    <div className="p-4 sm:p-6 space-y-4 pb-32 bg-white">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-black">Active Requests</h1>
        <p className="text-sm text-gray-600 mt-1">{activeRequests.length} active requests</p>
      </div>

      <div className="space-y-3">
        {activeRequests.map((request) => (
          <Card
            onClick={() => setExpandedRequest(expandedRequest === request.id ? null : request.id)}
            key={request.id}
            className="p-4 bg-white border border-gray-200 shadow-md rounded-xl hover:shadow-lg transition-all"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-black text-sm">{request.customerName}</h4>
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  </div>
                  <div className="flex gap-3 mt-3">
                    <button className="flex-1 p-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold text-xs transition shadow-md flex items-center justify-center gap-1">
                      <PhoneCall className="w-4 h-4" />
                    </button>
                    <button className="flex-1 p-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold text-xs transition shadow-md flex items-center justify-center gap-1 line-through">
                      <Phone className="w-4 h-4" />
                    </button>
                  </div>

                </div>
                <p className="text-xs text-gray-600 mt-1">{request.mobileNumber}</p>


                {/* Expanded details section */}
                {expandedRequest === request.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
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
                      <p className="text-black font-semibold text-xs mt-1">
                        {request.agentName} ({request.agentId})
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <button
                className="p-2 hover:bg-gray-100 rounded-lg transition flex-shrink-0"
              >
                <ChevronDown
                  className={`w-5 h-5 text-gray-600 transition-transform duration-300 ${expandedRequest === request.id ? "rotate-180" : ""
                    }`}
                />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
