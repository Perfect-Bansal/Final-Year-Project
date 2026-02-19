"use client";

import { useState } from "react";
import TopNavbar from "@/component/navbar";

import SettingsSidebar from "@/component/settingcompo/SettingsSidebar";
import ProfileSettings from "@/component/settingcompo/profilesettings";
import SecuritySettings from "@/component/settingcompo/security";
import NotificationSettings from "@/component/settingcompo/notificationsetting";
import PreferenceSettings from "@/component/settingcompo/preferencesetting";
import AppearanceSettings from "@/component/settingcompo/appearancesetting";
import PrivacySettings from "@/component/settingcompo/privacesetting";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="min-h-screen w-full bg-gray-100 flex flex-col">
      {/* TOP NAVBAR */}
      <TopNavbar />

      {/* PAGE CONTENT */}
      <div className="px-10 py-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-8">
          Settings
        </h1>

        <div className="flex gap-8 w-full">
          <SettingsSidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

          <main className="flex-1 bg-white rounded-2xl shadow-md border border-gray-200 p-10 min-h-[600px]">
            {activeTab === "profile" && <ProfileSettings />}
            {activeTab === "security" && <SecuritySettings />}
            {activeTab === "notifications" && <NotificationSettings />}
            {activeTab === "preferences" && <PreferenceSettings />}
            {activeTab === "appearance" && <AppearanceSettings />}
            {activeTab === "privacy" && <PrivacySettings />}
          </main>
        </div>
      </div>
    </div>
  );
}
