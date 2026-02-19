"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Settings, Home } from "lucide-react";

export default function TopNavbar() {
  const pathname = usePathname();
  const isHome = pathname === "/Dashboard";

  return (
    <header className="w-full bg-white/95 backdrop-blur border-b border-slate-200/80 flex items-center justify-between px-6 py-4 min-h-[72px] transition-smooth">
      <Link
        href="/Dashboard"
        className="text-xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
      >
        CollabHub
      </Link>

      <nav className="flex gap-1">
        <Link
          href="/Dashboard"
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            isHome
              ? "bg-blue-50 text-blue-600"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <Home size={18} /> Home
        </Link>
        <Link
          href="/settings"
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            pathname === "/settings"
              ? "bg-blue-50 text-blue-600"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <Settings size={18} /> Settings
        </Link>
      </nav>

      <div className="flex items-center gap-4">
        <button
          type="button"
          className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          aria-label="Notifications"
        >
          <Bell size={22} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>
        <div
          className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-sm shadow-sm"
          aria-hidden
        >
          PB
        </div>
      </div>
    </header>
  );
}
