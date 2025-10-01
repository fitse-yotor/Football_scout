"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Send, Search, User } from "lucide-react"

export default function ManagerMessagesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedConversation, setSelectedConversation] = useState<string | null>("1")

  const conversations = [
    {
      id: "1",
      name: "Analytics Team",
      lastMessage: "The latest performance report is ready for review",
      time: "10 min ago",
      unread: 2,
    },
    {
      id: "2",
      name: "Head Scout",
      lastMessage: "Found a promising midfielder in the Ethiopian league",
      time: "1 hour ago",
      unread: 0,
    },
    {
      id: "3",
      name: "Abebe Bikila",
      lastMessage: "Thank you for the feedback on my performance",
      time: "2 hours ago",
      unread: 0,
    },
    {
      id: "4",
      name: "Player Agent",
      lastMessage: "Can we schedule a meeting to discuss contract terms?",
      time: "1 day ago",
      unread: 1,
    },
  ]

  const messages = [
    {
      id: "1",
      sender: "Analytics Team",
      content: "The latest performance report is ready for review. Abebe Bikila showed excellent progress.",
      time: "10:30 AM",
      isOwn: false,
    },
    {
      id: "2",
      sender: "You",
      content: "Great! I'll review it this afternoon. Can you also prepare the comparison with last month?",
      time: "10:35 AM",
      isOwn: true,
    },
    {
      id: "3",
      sender: "Analytics Team",
      content: "Absolutely, I'll have that ready by end of day.",
      time: "10:36 AM",
      isOwn: false,
    },
  ]

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: "var(--font-montserrat)" }}>
            Messages
          </h1>
          <p className="text-muted-foreground mt-1">Communicate with your team and players</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-250px)]">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Conversations</CardTitle>
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {filteredConversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedConversation === conv.id ? "bg-primary/10 border border-primary/20" : "hover:bg-muted"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-sm truncate">{conv.name}</h4>
                        {conv.unread > 0 && <Badge className="bg-primary text-primary-foreground">{conv.unread}</Badge>}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{conv.lastMessage}</p>
                      <p className="text-xs text-muted-foreground mt-1">{conv.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 flex flex-col">
            <CardHeader>
              <CardTitle>Analytics Team</CardTitle>
              <CardDescription>Active now</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex-1 space-y-4 overflow-y-auto mb-4">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        message.isOwn ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}
                    >
                      <p className="text-sm font-medium mb-1">{message.sender}</p>
                      <p className="text-sm">{message.content}</p>
                      <p className="text-xs opacity-70 mt-1">{message.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Textarea placeholder="Type your message..." rows={2} className="resize-none" />
                <Button className="bg-primary hover:bg-primary/90">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
