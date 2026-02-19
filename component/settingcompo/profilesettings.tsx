"use client";

import { useState, useEffect } from "react";
import { getMe, updateMe, type UserProfile } from "@/app/services/settingsApi";

const defaultUser: Partial<UserProfile> = {
  Fullname: "",
  username: "",
  bio: "",
  skills: "",
  portfolioUrl: "",
};

export default function ProfileSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [form, setForm] = useState(defaultUser);

  useEffect(() => {
    getMe()
      .then((res) => {
        if (res.success && res.data?.user) {
          const u = res.data.user;
          setForm({
            Fullname: u.Fullname ?? "",
            username: u.username ?? "",
            bio: u.bio ?? "",
            skills: u.skills ?? "",
            portfolioUrl: u.portfolioUrl ?? "",
          });
        }
      })
      .catch(() => setMessage({ type: "error", text: "Failed to load profile." }))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setSaving(true);
    try {
      const res = await updateMe(form);
      if (res.success) {
        setMessage({ type: "success", text: res.message || "Profile saved." });
        if (typeof window !== "undefined") {
          const stored = localStorage.getItem("user");
          if (stored) {
            const parsed = JSON.parse(stored);
            localStorage.setItem("user", JSON.stringify({ ...parsed, ...res.data?.user }));
          }
        }
      } else {
        setMessage({ type: "error", text: res.message || "Failed to save." });
      }
    } catch (err: unknown) {
      const ax = err as { response?: { data?: { message?: string } } };
      setMessage({ type: "error", text: ax.response?.data?.message || "Failed to save profile." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="space-y-6">
        <p className="text-gray-500">Loading profile...</p>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Profile Information</h2>
        <p className="text-gray-600 mt-1">Update how your profile appears to collaborators.</p>
      </div>

      {message && (
        <div
          className={`p-3 rounded-xl ${
            message.type === "success" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSave} className="grid grid-cols-2 gap-6 text-black">
        <input
          className="input border border-gray-200 rounded-xl p-3"
          placeholder="Full Name"
          value={form.Fullname ?? ""}
          onChange={(e) => setForm((f) => ({ ...f, Fullname: e.target.value }))}
        />
        <input
          className="input border border-gray-200 rounded-xl p-3"
          placeholder="Username"
          value={form.username ?? ""}
          onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
        />
        <input
          className="input col-span-2 border border-gray-200 rounded-xl p-3"
          placeholder="Bio"
          value={form.bio ?? ""}
          onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
        />
        <input
          className="input border border-gray-200 rounded-xl p-3"
          placeholder="Skills (e.g. React, AI)"
          value={form.skills ?? ""}
          onChange={(e) => setForm((f) => ({ ...f, skills: e.target.value }))}
        />
        <input
          className="input border border-gray-200 rounded-xl p-3"
          placeholder="Portfolio / GitHub URL"
          value={form.portfolioUrl ?? ""}
          onChange={(e) => setForm((f) => ({ ...f, portfolioUrl: e.target.value }))}
        />
        <div className="col-span-2">
          <button
            type="submit"
            disabled={saving}
            className="btn-primary bg-blue-400 hover:bg-blue-600 p-3 rounded-2xl disabled:opacity-70"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </section>
  );
}
