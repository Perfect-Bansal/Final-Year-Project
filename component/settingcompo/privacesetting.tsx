"use client";

import { useState, useEffect } from "react";
import { getMe, updateMe } from "@/app/services/settingsApi";

export default function PrivacySettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [profilePublic, setProfilePublic] = useState(true);

  useEffect(() => {
    getMe()
      .then((res) => {
        if (res.success && res.data?.user) {
          setProfilePublic(res.data.user.profilePublic ?? true);
        }
      })
      .catch(() => setMessage({ type: "error", text: "Failed to load privacy settings." }))
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.checked;
    setProfilePublic(value);
    setMessage(null);
    setSaving(true);
    try {
      const res = await updateMe({ profilePublic: value });
      if (res.success) {
        setMessage({ type: "success", text: res.message || "Privacy settings saved." });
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
        <p className="text-gray-500">Loading...</p>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Privacy</h2>
        <p className="text-gray-600 mt-1">Control your visibility and data.</p>
      </div>

      {message && (
        <div
          className={`p-3 rounded-xl max-w-md ${
            message.type === "success" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <label className="flex items-center justify-between p-4 border border-gray-200 rounded-xl max-w-md cursor-pointer">
        <span className="text-gray-800">Make profile public</span>
        <input
          type="checkbox"
          className="accent-blue-600"
          checked={profilePublic}
          onChange={handleToggle}
          disabled={saving}
        />
      </label>
    </section>
  );
}
