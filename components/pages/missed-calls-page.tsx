'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, Filter, Phone } from 'lucide-react'
import { Card } from '@/components/ui/card'

export default function MissedCallsPage() {
  const [activeTab, setActiveTab] = useState<'live' | 'scheduled'>('live')
  const [expandedFilter, setExpandedFilter] = useState(false)
  const [filterAgentType, setFilterAgentType] = useState('agent')
  const [dateFrom, setDateFrom] = useState('11/14/2025')
  const [dateTo, setDateTo] = useState('11/15/2025')

  const missedLiveCalls = [
    {
      id: 1,
      date: 'Nov 15, 2025',
      phoneNumber: '+919107611700',
      time: '10:58 AM',
      timeAgo: '4 hours ago',
      type: 'Conference',
      conversationId: 'ecc188da-9ae1-4bb1-b075-d217b86080e9',
    },
    {
      id: 2,
      date: 'Nov 14, 2025',
      phoneNumber: '+917985269767',
      time: '6:01 PM',
      timeAgo: '21 hours ago',
      type: 'Conference',
      conversationId: 'd6122bcc-082f-4068-9e2b-4be60e644583',
    },
    {
      id: 3,
      date: 'Nov 14, 2025',
      phoneNumber: '+919406742660',
      time: '5:45 PM',
      timeAgo: '22 hours ago',
      type: 'Conference',
      conversationId: 'a1234bcd-567e-4891-9f2b-7be60e644xyz',
    },
  ]

  const missedScheduledCalls = [
    {
      id: 1,
      date: 'Nov 15, 2025',
      phoneNumber: '+918777762719',
      time: '2:59 PM',
      timeAgo: '15 mins ago',
      type: 'Schedule meeting',
      widget: 'RD Widget for RD.in',
      conversationId: 'faa216e4-9119-4fd2-bfa7-25922a767b1b',
    },
    {
      id: 2,
      date: 'Nov 15, 2025',
      phoneNumber: '+919866446546',
      time: '2:57 PM',
      timeAgo: '17 mins ago',
      type: 'Schedule meeting',
      widget: 'RD Widget for RD.in',
      conversationId: 'a441236a-ddee-4117-8d6f-5bf219e97806',
    },
    {
      id: 3,
      date: 'Nov 15, 2025',
      phoneNumber: '+918347166972',
      time: '2:52 PM',
      timeAgo: '21 mins ago',
      type: 'Schedule meeting',
      widget: 'RD Widget for RD.in',
      conversationId: 'daa06f6d-1690-4aef-afa9-ef7eed407cce',
    },
  ]

  const calls = activeTab === 'live' ? missedLiveCalls : missedScheduledCalls
  const callCount = activeTab === 'live' ? 15 : 123

  // Group calls by date
  const groupedCalls = calls.reduce(
    (acc, call) => {
      const existingDate = acc.find((group) => group.date === call.date)
      if (existingDate) {
        existingDate.calls.push(call)
      } else {
        acc.push({ date: call.date, calls: [call] })
      }
      return acc
    },
    [] as { date: string; calls: typeof calls }[]
  )

  return (
    <div className="p-3 sm:p-6 space-y-4 pb-32 bg-white">
      {/* Tabs */}
      <div className="flex justify-between border-b-2 border-gray-200 pb-0">
        <button
          onClick={() => setActiveTab('live')}
          className={`pb-3 font-bold text-sm sm:text-base transition-all relative ${
            activeTab === 'live'
              ? 'text-black border-b-2 border-black'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Missed Live Calls
        </button>
        <button
          onClick={() => setActiveTab('scheduled')}
          className={`pb-3 font-bold text-sm sm:text-base transition-all relative ${
            activeTab === 'scheduled'
              ? 'text-black border-b-2 border-black'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Missed Scheduled Calls
        </button>
      </div>

      {/* Header with Count and Filter */}
      <Card className="p-3 sm:p-4 bg-white border-2 border-gray-200 rounded-2xl flex items-center justify-between">
        <div className="flex items-center justify-between w-full relative">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm sm:text-lg">{callCount}</span>
          </div>
          <h3 className="font-bold text-sm sm:text-lg text-black">
            Missed {activeTab === 'live' ? 'Live' : 'Scheduled'} Calls
          </h3>
           <button
          onClick={() => setExpandedFilter(!expandedFilter)}
          className="p-2 hover:bg-gray-100 rounded-lg transition relative"
        >
          <Filter className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
        </button>
        </div>
       
      </Card>

      {/* Filter Modal */}
      {expandedFilter && (
        <Card className="p-4 sm:p-6 bg-white border-2 border-[#ddd] rounded-2xl shadow-lg space-y-4 animate-in fade-in duration-200 max-w-[70%] absolute top-50 right-4 z-50">
          <div className="flex gap-2">
            <button
              onClick={() => setFilterAgentType('agent')}
              className={`flex-1 p-2 sm:p-3 rounded-lg font-semibold text-xs sm:text-sm transition-all ${
                filterAgentType === 'agent'
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Agent
            </button>
            <button
              onClick={() => setFilterAgentType('participant')}
              className={`flex-1 p-2 sm:p-3 rounded-lg font-semibold text-xs sm:text-sm transition-all ${
                filterAgentType === 'participant'
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Participant
            </button>
          </div>

          <div className="space-y-2">
            <label className="block font-semibold text-xs sm:text-sm text-gray-700">Select Date Range</label>
            <div className="flex gap-2 items-center w-full">
              <input
                type="text"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="flex-1 p-2 sm:p-3 border-2 border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:border-black w-[40%]"
                placeholder="MM/DD/YYYY"
              />
              <span className="text-gray-600 font-bold">-</span>
              <input
                type="text"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="flex-1 p-2 sm:p-3 border-2 border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:border-black w-[40%]"
                placeholder="MM/DD/YYYY"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 p-2 sm:p-3 bg-black hover:bg-gray-900 text-white rounded-lg font-semibold text-xs sm:text-sm transition">
              Apply
            </button>
            <button
              onClick={() => setExpandedFilter(false)}
              className="flex-1 p-2 sm:p-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-semibold text-xs sm:text-sm transition"
            >
              Close
            </button>
          </div>
        </Card>
      )}

      {/* Timeline */}
      <div className="space-y-4">
        {groupedCalls.map((group) => (
          <div key={group.date}>
            {/* Date Header */}
            <div className="flex justify-center mb-4">
              <div className="px-4 py-2 bg-white border-2 border-gray-300 rounded-full font-bold text-sm sm:text-base text-gray-700">
                {group.date}
              </div>
            </div>

            {/* Timeline Line and Calls */}
            <div className="space-y-4 relative">
              {/* Vertical Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300"></div>

              {group.calls.map((call) => (
                <div key={call.id} className="flex gap-4 relative">
                  {/* Timeline Dot */}
                  <div className="flex flex-col items-center pt-1.5 flex-shrink-0">
                    <div className="w-4 h-4 rounded-full bg-orange-500 border-4 border-white relative z-10"></div>
                  </div>

                  {/* Time */}
                  <div className="text-xs sm:text-sm text-gray-600 font-semibold pt-1 w-20 flex-shrink-0">
                    {call.time}
                    <br />
                    <span className="text-gray-500">{call.timeAgo}</span>
                  </div>

                  {/* Call Card */}
                  <div className="flex-1 pt-1">
                    <Card className="p-3 sm:p-4 bg-white border-2 border-gray-200 rounded-xl space-y-2 hover:shadow-md transition">
                      <p className="font-bold text-sm sm:text-base text-gray-900">{call.phoneNumber}</p>
                      <div className="bg-orange-50 p-2 sm:p-3 rounded-lg space-y-1 text-xs sm:text-sm">
                        <p>
                          <span className="font-bold">Type:</span> {call.type}
                        </p>
                        {'widget' in call && (
                          <p>
                            <span className="font-bold">Widget:</span> {call.widget}
                          </p>
                        )}
                        <p>
                          <span className="font-bold">Conversation Id:</span>{' '}
                          <span className="text-gray-600 break-all">{call.conversationId}</span>
                        </p>
                      </div>
                      <button className="w-full p-2 sm:p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold text-xs sm:text-sm transition">
                        Follow Up
                      </button>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
