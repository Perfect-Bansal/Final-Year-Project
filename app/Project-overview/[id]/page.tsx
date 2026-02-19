"use client";

import React, { useEffect, useState, use } from "react";
import Sidebar from "@/component/sidebar";
import TopNavbar from "@/component/navbar";
import BreadcrumbNav from "@/component/BreadcrumbNav";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getProject, deleteProject, type Project } from "@/app/services/projectApi";
import { Pencil, Trash2, Users, Code, Target, Calendar, User, Lock } from "lucide-react";

function formatDate(dateStr: string | null) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function ProjectOverviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetchProject = async () => {
      try {
        const res = await getProject(id);
        if (!mounted) return;
        if (res.success && res.data?.project) {
          setProject(res.data.project);
        } else {
          setError("Project not found.");
        }
      } catch {
        if (mounted) setError("Failed to load project.");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchProject();
    return () => { mounted = false; };
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this project? This cannot be undone.")) return;
    setDeleting(true);
    try {
      const res = await deleteProject(id);
      if (res.success) {
        router.push("/Dashboard");
        return;
      }
      setError(res.message || "Failed to delete project.");
    } catch (err: unknown) {
      const ax = err as { response?: { data?: { message?: string } } };
      setError(ax.response?.data?.message || "Failed to delete project.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex bg-slate-50 min-h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <TopNavbar />
          <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
            <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-slate-600 animate-fade-in">Loading project…</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="flex bg-slate-50 min-h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <TopNavbar />
          <div className="flex-1 flex flex-col items-center justify-center p-8 gap-4 animate-fade-in">
            <p className="text-red-600 font-medium">{error || "Project not found."}</p>
            <Link
              href="/Dashboard"
              className="px-4 py-2 rounded-xl bg-slate-800 text-white font-medium hover:bg-slate-700 transition-colors"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const ownerName =
    project.owner && typeof project.owner === "object" && "Fullname" in project.owner
      ? (project.owner as { Fullname?: string }).Fullname
      : "—";

  const statusColor =
    project.status === "Active"
      ? "bg-emerald-100 text-emerald-700 border-emerald-200"
      : project.status === "Completed"
        ? "bg-blue-100 text-blue-700 border-blue-200"
        : "bg-amber-100 text-amber-700 border-amber-200";

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar />

        <div className="p-6 md:p-8 space-y-6 flex-1">
          {/* Breadcrumb + Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 opacity-0 animate-slide-up" style={{ animationFillMode: "forwards" }}>
            <BreadcrumbNav
              items={[
                { label: "Dashboard", href: "/Dashboard" },
                { label: project.name },
              ]}
            />
            <div className="flex gap-2">
              <Link
                href={`/createproject/edit/${id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 shadow-sm hover:shadow transition-all"
              >
                <Pencil size={16} /> Edit Project
              </Link>
              <Link
                href={`/Board?projectId=${id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-medium hover:bg-slate-700 shadow-sm transition-all"
              >
                Open Board
              </Link>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100 disabled:opacity-60 transition-all"
              >
                <Trash2 size={16} /> {deleting ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>

          {/* Hero card */}
          <div
            className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden opacity-0 animate-slide-up stagger-1"
            style={{ animationDelay: "0.05s", animationFillMode: "forwards" }}
          >
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-block px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColor}`}
                  >
                    {project.status}
                  </span>
                  <span className="ml-2 text-xs text-slate-500 font-medium">
                    {project.category || "Project"}
                  </span>
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">
                    {project.name}
                  </h1>
                  <p className="text-slate-600 mt-2 max-w-2xl">
                    {project.description || "No description."}
                  </p>
                </div>
                <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white font-semibold">
                    {(project.progress ?? 0)}%
                  </div>
                  <div className="text-sm">
                    <p className="font-medium text-slate-800">Progress</p>
                    <p className="text-slate-500">Overall completion</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-8 pt-6 border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-100">
                    <User size={18} className="text-slate-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Owner</p>
                    <p className="font-medium text-slate-800">{ownerName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-100">
                    <Lock size={18} className="text-slate-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Visibility</p>
                    <p className="font-medium text-slate-800">{project.isPublic ? "Public" : "Private"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-100">
                    <Calendar size={18} className="text-slate-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Start</p>
                    <p className="font-medium text-slate-800">{formatDate(project.startDate)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-100">
                    <Target size={18} className="text-slate-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Deadline</p>
                    <p className="font-medium text-slate-800">{formatDate(project.endDate)}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-1.5 bg-slate-100">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-b-full transition-all duration-500"
                style={{ width: `${project.progress ?? 0}%` }}
              />
            </div>
          </div>

          {/* Grid cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm opacity-0 animate-slide-up stagger-2 hover:shadow-md transition-shadow"
              style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
            >
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2 mb-4">
                <Users size={20} className="text-slate-500" /> Team Members
              </h3>
              {project.memberEmails?.length ? (
                <ul className="space-y-3">
                  {project.memberEmails.map((email, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="h-9 w-9 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-600 text-sm font-medium">
                        {email.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-slate-700 text-sm">{email}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-500 text-sm">No members assigned yet.</p>
              )}
            </div>

            <div
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm opacity-0 animate-slide-up stagger-3 hover:shadow-md transition-shadow"
              style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}
            >
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2 mb-4">
                <Code size={20} className="text-slate-500" /> Tech Stack
              </h3>
              {project.techStack ? (
                <ul className="flex flex-wrap gap-2">
                  {project.techStack.split(",").map((tech, i) => (
                    <li
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium"
                    >
                      {tech.trim()}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-500 text-sm">Not specified.</p>
              )}
            </div>

            <div
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm opacity-0 animate-slide-up stagger-4 hover:shadow-md transition-shadow"
              style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
            >
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Overall Progress</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Completion</span>
                  <span className="font-semibold text-blue-600">{project.progress ?? 0}%</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                    style={{ width: `${project.progress ?? 0}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500">Based on project status</p>
              </div>
            </div>
          </div>

          {project.requiredRoles && (
            <div
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm opacity-0 animate-slide-up stagger-5 hover:shadow-md transition-shadow"
              style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
            >
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Required Roles</h3>
              <p className="text-slate-600">{project.requiredRoles}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
