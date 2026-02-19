"use client";

import React, { useState, useEffect } from "react";
import { X, Calendar, User, Flag, Hash } from "lucide-react";

export type CreateTaskForm = {
  title: string;
  description: string;
  date: string;
  assignee: string;
  priority: "High" | "Medium" | "Low";
  storyPoints: number;
};

const defaultForm: CreateTaskForm = {
  title: "",
  description: "",
  date: "",
  assignee: "Unassigned",
  priority: "Low",
  storyPoints: 0,
};

type CreateTaskModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (task: CreateTaskForm) => void;
  columnTitle?: string;
};

export default function CreateTaskModal({
  open,
  onClose,
  onSubmit,
  columnTitle,
}: CreateTaskModalProps) {
  const [form, setForm] = useState<CreateTaskForm>(defaultForm);

  useEffect(() => {
    if (open) setForm(defaultForm);
  }, [open]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const task = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      date: form.date || "No date",
      assignee: form.assignee.trim() || "Unassigned",
      storyPoints: Math.max(0, Math.min(99, Number(form.storyPoints) || 0)),
    };
    onSubmit(task);
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Create new task
              </h2>
              <p className="text-indigo-100 text-sm mt-0.5">
                {columnTitle ? `Add to ${columnTitle}` : "Add to your backlog"}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-white/90 hover:bg-white/20 hover:text-white transition"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Title *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Design login screen"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm((p) => ({ ...p, description: e.target.value }))
              }
              placeholder="Add more context, acceptance criteria..."
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Due date & Assignee row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                <span className="inline-flex items-center gap-1">
                  <Calendar size={14} /> Due date
                </span>
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                <span className="inline-flex items-center gap-1">
                  <User size={14} /> Assignee
                </span>
              </label>
              <input
                type="text"
                value={form.assignee}
                onChange={(e) =>
                  setForm((p) => ({ ...p, assignee: e.target.value }))
                }
                placeholder="Name or email"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Priority & Story points row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                <span className="inline-flex items-center gap-1">
                  <Flag size={14} /> Priority
                </span>
              </label>
              <select
                value={form.priority}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    priority: e.target.value as "High" | "Medium" | "Low",
                  }))
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                <span className="inline-flex items-center gap-1">
                  <Hash size={14} /> Story points
                </span>
              </label>
              <input
                type="number"
                min={0}
                max={99}
                value={form.storyPoints || ""}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    storyPoints: parseInt(e.target.value, 10) || 0,
                  }))
                }
                placeholder="0"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition shadow-sm"
            >
              Create task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
