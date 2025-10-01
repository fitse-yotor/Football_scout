"use client"

import { AuthGuard } from "@/components/auth-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageSquare, Send } from "lucide-react"
import { useState } from "react"

export default function PlayerMessagesPage() {
  const [selectedChat, setSelectedChat] = useState(1)
  const [message, setMessage] = useState("")

  const conversations = [
    { id: 1, name: "Scout Michael Anderson", lastMessage: "Great performance last match!", time: "2h ago", unread: 2 },
    {
      id: 2,
      name: "Agent Sarah Williams",
      lastMessage: "I have some opportunities to discuss",
      time: "5h ago",
      unread: 0,
    },
    { id: 3, name: "Analytics Team", lastMessage: "Your latest report is ready", time: "1d ago", unread: 1 },
  ]

  const messages = [
    { id: 1, sender: "Scout Michael Anderson", text: "Hi! I watched your last match.", time: "10:30 AM", isOwn: false },
    { id: 2, sender: "You", text: "Thank you! I appreciate your feedback.", time: "10:32 AM", isOwn: true },
    {
      id: 3,
      sender: "Scout Michael Anderson",
      text: "Great performance last match! Your positioning was excellent.",
      time: "10:35 AM",
      isOwn: false,
    },
    { id: 4, sender: "You", text: "That means a lot. I've been working on it.", time: "10:37 AM", isOwn: true },
  ]

  return (
    <AuthGuard allowedRoles={["player"]}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-black mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
              Messages
            </h1>
            <p className="text-muted-foreground">Communicate with scouts, agents, and analysts.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Conversations List */}
            <Card className="lg:col-span-1">
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {conversations.map((conv) => (
                    <button
                      key={conv.id}
                      onClick={() => setSelectedChat(conv.id)}
                      className={`w-full p-4 text-left hover:bg-muted transition-colors ${
                        selectedChat === conv.id ? "bg-muted" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <MessageSquare className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-semibold text-sm truncate">{conv.name}</p>
                            {conv.unread > 0 && (
                              <span className="w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center flex-shrink-0">
                                {conv.unread}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{conv.lastMessage}</p>
                          <p className="text-xs text-muted-foreground mt-1">{conv.time}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Chat Area */}
            <Card className="lg:col-span-2">
              <CardContent className="p-0 flex flex-col h-[600px]">
                {/* Chat Header */}
                <div className="p-4 border-b border-border">
                  <h3 className="font-bold" style={{ fontFamily: "var(--font-montserrat)" }}>
                    {conversations.find((c) => c.id === selectedChat)?.name}
                  </h3>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isOwn ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[70%] ${msg.isOwn ? "order-2" : "order-1"}`}>
                        <div
                          className={`rounded-lg p-3 ${
                            msg.isOwn ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                          }`}
                        >
                          <p className="text-sm">{msg.text}</p>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 px-1">{msg.time}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-border">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type a message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          setMessage("")
                        }
                      }}
                    />
                    <Button size="icon">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
