"use client";

import { useState, useEffect } from "react";
import { getMe, updateMe, type UserNotifications } from "@/app/services/settingsApi";

const OPTIONS: { key: keyof UserNotifications; label: string }[] = [
  { key: "projectUpdates", label: "Project updates" },
  { key: "taskAssignments", label: "Task assignments" },
  { key: "joinRequests", label: "Join requests" },
  { key: "groupChatMessages", label: "Group chat messages" },
  { key: "deadlineReminders", label: "Deadline reminders" },
];

const defaultNotifications: UserNotifications = {
  projectUpdates: true,
  taskAssignments: true,
  joinRequests: true,
  groupChatMessages: true,
  deadlineReminders: true,
};

export default function NotificationSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [notifications, setNotifications] = useState<UserNotifications>(defaultNotifications);

  useEffect(() => {
    getMe()
      .then((res) => {
        if (res.success && res.data?.user?.notifications) {
          setNotifications({ ...defaultNotifications, ...res.data.user.notifications });
        }
      })
      .catch(() => setMessage({ type: "error", text: "Failed to load notifications." }))
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = (key: keyof UserNotifications, value: boolean) => {
    setNotifications((n) => ({ ...n, [key]: value }));
  };

  const handleSave = async () => {
    setMessage(null);
    setSaving(true);
    try {
      const res = await updateMe({ notifications });
      if (res.success) {
        setMessage({ type: "success", text: res.message || "Notification preferences saved." });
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
        <h2 className="text-2xl font-semibold text-gray-900">Notifications</h2>
        <p className="text-gray-600 mt-1">Choose how you want to be notified.</p>
      </div>

      {message && (
        <div
          className={`p-3 rounded-xl max-w-lg ${
            message.type === "success" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="space-y-3 max-w-lg">
        {OPTIONS.map(({ key, label }) => (
          <label
            key={key}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-xl cursor-pointer"
          >
            <span className="text-gray-800">{label}</span>
            <input
              type="checkbox"
              className="accent-blue-600"
              checked={notifications[key] ?? true}
              onChange={(e) => handleToggle(key, e.target.checked)}
            />
          </label>
        ))}
      </div>
      <button
        onClick={handleSave}
        disabled={saving}
        className="btn-primary bg-blue-400 hover:bg-blue-600 p-3 rounded-2xl disabled:opacity-70"
      >
        {saving ? "Saving..." : "Save notification preferences"}
      </button>
    </section>
  );
}
