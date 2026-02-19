"use client";

import React, { useState } from "react";
import { FaPaperPlane, FaSmile, FaPaperclip } from "react-icons/fa";

// ✅ Import Navbar & Sidebar
import TopNavbar from "@/component/navbar";
import Sidebar from "@/component/sidebar";

// ✅ Import ChatSelector component
import ChatSelector, { Chat } from "@/component/chatcompo/ChatSelector";

interface Message {
  id: number;
  user: string;
  content: string;
  time: string;
  attachments?: string[];
}

export default function ChatPage() {

  const [chats] = useState<Chat[]>([
    { id: 1, name: "Project collaboration System", lastMessage: "Hey! How are you?", time: "12:25", unread: 2 },
    { id: 2, name: "Car selection", lastMessage: "Let’s meet tomorrow", time: "12:20" },
    { id: 3, name: "Finance Management", lastMessage: "Files uploaded", time: "11:58", unread: 1 },
    { id: 4, name: "Branch Verse", lastMessage: "Okay 👍", time: "11:40" },
  ]);

  const [activeChat, setActiveChat] = useState<Chat>(chats[0]);


  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");

  const handleSend = () => {
    if (!newMessage.trim()) return;

    const msg: Message = {
      id: Date.now(),
      user: "You",
      content: newMessage,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, msg]);
    setNewMessage("");
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <TopNavbar />
      <div className="flex flex-1 overflow-hidden">

   
        <Sidebar />

   
        <div className="flex flex-1">

          {/* ✅ CHAT SELECTOR (LEFT) */}
          <ChatSelector
            chats={chats}
            activeChat={activeChat}
            onSelectChat={setActiveChat}
          />

         
          <div className="flex flex-col flex-1">

            {/* Chat Header */}
            <div className="bg-white border-b px-6 py-4 flex justify-between items-center">
              <div>
                <h1 className="text-lg font-semibold text-gray-800">
                  {activeChat.name}
                </h1>
                <p className="text-sm text-gray-500">
                  Team discussion
                </p>
              </div>
              <span className="text-sm text-green-600 font-medium">
                ● Active
              </span>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {messages.length === 0 && (
                <p className="text-center text-gray-700 mt-10">
                  No messages yet. Start the conversation 👋
                </p>
              )}

              {messages.map((msg) => (
                <div key={msg.id} className="flex items-start gap-3 mb-4">

                  {/* Avatar */}
                  <div className="bg-blue-600 text-white rounded-full h-9 w-9 flex items-center justify-center font-semibold">
                    {msg.user[0]}
                  </div>

                  {/* Message Bubble */}
                  <div className="max-w-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-gray-800">
                        {msg.user}
                      </span>
                      <span className="text-xs text-gray-400">
                        {msg.time}
                      </span>
                    </div>

                    <div className="bg-white rounded-xl px-4 py-2 shadow-sm text-gray-800">
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="bg-white border-t px-4 py-3 flex items-center gap-3">
              <button className="text-gray-700 hover:text-gray-600">
                <FaSmile size={20} />
              </button>

              <button className="text-gray-600 hover:text-gray-600">
                <FaPaperclip size={20} />
              </button>

              <input
                type="text"
                className="flex-1 bg-gray-100 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600"
                placeholder="Type your message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />

              <button
                onClick={handleSend}
                className="bg-blue-600 hover:bg-blue-700 text-gray-700 p-3 rounded-full"
              >
                <FaPaperPlane size={14} />
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
