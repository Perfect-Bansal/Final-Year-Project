"use client";

import { useState } from "react";
import { updatePassword } from "@/app/services/settingsApi";

export default function SecuritySettings() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (newPassword !== confirmPassword) {
      setMessage({ type: "error", text: "New password and confirm password do not match." });
      return;
    }
    if (newPassword.length < 6) {
      setMessage({ type: "error", text: "New password must be at least 6 characters." });
      return;
    }
    setSaving(true);
    try {
      const res = await updatePassword({
        currentPassword,
        newPassword,
      });
      if (res.success) {
        setMessage({ type: "success", text: res.message || "Password updated." });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setMessage({ type: "error", text: res.message || "Failed to update password." });
      }
    } catch (err: unknown) {
      const ax = err as { response?: { data?: { message?: string } } };
      setMessage({ type: "error", text: ax.response?.data?.message || "Failed to update password." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Security</h2>
        <p className="text-gray-600 mt-1">Manage your password and account security.</p>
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

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md text-gray-900">
        <input
          type="password"
          className="input w-full border border-gray-200 rounded-xl p-3"
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          required
        />
        <input
          type="password"
          className="input w-full border border-gray-200 rounded-xl p-3"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
          minLength={6}
        />
        <input
          type="password"
          className="input w-full border border-gray-200 rounded-xl p-3"
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          disabled={saving}
          className="btn-primary bg-blue-400 hover:bg-blue-600 p-3 rounded-2xl disabled:opacity-70"
        >
          {saving ? "Updating..." : "Update Password"}
        </button>
      </form>
    </section>
  );
}
