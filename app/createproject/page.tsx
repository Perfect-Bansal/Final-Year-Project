"use client";

import React, { useState, useEffect, useRef } from "react";
import Sidebar from "@/component/sidebar";
import TopNavbar from "@/component/navbar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import BreadcrumbNav from "@/component/BreadcrumbNav";
import {
  createProject,
  getUsersForAssignment,
  type ProjectPayload,
  type ProjectUser,
} from "@/app/services/projectApi";

const defaultPayload: ProjectPayload = {
  name: "",
  description: "",
  category: "",
  techStack: "",
  priority: "Medium",
  status: "Active",
  isPublic: true,
  startDate: "",
  endDate: "",
  requiredRoles: "",
  memberEmails: [],
  assignedUserIds: [],
};

export default function CreateProjectPage() {
  const router = useRouter();
  const [form, setForm] = useState<ProjectPayload>(defaultPayload);
  const [memberInput, setMemberInput] = useState("");
  const [assignedMembersText, setAssignedMembersText] = useState("");
  const [assignedUserIds, setAssignedUserIds] = useState<string[]>([]);
  const [assignedUserDetails, setAssignedUserDetails] = useState<ProjectUser[]>([]);
  const [userSearch, setUserSearch] = useState("");
  const [userList, setUserList] = useState<ProjectUser[]>([]);
  const [userListOpen, setUserListOpen] = useState(false);
  const [userListLoading, setUserListLoading] = useState(false);
  const userListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!userSearch.trim()) {
      setUserList([]);
      return;
    }
    let cancelled = false;
    setUserListLoading(true);
    getUsersForAssignment(userSearch.trim())
      .then((res) => {
        if (!cancelled && res.success && res.data?.users) {
          const list = res.data.users.filter(
            (u) => !assignedUserIds.includes(u._id)
          );
          setUserList(list);
        }
      })
      .finally(() => {
        if (!cancelled) setUserListLoading(false);
      });
    return () => { cancelled = true; };
  }, [userSearch, assignedUserIds]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (userListRef.current && !userListRef.current.contains(e.target as Node)) {
        setUserListOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const addAssignedUser = (user: ProjectUser) => {
    if (assignedUserIds.includes(user._id)) return;
    setAssignedUserIds((prev) => [...prev, user._id]);
    setAssignedUserDetails((prev) => [...prev, user]);
    setUserSearch("");
    setUserList([]);
    setUserListOpen(false);
  };

  const removeAssignedUser = (id: string) => {
    setAssignedUserIds((prev) => prev.filter((x) => x !== id));
    setAssignedUserDetails((prev) => prev.filter((u) => u._id !== id));
  };

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | HTMLInputElement
    >
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setForm((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const addMember = () => {
    const email = memberInput.trim();
    if (!email) return;
    setForm((prev) => ({
      ...prev,
      memberEmails: [...(prev.memberEmails || []), email],
    }));
    setMemberInput("");
  };

  const removeMember = (index: number) => {
    setForm((prev) => ({
      ...prev,
      memberEmails: (prev.memberEmails || []).filter((_, i) => i !== index),
    }));
  };

  const getMemberEmails = (): string[] => {
    const fromArray = form.memberEmails || [];
    const fromText = assignedMembersText
      .split(/[\n,]/)
      .map((e) => e.trim())
      .filter(Boolean);
    return [...new Set([...fromArray, ...fromText])];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.name?.trim()) {
      setError("Project name is required.");
      return;
    }
    setIsLoading(true);
    try {
      const payload: ProjectPayload = {
        ...form,
        memberEmails: getMemberEmails(),
        assignedUserIds: assignedUserIds.length > 0 ? assignedUserIds : undefined,
      };
      const res = await createProject(payload);
      if (res.success && res.data?.project) {
        router.push(`/Project-overview/${res.data.project._id}`);
        return;
      }
      setError(res.message || "Failed to create project.");
    } catch (err: unknown) {
      const ax = err as { response?: { data?: { message?: string } } };
      setError(ax.response?.data?.message || "Failed to create project.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <TopNavbar />

        <div className="flex-1 p-6 md:p-8">
          <div className="max-w-7xl bg-white border border-slate-200/80 rounded-2xl shadow-sm p-6 md:p-8 opacity-0 animate-slide-up" style={{ animationFillMode: "forwards" }}>
            <BreadcrumbNav
              items={[
                { label: "Dashboard", href: "/Dashboard" },
                { label: "Create Project" },
              ]}
            />
            <h1 className="text-2xl font-semibold text-slate-800 mt-4 mb-6">
              Create New Project
            </h1>

            {error && (
              <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-5">
                <label className="block text-sm font-medium text-black mb-1">
                  Project Name *
                </label>
                <input
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-4 py-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="mb-5">
                <label className="block text-sm font-medium text-black mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={4}
                  value={form.description}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-4 py-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="block text-sm font-medium text-black mb-1">
                    Category
                  </label>
                  <input
                    name="category"
                    type="text"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-4 py-2 text-black"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-1">
                    Tech Stack
                  </label>
                  <input
                    name="techStack"
                    type="text"
                    value={form.techStack}
                    onChange={handleChange}
                    placeholder="e.g. Next.js, Node.js, MongoDB"
                    className="w-full border border-gray-300 rounded-md px-4 py-2 text-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="block text-sm font-medium text-black mb-1">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-4 py-2 text-black"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-1">
                    Project Status
                  </label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-4 py-2 text-black"
                  >
                    <option value="Active">Active</option>
                    <option value="On Hold">On Hold</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-lg font-semibold text-black mb-3">
                  Timeline
                </h2>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-black">
                    Project Visibility
                  </span>
                  <label className="flex items-center gap-2">
                    <span className="text-sm text-black">Public</span>
                    <input
                      type="checkbox"
                      name="isPublic"
                      checked={form.isPublic}
                      onChange={handleChange}
                    />
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-black mb-1">
                      Start Date
                    </label>
                    <input
                      name="startDate"
                      type="date"
                      value={form.startDate || ""}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-md px-4 py-2 text-black"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-1">
                      End Date
                    </label>
                    <input
                      name="endDate"
                      type="date"
                      value={form.endDate || ""}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-md px-4 py-2 text-black"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-lg font-semibold text-black mb-3">
                  Team Setup
                </h2>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-black mb-1">
                    Required Roles
                  </label>
                  <input
                    name="requiredRoles"
                    type="text"
                    value={form.requiredRoles}
                    onChange={handleChange}
                    placeholder="Frontend Developer, UI/UX Designer, Backend Developer"
                    className="w-full border border-gray-300 rounded-md px-4 py-2 text-black"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-black mb-1">
                    Assign users who can see this project and its board
                  </label>
                  <p className="text-xs text-gray-500 mb-2">
                    Only you and assigned users will see this project (unless it is public). Search by name or email.
                  </p>
                  <div className="relative" ref={userListRef}>
                    <input
                      type="text"
                      value={userSearch}
                      onChange={(e) => {
                        setUserSearch(e.target.value);
                        setUserListOpen(true);
                      }}
                      onFocus={() => userList.length > 0 && setUserListOpen(true)}
                      placeholder="Search users by name or email..."
                      className="w-full border border-gray-300 rounded-md px-4 py-2 text-black"
                    />
                    {userListOpen && (userList.length > 0 || userListLoading) && (
                      <div className="absolute z-10 mt-1 w-full rounded-md border border-gray-200 bg-white shadow-lg max-h-48 overflow-y-auto">
                        {userListLoading ? (
                          <div className="p-3 text-sm text-gray-500">Loading...</div>
                        ) : (
                          userList.map((u) => (
                            <button
                              key={u._id}
                              type="button"
                              onClick={() => addAssignedUser(u)}
                              className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-black flex flex-col"
                            >
                              <span className="font-medium">{u.Fullname}</span>
                              <span className="text-gray-500 text-xs">{u.email}</span>
                            </button>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                  {assignedUserDetails.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {assignedUserDetails.map((u) => (
                        <li
                          key={u._id}
                          className="px-2 py-1 bg-blue-50 text-blue-800 rounded text-sm flex items-center gap-1"
                        >
                          {u.Fullname}
                          <button
                            type="button"
                            onClick={() => removeAssignedUser(u._id)}
                            className="text-red-600 hover:underline"
                          >
                            ×
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-black mb-1">
                    Invite by email (optional)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={memberInput}
                      onChange={(e) => setMemberInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addMember())}
                      placeholder="Enter email"
                      className="flex-1 border border-gray-300 rounded-md px-4 py-2 text-black"
                    />
                    <button
                      type="button"
                      onClick={addMember}
                      className="px-4 py-2 border border-gray-300 rounded-md text-black hover:bg-gray-50"
                    >
                      Add
                    </button>
                  </div>
                  {(form.memberEmails?.length ?? 0) > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {(form.memberEmails || []).map((email, i) => (
                        <li
                          key={i}
                          className="px-2 py-1 bg-gray-100 rounded text-sm flex items-center gap-1"
                        >
                          {email}
                          <button
                            type="button"
                            onClick={() => removeMember(i)}
                            className="text-red-600 hover:underline"
                          >
                            ×
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-8">
                <Link
                  href="/Dashboard"
                  className="px-5 py-2 border border-gray-300 rounded-md text-black hover:bg-gray-50"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-70"
                >
                  {isLoading ? "Creating..." : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
