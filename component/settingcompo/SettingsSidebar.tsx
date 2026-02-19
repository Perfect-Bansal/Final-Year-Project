import {
  User,
  Lock,
  Bell,
  Sliders,
  Palette,
  Shield,
} from "lucide-react";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "security", label: "Security", icon: Lock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "preferences", label: "Preferences", icon: Sliders },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "privacy", label: "Privacy", icon: Shield },
];

export default function SettingsSidebar({
  activeTab,
  setActiveTab,
}: any) {
  return (
    <aside className="w-72 bg-white rounded-2xl shadow-md border border-gray-200 p-6">
      <ul className="space-y-2">
        {tabs.map((tab) => (
          <li
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-base font-medium transition ${
              activeTab === tab.id
                ? "bg-blue-600 text-white"
                : "text-gray-800 hover:bg-gray-100"
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
          </li>
        ))}
      </ul>
    </aside>
  );
}
