"use client";

import { useState, useEffect } from "react";
import { getMe, updateMe } from "@/app/services/settingsApi";

export default function AppearanceSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    getMe()
      .then((res) => {
        if (res.success && res.data?.user) {
          const value = res.data.user.darkMode ?? false;
          setDarkMode(value);
          if (typeof document !== "undefined") {
            document.documentElement.classList.toggle("dark", value);
          }
        }
      })
      .catch(() => setMessage({ type: "error", text: "Failed to load appearance." }))
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.checked;
    setDarkMode(value);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", value);
    }
    setMessage(null);
    setSaving(true);
    try {
      const res = await updateMe({ darkMode: value });
      if (res.success) {
        setMessage({ type: "success", text: res.message || "Appearance saved." });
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
        <h2 className="text-2xl font-semibold text-gray-900">Appearance</h2>
        <p className="text-gray-600 mt-1">Customize how the app looks.</p>
      </div>

      {message && (
        <div
          className={`p-3 rounded-xl max-w-sm ${
            message.type === "success" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <label className="flex items-center justify-between p-4 border border-gray-200 rounded-xl max-w-sm cursor-pointer">
        <span className="text-gray-800">Enable Dark Mode</span>
        <input
          type="checkbox"
          className="accent-blue-600"
          checked={darkMode}
          onChange={handleToggle}
          disabled={saving}
        />
      </label>
    </section>
  );
}
