"use client"

import { Search, Copy, Plus, RotateCw, X, ChevronRight, Video, Share2, Download, MessageCircle, Clock, Star, Eye, FileText, CheckCircle, PhoneCall, MoreVertical, Zap, Edit, Send, ChevronDown, Ban, MessageSquareMore, Calendar, DollarSign, Paperclip } from 'lucide-react'
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Button } from "@/components/ui/button"

interface LeadsPageProps {
  onBack: () => void
}

interface Activity {
  type: "video_call" | "schedule" | "cloud_call" | "feedback" | "sale"
  time: string
  date: string
  description: string
  attendedBy?: string
  source?: string
  viewForm?: boolean
  rating?: number
}

interface Lead {
  id: number
  name: string
  phone: string
  email: string
  time: string
  unread: number
  status: "active" | "inactive"
  owner?: string
  type?: string
  activities: Activity[]
}

export default function LeadsPage({ onBack }: LeadsPageProps) {
  const [selectedLead, setSelectedLead] = useState<number | null>(null)
  const [showLeadDetail, setShowLeadDetail] = useState(false)
  const [filterOwner, setFilterOwner] = useState("Owner: Not Assigned")
  const [filterType, setFilterType] = useState("All")
  const [restIcons, setRestIcons] = useState(false)
  const [newLeadName, setNewLeadName] = useState("")
  const [newLeadPhone, setNewLeadPhone] = useState("")
  const [showAddLeadForm, setShowAddLeadForm] = useState(false)
  const [showActionPanel, setShowActionPanel] = useState(false)
  const [messageInput, setMessageInput] = useState("")

  const leads: Lead[] = [
    {
      id: 1,
      name: "Deep Malik",
      phone: "+917576633856",
      email: "deep@example.com",
      time: "1 hour ago",
      unread: 0,
      status: "active",
      owner: "Not Assigned",
      type: "Sales",
      activities: [
        {
          type: "video_call",
          time: "10:38 AM",
          date: "Nov 14, 2025",
          description: "Video call",
          attendedBy: "Video AI Assistant",
          source: "Source",
          viewForm: true,
          rating: 0,
        },
        {
          type: "video_call",
          time: "10:39 AM",
          date: "Nov 14, 2025",
          description: "Video call",
          attendedBy: "Video AI Assistant",
          source: "Source",
          viewForm: true,
          rating: 0,
        },
        {
          type: "video_call",
          time: "10:41 AM",
          date: "Nov 14, 2025",
          description: "Video call",
          attendedBy: "Video AI Assistant",
          source: "Source",
          viewForm: true,
          rating: 0,
        },
        {
          type: "video_call",
          time: "10:47 AM",
          date: "Nov 14, 2025",
          description: "Video call",
          attendedBy: "Video AI Assistant",
          source: "Source",
          viewForm: true,
          rating: 0,
        },
      ],
    },
    {
      id: 2,
      name: "Karishma",
      phone: "+917042088449",
      email: "karishma@example.com",
      time: "18 hours ago",
      unread: 0,
      status: "active",
      owner: "Not Assigned",
      type: "Support",
      activities: [],
    },
    {
      id: 3,
      name: "Bhanu Jangid",
      phone: "+917734866092",
      email: "bhanu@example.com",
      time: "20 hours ago",
      unread: 0,
      status: "active",
      owner: "Not Assigned",
      type: "Sales",
      activities: [],
    },
    {
      id: 4,
      name: "Deep Malik",
      phone: "+917564856846",
      email: "deep2@example.com",
      time: "1 day ago",
      unread: 1,
      status: "active",
      owner: "Not Assigned",
      type: "Sales",
      activities: [],
    },
    {
      id: 5,
      name: "Ruchika",
      phone: "+917856345645",
      email: "ruchika@example.com",
      time: "2 days ago",
      unread: 4,
      status: "active",
      owner: "Not Assigned",
      type: "Support",
      activities: [],
    },
    {
      id: 6,
      name: "Chetan",
      phone: "+918800000000",
      email: "chetan@example.com",
      time: "2 days ago",
      unread: 0,
      status: "active",
      owner: "Not Assigned",
      type: "Sales",
      activities: [],
    },
  ]

  const selectedLeadData = leads.find((l) => l.id === selectedLead)

  if (showAddLeadForm) {
    return (
      <div className="bg-white/90 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 backdrop-blur-lg transition-all">
        {/* <button
          onClick={() => setShowAddLeadForm(false)}
          className="flex items-center gap-2 text-foreground hover:text-muted-foreground transition font-medium mb-4"
        >
          <ChevronRight className="w-5 h-5 rotate-180" />
          Back to Leads
        </button> */}

        <Card className="p-4 sm:p-6 bg-card border border-border shadow-md rounded-2xl max-w-md w-[90vw]">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6">Add New Lead</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Lead Name</label>
              <Input
                placeholder="Enter lead name"
                value={newLeadName}
                onChange={(e) => setNewLeadName(e.target.value)}
                className="w-full rounded-lg border-border shadow-sm text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
              <Input
                placeholder="Enter phone number"
                value={newLeadPhone}
                onChange={(e) => setNewLeadPhone(e.target.value)}
                className="w-full rounded-lg border-border shadow-sm text-sm"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                onClick={() => setShowAddLeadForm(false)}
                className="flex-1 p-3 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-lg font-semibold transition text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowAddLeadForm(false)
                  setNewLeadName("")
                  setNewLeadPhone("")
                }}
                className="flex-1 p-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition text-sm"
              >
                Add Lead
              </button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  if (showLeadDetail && selectedLeadData) {
    return (
      <div className="p-0 pb-32 bg-background">
        {/* Header Section */}
        <div className="sticky top-0 z-20 bg-card border-b border-border px-3 sm:px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3 flex-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#f3f4f6] flex items-center justify-center text-[#999] font-bold text-sm sm:text-base flex-shrink-0 border-2 border-[#ddd]">
                {selectedLeadData.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg sm:text-2xl font-bold text-foreground truncate">{selectedLeadData.name}</h2>
                <p className="text-muted-foreground text-xs sm:text-sm truncate">{selectedLeadData.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button className="p-2 hover:bg-secondary rounded-lg transition">
                <Download className="w-5 h-5 text-foreground" />
              </button>
              <button className="p-2 hover:bg-secondary rounded-lg transition">
                <Ban className="w-5 h-5 text-destructive" />
              </button>
            </div>
          </div>

          {/* Dropdowns */}
          {/*<div className="flex gap-2 flex-wrap">
            <select className="px-3 py-2 text-xs sm:text-sm bg-card border border-border rounded-lg text-foreground hover:bg-secondary transition cursor-pointer">
              <option>Owner: Not Assigned</option>
              <option>Owner: Assigned</option>
            </select>
            <select className="px-3 py-2 text-xs sm:text-sm bg-card border border-border rounded-lg text-foreground hover:bg-secondary transition cursor-pointer">
              <option>All</option>
              <option>Sales</option>
              <option>Support</option>
            </select>
          </div>*/}
        </div>

        {/* Activities Timeline */}
        <div className="px-3 sm:px-6 py-6 space-y-4">
          {selectedLeadData.activities.length > 0 ? (
            selectedLeadData.activities.map((activity, idx) => (
              <div key={idx} className="relative">
                <div className="flex gap-4">
                  <div className="text-right pt-1 flex-shrink-0 w-16">
                    <p className="text-xs sm:text-sm text-muted-foreground font-medium">{activity.time}</p>
                  </div>
                  <div className="flex-1">
                    <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-3 sm:p-4 border border-blue-200 dark:border-blue-900">
                      <div className="flex items-start gap-3">
                        <Video className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm sm:text-base font-medium text-foreground">
                            <a href="#" className="text-blue-600 hover:underline">
                              Video call
                            </a>
                            {" - attended by "}
                            <span className="text-foreground">{activity.attendedBy}</span>
                          </p>
                          <div className="flex flex-wrap items-center gap-1 mt-2 text-xs text-muted-foreground">
                            {activity.source && (
                              <>
                                <FileText className="w-3 h-3" />
                                <span>{activity.source}</span>
                              </>
                            )}
                            {activity.viewForm && (
                              <>
                                <span>•</span>
                                <Eye className="w-3 h-3" />
                                <span>View Form</span>
                              </>
                            )}
                            <span>•</span>
                            <span>{activity.date}</span>
                            <span>{activity.time}</span>
                          </div>
                          <div className="flex gap-1 mt-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${i < (activity.rating || 0) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No activities yet</p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="fixed bottom-0 bg-card border-t border-border px-3 sm:px-6 py-4 space-y-4 overflow-scroll w-full">
          {/* First row of buttons */}
          {restIcons && <div className="flex gap-2 transition-all overflow-scroll px-2">
            <button className="flex flex-col justify-center items-center gap-2 px-2 py-1 text-[#333] border-2 border-[#e1e1e1] rounded-lg text-xs sm:text-xs font-semibold hover:border-[#333] transition-all bg-[#f7f7f7] shadow-sm">
              <span><Video className="w-4 h-4" /></span>
              <span className='w-[70px]'>Call Now</span>
            </button>
            <button className="flex flex-col justify-center items-center gap-2 px-2 py-1 text-[#333] border-2 border-[#e1e1e1] rounded-lg text-xs sm:text-xs font-semibold hover:border-[#333] transition-all bg-[#f7f7f7] shadow-sm">
              <Calendar className="w-4 h-4" />
              <span className='w-[70px]'>Call Later</span>
            </button>
            <button className="flex flex-col justify-center items-center gap-2 px-2 py-1 text-[#333] border-2 border-[#e1e1e1] rounded-lg text-xs sm:text-xs font-semibold hover:border-[#333] transition-all bg-[#f7f7f7] shadow-sm">
              <MessageSquareMore className="w-4 h-4" />
              <span className='w-[70px]'>Feedback</span>
            </button>
            <button className="flex flex-col justify-center items-center gap-2 px-2 py-1 text-[#333] border-2 border-[#e1e1e1] rounded-lg text-xs sm:text-xs font-semibold hover:border-[#333] transition-all bg-[#f7f7f7] shadow-sm">
              <DollarSign className="w-4 h-4" />
              <span className='w-[70px]'>Sale</span>
            </button>

            {/* Status and Type dropdowns */}
            <div className="flex gap-2 flex-wrap flex-row">
              <select className="px-3 py-2 text-xs sm:text-xs bg-card border border-border rounded-lg text-foreground hover:bg-secondary transition cursor-pointer w-[120px]">
                <option>Status: None</option>
              </select>
              <select className="px-3 py-2 text-xs sm:text-xs bg-card border border-border rounded-lg text-foreground hover:bg-secondary transition cursor-pointer w-[120px]">
                <option>Type: None</option>
              </select>
            </div>
          </div>}


          {/* Message input */}
          <div className="flex gap-2 flex-col">
            <div className="flex gap-2 items-center justify-between">
              <div>
                <button onClick={() => setRestIcons(!restIcons)} className={`${restIcons === true ? "rotate-45" : "rotate-0"} transition-all`}>
                  <Plus />
                </button>
              </div>
              <Input
                placeholder="Enter message"
                className="flex-1 rounded-lg border-border text-sm"
              />
              <button className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition flex-shrink-0">
                <Send className="w-4 h-4" />
              </button>
            </div>

            <div className='flex justify-between items-center'>

              {/* Whatsapp Template and Attach file Option */}

              <div className="flex gap-3">
                <button className="flex-1 text-black text-xs sm:text-sm font-semibold transition">
                  <Paperclip />
                </button>
                <button className="flex-1 text-xs sm:text-sm font-semibold transition">
                  What
                </button>
              </div>


              {/* Notes and Email buttons */}
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 bg-yellow-100 hover:bg-yellow-200 dark:bg-yellow-950 dark:hover:bg-yellow-900 text-yellow-900 dark:text-yellow-100 rounded-lg text-xs sm:text-sm font-semibold transition">
                  Add as Notes
                </button>
                <button className="flex-1 px-4 py-2 bg-blue-100 hover:bg-blue-200 dark:bg-blue-950 dark:hover:bg-blue-900 text-blue-900 dark:text-blue-100 rounded-lg text-xs sm:text-sm font-semibold transition">
                  Send as Email
                </button>
              </div>
            </div>
          </div>

          {/* Notes and Email buttons */}
          <div className="flex gap-2">
            <button className="flex-1 px-4 py-2 bg-yellow-100 hover:bg-yellow-200 dark:bg-yellow-950 dark:hover:bg-yellow-900 text-yellow-900 dark:text-yellow-100 rounded-lg text-xs sm:text-sm font-semibold transition">
              Add as Notes
            </button>
            <button className="flex-1 px-4 py-2 bg-blue-100 hover:bg-blue-200 dark:bg-blue-950 dark:hover:bg-blue-900 text-blue-900 dark:text-blue-100 rounded-lg text-xs sm:text-sm font-semibold transition">
              Send as Email
            </button>
          </div>

          {/* Add Task button */}
          {/*<button className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" />
            Add Task
          </button>*/}
        </div>
      </div>
    )
  }

  return (
    <div className="p-3 sm:p-6 space-y-4 pb-32 bg-background">
      {/* Header with title and actions */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2">
            <MessageCircle className="w-6 h-6" />
            Conversations
          </h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowAddLeadForm(true)}
            className="p-2 hover:bg-secondary rounded-lg transition border border-border"
          >
            <Plus className="w-5 h-5 text-foreground" />
          </button>
          <button className="p-2 hover:bg-secondary rounded-lg transition border border-border">
            <RotateCw className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search across conversation and leads..."
          className="pl-12 rounded-lg border-border text-sm"
        />
      </div>

      {/* Leads list */}
      <div className="space-y-2 mt-4">
        {leads.map((lead) => (
          <div
            key={lead.id}
            onClick={() => {
              setSelectedLead(lead.id)
              setShowLeadDetail(true)
            }}
            className="p-4 cursor-pointer hover:bg-secondary/50 transition-colors border-b border-border group"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="relative w-12 h-12 rounded-full border-2 border-[#ddd] text-[#999] bg-[#f3f4f6] flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {lead.name[0]}

                  {lead.unread > 0 && (
                    <span className="inline-flex items-center justify-center w-6 h-6 bg-black dark:bg-white text-white dark:text-black text-xs rounded-full font-bold flex-shrink-0 absolute top-0 right-0 translate-x-1/2 -translate-y-1/2">
                      {lead.unread}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">

                  <h3 className="font-bold text-foreground text-base truncate">{lead.name}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mt-0.5">
                    <span className="truncate">{lead.phone}</span>
                    <Copy className="w-4 h-4 cursor-pointer hover:text-foreground flex-shrink-0 transition" />
                  </div>
                </div>
              </div>
              <div className="text-right flex-shrink-0 flex items-center gap-2">
                <div>
                  <p className="text-xs text-muted-foreground">{lead.time}</p>
                </div>
                <Ban className="w-5 h-5 text-destructive group-hover:text-destructive/80 transition flex-shrink-0" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
