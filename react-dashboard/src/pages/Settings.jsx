import React, { useState, useEffect } from "react";

export default function Settings() {
  const [form, setForm] = useState({
    name: "John Doe",
    email: "john@example.com",
    notifications: true,
    darkMode: false,
  });

  // Load theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setForm((prev) => ({ ...prev, darkMode: true }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // DARK MODE LOGIC
    if (name === "darkMode") {
      if (checked) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    }

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  return (
    <div className="p-6">
      <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-6 space-y-6">
        
        <h1 className="text-3xl font-bold">Settings</h1>

        {/* Profile */}
        <div>
          <h2 className="font-semibold mb-3">Profile</h2>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full mb-3 p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
          />
        </div>

        {/* Preferences */}
        <div>
          <h2 className="font-semibold mb-3">Preferences</h2>

          <label className="flex justify-between items-center mb-3">
            <span>Email Notifications</span>
            <input
              type="checkbox"
              name="notifications"
              checked={form.notifications}
              onChange={handleChange}
            />
          </label>

          <label className="flex justify-between items-center">
            <span>Dark Mode</span>
            <input
              type="checkbox"
              name="darkMode"
              checked={form.darkMode}
              onChange={handleChange}
            />
          </label>
        </div>

        <button className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800">
          Save Changes
        </button>

      </div>
    </div>
  );
}