"use client";

import { useState, useEffect } from "react";
import { getMe, updateMe } from "@/app/services/settingsApi";

const ROLES = ["", "Developer", "Designer", "Researcher", "Manager", "Other"];
const DOMAINS = ["", "Web", "AI", "Mobile", "Desktop", "DevOps", "Other"];

export default function PreferenceSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [preferredRole, setPreferredRole] = useState("");
  const [preferredDomain, setPreferredDomain] = useState("");

  useEffect(() => {
    getMe()
      .then((res) => {
        if (res.success && res.data?.user) {
          setPreferredRole(res.data.user.preferredRole ?? "");
          setPreferredDomain(res.data.user.preferredDomain ?? "");
        }
      })
      .catch(() => setMessage({ type: "error", text: "Failed to load preferences." }))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setSaving(true);
    try {
      const res = await updateMe({ preferredRole, preferredDomain });
      if (res.success) {
        setMessage({ type: "success", text: res.message || "Preferences saved." });
      } else {
        setMessage({ type: "error", text: res.message || "Failed to save." });
      }
    } catch (err: unknown) {
      const ax = err as { response?: { data?: { message?: string } } };
      setMessage({ type: "error", text: ax.response?.data?.message || "Failed to save." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="space-y-8">
        <p className="text-gray-500">Loading preferences...</p>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Project Preferences</h2>
        <p className="text-gray-600 mt-1">Used to recommend relevant projects.</p>
      </div>

      {message && (
        <div
          className={`p-3 rounded-xl max-w-xl ${
            message.type === "success" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSave} className="grid grid-cols-2 gap-6 max-w-xl text-gray-800">
        <select
          className="input border border-gray-200 rounded-xl p-3"
          value={preferredRole}
          onChange={(e) => setPreferredRole(e.target.value)}
        >
          {ROLES.map((r) => (
            <option key={r || "empty"} value={r}>
              {r || "Preferred Role"}
            </option>
          ))}
        </select>
        <select
          className="input border border-gray-200 rounded-xl p-3"
          value={preferredDomain}
          onChange={(e) => setPreferredDomain(e.target.value)}
        >
          {DOMAINS.map((d) => (
            <option key={d || "empty"} value={d}>
              {d || "Preferred Domain"}
            </option>
          ))}
        </select>
        <div className="col-span-2">
          <button
            type="submit"
            disabled={saving}
            className="btn-primary bg-blue-200 text-black px-4 py-2 rounded-2xl hover:bg-blue-400 disabled:opacity-70"
          >
            {saving ? "Saving..." : "Save Preferences"}
          </button>
        </div>
      </form>
    </section>
  );
}
