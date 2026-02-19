"use client";

import React, { useEffect, useState } from "react";
import TopNavbar from "@/component/navbar";
import Sidebar from "@/component/sidebar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getProjects, type Project } from "@/app/services/projectApi";
import { FolderPlus, TrendingUp, ListTodo } from "lucide-react";

const tasks = [
  { title: "Fix onboarding UI bug", project: "Collab Platform Revamp", due: "Today", priority: "High" },
  { title: "Review mobile app design", project: "Mobile App MVP", due: "Tomorrow", priority: "Medium" },
  { title: "Prepare AI model report", project: "AI Research Paper", due: "This Week", priority: "High" },
];

const announcements = [
  "System maintenance scheduled for Jan 30.",
  "New collaboration features launching soon.",
  "Update your profile for better recommendations.",
];

const trending = [
  { title: "UI Design System", members: 6 },
  { title: "Mental Health App", members: 9 },
  { title: "Blockchain Identity Tool", members: 4 },
];

function getPriorityColor(priority: string) {
  if (priority === "High") return "bg-red-100 text-red-700 border-red-200";
  if (priority === "Medium") return "bg-amber-100 text-amber-700 border-amber-200";
  return "bg-emerald-100 text-emerald-700 border-emerald-200";
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function Dashboard() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchProjects = async () => {
      try {
        const res = await getProjects();
        if (!mounted) return;
        if (res.success && res.data?.projects) {
          setProjects(res.data.projects);
        }
      } catch {
        if (mounted) setError("Failed to load projects.");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchProjects();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="flex min-h-screen bg-[#f5f7fb]">
     
      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar />

        <main className="flex-1 grid grid-cols-12 gap-6 md:gap-8 p-6 md:p-8 overflow-auto">
          {/* Left column */}
          <div className="col-span-12 lg:col-span-8 space-y-6 md:space-y-8">
            {/* Metrics */}
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <div
                className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm opacity-0 animate-slide-up hover:shadow-md transition-all duration-300"
                style={{ animationDelay: "0.05s", animationFillMode: "forwards" }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-50">
                    <FolderPlus size={22} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-500">Active Projects</h3>
                    <p className="text-2xl md:text-3xl font-bold text-slate-800">
                      {loading ? "…" : projects.length}
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm opacity-0 animate-slide-up hover:shadow-md transition-all duration-300"
                style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-50">
                    <ListTodo size={22} className="text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-500">Pending Tasks</h3>
                    <p className="text-2xl md:text-3xl font-bold text-slate-800">{tasks.length}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Projects */}
            <div
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden opacity-0 animate-slide-up hover:shadow-md transition-shadow duration-300"
              style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}
            >
              <div className="p-6 border-b border-slate-100">
                <h3 className="text-xl font-semibold text-slate-800">Your Active Projects</h3>
                <p className="text-sm text-slate-500 mt-0.5">Open a project to view details or go to its board</p>
              </div>
              <div className="p-6 max-h-[380px] overflow-y-auto">
                {error && (
                  <p className="text-red-600 text-sm mb-4">{error}</p>
                )}
                {loading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-28 rounded-xl skeleton-shimmer" />
                    ))}
                  </div>
                ) : projects.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-slate-500 mb-4">No projects yet.</p>
                    <Link
                      href="/createproject"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
                    >
                      <FolderPlus size={18} /> Create your first project
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {projects.map((p, index) => (
                      <div
                        key={p._id}
                        className="p-5 rounded-xl bg-slate-50/80 border border-slate-100 hover:bg-white hover:border-slate-200 hover:shadow-sm transition-all duration-200 cursor-pointer group opacity-0 animate-slide-up"
                        style={{
                          animationDelay: `${0.2 + index * 0.04}s`,
                          animationFillMode: "forwards",
                        }}
                        onClick={() => router.push(`/Project-overview/${p._id}`)}
                      >
                        <div className="flex justify-between items-start gap-4">
                          <div className="min-w-0 flex-1">
                            <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-blue-50 text-blue-700">
                              {p.category || "Project"}
                            </span>
                            <h4 className="text-lg font-semibold text-slate-800 mt-2 group-hover:text-blue-600 transition-colors">
                              {p.name}
                            </h4>
                            <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                              {p.description || "No description"}
                            </p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              router.push(`/Project-overview/${p._id}`);
                            }}
                            className="flex-shrink-0 px-4 py-2 rounded-xl bg-slate-800 text-white text-sm font-medium hover:bg-slate-700 transition-colors"
                          >
                            Open →
                          </button>
                        </div>
                        <div className="mt-4">
                          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                              style={{ width: `${p.progress ?? 0}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-sm mt-2 text-slate-500">
                            <span>Progress: {p.progress ?? 0}%</span>
                            <span>⏳ {formatDate(p.endDate)}</span>
                          </div>
                        </div>
                        <p className="mt-2 text-sm font-medium text-slate-600">
                          Priority: <span className="text-slate-800">{p.priority}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Tasks */}
            <div
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden opacity-0 animate-slide-up"
              style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
            >
              <div className="p-6 border-b border-slate-100">
                <h3 className="text-xl font-semibold text-slate-800">Tasks Assigned to You</h3>
              </div>
              <div className="p-6 max-h-[280px] overflow-y-auto">
                <div className="space-y-3">
                  {tasks.map((t, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-slate-50/80 border-l-4 hover:bg-slate-50 transition-colors"
                      style={{
                        borderLeftColor:
                          t.priority === "High" ? "#dc2626" : t.priority === "Medium" ? "#d97706" : "#059669",
                      }}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h4 className="font-medium text-slate-800 text-sm">{t.title}</h4>
                          <p className="text-xs text-slate-500 mt-1">
                            Project: <span className="font-medium text-slate-700">{t.project}</span>
                          </p>
                        </div>
                        <span className={`px-2 py-1 rounded-lg text-xs font-medium border ${getPriorityColor(t.priority)}`}>
                          {t.priority}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-2">Due: {t.due}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="col-span-12 lg:col-span-4 space-y-6 md:space-y-8">
            <div
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden opacity-0 animate-slide-in-right"
              style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
            >
              <div className="p-6 border-b border-slate-100">
                <h4 className="font-semibold text-slate-800 text-lg">Announcements</h4>
              </div>
              <ul className="p-6 space-y-2 max-h-[240px] overflow-y-auto">
                {announcements.map((a, i) => (
                  <li
                    key={i}
                    className="p-3 rounded-xl bg-slate-50 text-slate-600 text-sm hover:bg-slate-100 transition-colors"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden opacity-0 animate-slide-in-right"
              style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
            >
              <div onClick={()=>{
                router.push("/onboarding")
              }} className="p-6 border-b border-slate-100">
                <h4 className="font-semibold text-slate-800 text-lg flex items-center gap-2">
                  <TrendingUp size={20} className="text-slate-500" /> Trending Projects
                </h4>
              </div>
              <div className="p-6 space-y-4 max-h-[240px] overflow-y-auto">
                {trending.map((t, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-sm transition-all"
                  >
                    <h4 className="font-medium text-slate-800">{t.title}</h4>
                    <p className="text-sm text-slate-500 mt-0.5">{t.members} members involved</p>
                    <button className="mt-3 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/createproject"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 opacity-0 animate-slide-up"
              style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
            >
              <FolderPlus size={20} /> Create Project
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
