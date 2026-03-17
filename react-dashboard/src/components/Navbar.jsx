import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bell, Menu, X, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const navLinks = [
    { name: "Dashboard", path: "/" },
    { name: "Users", path: "/users" },
    { name: "Settings", path: "/settings" },
  ];

  // Load theme from localStorage
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white shadow px-6 py-4 flex justify-between items-center">

      {/* Left */}
      <h1 className="text-xl font-bold">Admin Dashboard</h1>

      {/* Desktop Nav */}
      <div className="hidden md:flex gap-6">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`${
              location.pathname === link.path
                ? "text-blue-500"
                : "text-gray-600 dark:text-gray-300"
            } hover:text-blue-500`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">

        {/* Theme Toggle */}
        <button onClick={toggleTheme}>
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notification */}
        <div className="relative">
          <Bell />
          <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-1 rounded-full">
            3
          </span>
        </div>

        {/* User Dropdown */}
        <div className="relative">
          <img
            src="https://i.pravatar.cc/40"
            alt=""
            className="w-8 h-8 rounded-full cursor-pointer"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          />

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 shadow rounded-lg p-2">
              <p className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                Profile
              </p>
              <p className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                Logout
              </p>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white dark:bg-gray-900 flex flex-col items-center gap-4 py-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="text-lg"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}