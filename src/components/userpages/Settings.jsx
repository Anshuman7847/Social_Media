import React from "react";
import {
  FaUserEdit,
  FaLock,
  FaBell,
  FaMoon,
  FaInfoCircle,
  FaSignOutAlt,
  FaChevronRight,
} from "react-icons/fa";

const Settings = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* HEADER */}
      <h2 className="text-2xl font-semibold mb-6">Settings</h2>

      <div className="bg-white rounded-2xl shadow divide-y">

        {/* ACCOUNT */}
        <div className="p-4">
          <h3 className="text-sm text-gray-500 mb-3">Account</h3>

          <SettingItem icon={<FaUserEdit />} label="Edit Profile" />
          <SettingItem icon={<FaLock />} label="Change Password" />
        </div>

        {/* NOTIFICATIONS */}
        <div className="p-4">
          <h3 className="text-sm text-gray-500 mb-3">Notifications</h3>

          <SettingItem icon={<FaBell />} label="Push Notifications" />
        </div>

        {/* PREFERENCES */}
        <div className="p-4">
          <h3 className="text-sm text-gray-500 mb-3">Preferences</h3>

          <SettingItem icon={<FaMoon />} label="Dark Mode" />
        </div>

        {/* ABOUT */}
        <div className="p-4">
          <h3 className="text-sm text-gray-500 mb-3">About</h3>

          <SettingItem icon={<FaInfoCircle />} label="About App" />
        </div>

        {/* LOGOUT */}
        <div className="p-4">
          <SettingItem
            icon={<FaSignOutAlt className="text-red-500" />}
            label="Logout"
            danger
          />
        </div>
      </div>
    </div>
  );
};

export default Settings;

/* ITEM COMPONENT */
const SettingItem = ({ icon, label, danger }) => {
  return (
    <div
      className={`flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 rounded-lg px-2 ${
        danger ? "text-red-500" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="text-lg">{icon}</span>
        <span className="text-sm font-medium">{label}</span>
      </div>

      <FaChevronRight className="text-gray-400 text-sm" />
    </div>
  );
};
