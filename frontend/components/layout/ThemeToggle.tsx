"use client";

import { useTheme } from "@/context/ThemeContext";
import { HiSun, HiMoon } from "react-icons/hi";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
      style={{ backgroundColor: theme === "dark" ? "#6366f1" : "#cbd5e1" }}
      aria-label="Toggle theme"
    >
      {/* Sliding circle */}
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md
          flex items-center justify-center transition-transform duration-300
          ${theme === "dark" ? "translate-x-6" : "translate-x-0"}`}
      >
        {theme === "dark"
          ? <HiMoon className="w-3 h-3 text-primary-500" />
          : <HiSun  className="w-3 h-3 text-yellow-500" />
        }
      </span>
    </button>
  );
}