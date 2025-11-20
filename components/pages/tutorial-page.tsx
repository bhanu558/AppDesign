"use client"

import { Play } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function TutorialPage() {
  const tutorials = [
    {
      id: 1,
      title: "Getting Started with SaleAssist",
      description: "Learn the basics of SaleAssist platform and how to navigate the app interface",
      duration: "5:30",
      thumbnail: "bg-gradient-to-br from-blue-400 to-blue-600",
      videoUrl: "#",
    },
    {
      id: 2,
      title: "Managing Your Leads",
      description: "How to add, organize, and track your leads effectively in the system",
      duration: "8:15",
      thumbnail: "bg-gradient-to-br from-green-400 to-green-600",
      videoUrl: "#",
    },
    {
      id: 3,
      title: "Scheduling Meetings",
      description: "Schedule and manage meetings with your customers using the calendar feature",
      duration: "6:45",
      thumbnail: "bg-gradient-to-br from-purple-400 to-purple-600",
      videoUrl: "#",
    },
    {
      id: 4,
      title: "Using the Calendar",
      description: "Master the calendar view, plan your day, and organize your schedule",
      duration: "7:20",
      thumbnail: "bg-gradient-to-br from-orange-400 to-orange-600",
      videoUrl: "#",
    },
    {
      id: 5,
      title: "Call Management",
      description: "Best practices for managing calls, follow-ups, and customer interactions",
      duration: "9:10",
      thumbnail: "bg-gradient-to-br from-red-400 to-red-600",
      videoUrl: "#",
    },
    {
      id: 6,
      title: "Advanced Features",
      description: "Explore advanced SaleAssist features to boost your productivity and sales",
      duration: "10:00",
      thumbnail: "bg-gradient-to-br from-indigo-400 to-indigo-600",
      videoUrl: "#",
    },
    {
      id: 7,
      title: "AI-Powered Insights",
      description: "Leverage AI-powered insights to analyze customer interactions and improve performance",
      duration: "8:45",
      thumbnail: "bg-gradient-to-br from-pink-400 to-pink-600",
      videoUrl: "#",
    },
    {
      id: 8,
      title: "Integration & Automation",
      description: "Integrate SaleAssist with your tools and automate workflows for efficiency",
      duration: "11:20",
      thumbnail: "bg-gradient-to-br from-cyan-400 to-cyan-600",
      videoUrl: "#",
    },
  ]

  return (
    <div className="p-4 sm:p-6 space-y-6 pb-32 bg-white">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-black">SaleAssist Tutorials</h1>
        <p className="text-sm text-gray-600 mt-1">
          Learn how to use SaleAssist features to maximize your sales potential
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tutorials.map((tutorial) => (
          <Card
            key={tutorial.id}
            className="overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 border border-gray-200 shadow-md bg-white rounded-2xl group hover:scale-105 transform"
          >
            <div
              className={`${tutorial.thumbnail} h-40 sm:h-48 flex items-center justify-center relative overflow-hidden`}
            >
              <button className="p-3 bg-white/90 hover:bg-white text-black rounded-full shadow-lg transition-all transform group-hover:scale-125">
                <Play className="w-6 h-6 fill-black" />
              </button>
              <span className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded font-semibold">
                {tutorial.duration}
              </span>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-black text-sm sm:text-base line-clamp-2">{tutorial.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 line-clamp-2">{tutorial.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
