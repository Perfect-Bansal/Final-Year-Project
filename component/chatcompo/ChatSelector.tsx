"use client";

import React from "react";

export interface Chat {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread?: number;
}

interface ChatSelectorProps {
  chats: Chat[];
  activeChat: Chat;
  onSelectChat: (chat: Chat) => void;
}

export default function ChatSelector({
  chats,
  activeChat,
  onSelectChat,
}: ChatSelectorProps) {
  return (
    <div className="w-72 bg-white border-r flex flex-col">
      
      {/* Header */}
      <div className="p-4 border-b">
        <h2 className="font-semibold text-gray-800">My Chats</h2>
        <input
          type="text"
          placeholder="Search..."
          className="mt-3 w-full bg-gray-100 rounded-lg px-3 py-2 text-sm focus:outline-none"
        />
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => onSelectChat(chat)}
            className={`px-4 py-3 cursor-pointer border-b hover:bg-gray-100
              ${
                activeChat.id === chat.id
                  ? "bg-gray-100"
                  : "bg-white"
              }`}
          >
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-800">
                {chat.name}
              </span>
              <span className="text-xs text-gray-500">
                {chat.time}
              </span>
            </div>

            <div className="flex justify-between items-center mt-1">
              <p className="text-xs text-gray-600 truncate">
                {chat.lastMessage}
              </p>

              {chat.unread && (
                <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                  {chat.unread}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
