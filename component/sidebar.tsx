"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  KanbanSquare,
  MessageCircle,
  BarChart3,
  FolderPlus,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/Dashboard", icon: LayoutDashboard },
  { name: "Board", href: "/Board", icon: KanbanSquare },
  { name: "Chat", href: "/Chat", icon: MessageCircle },
  { name: "Analytics", href: "/Analytics", icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[260px] h-screen bg-white border-r border-slate-200 flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="h-[75px] flex items-center px-6 border-b border-slate-100">
        <Link href="/Dashboard" className="flex items-center gap-2 group">
          <span className="text-xl font-bold text-blue-600 transition-smooth group-hover:text-blue-700">
            CollabHub
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href === "/Board" && pathname.startsWith("/Board"));
          const stagger = ["stagger-1", "stagger-2", "stagger-3", "stagger-4"][index] ?? "stagger-1";

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 opacity-0 animate-slide-in-right ${stagger} ${
                active
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
              style={{ animationFillMode: "forwards" }}
            >
              <span className="flex items-center gap-3">
                <Icon size={20} className="flex-shrink-0" />
                {item.name}
              </span>
              <ChevronRight size={16} className="flex-shrink-0 text-slate-400 opacity-60" />
            </Link>
          );
        })}

        <div className="pt-4 mt-4 border-t border-slate-100">
          <Link
            href="/createproject"
            className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition-all duration-200 opacity-0 animate-slide-in-right stagger-5"
            style={{ animationFillMode: "forwards" }}
          >
            <FolderPlus size={20} className="flex-shrink-0" />
            Create Project
          </Link>
        </div>
      </nav>
    </aside>
  );
}
