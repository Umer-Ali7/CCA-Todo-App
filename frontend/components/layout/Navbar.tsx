"use client";

import { usePathname, useRouter } from "next/navigation";
import { HiBell, HiSearch } from "react-icons/hi";
import { useNotifications } from "@/context/NotificationContext";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const pageTitles: Record<string, string> = {
  "/":              "Dashboard",
  "/tasks":         "Task Management",
  "/people":        "People",
  "/categories":    "Categories",
  "/notifications": "Notifications",
};

export default function Navbar({ onMobileToggle }: { onMobileToggle?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { unreadCount, notifications } = useNotifications();
  const [showDropdown, setShowDropdown] = useState(false);
  const [search, setSearch] = useState("");

  const title = pageTitles[pathname] ?? "TodoApp";

  // Debounced navigation for search
  useEffect(() => {
    const t = setTimeout(() => {
      const q = search.trim();
      if (q.length > 0) {
        router.push(`/tasks?q=${encodeURIComponent(q)}`);
      } else if (pathname.startsWith("/tasks")) {
        // if search cleared and we're on tasks page, remove query
        router.push(`/tasks`);
      }
    }, 350);
    return () => clearTimeout(t);
  }, [search]);

  return (
    <header className="h-16 bg-white dark:bg-dark-card border-b border-slate-200 dark:border-dark-border flex items-center justify-between px-6 sticky top-0 z-30">

      {/* Mobile menu button + Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onMobileToggle?.()}
          className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          aria-label="Open sidebar"
        >
          <svg className="w-5 h-5 text-slate-700 dark:text-slate-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <h1 className="text-xl font-bold text-slate-800 dark:text-white">
          {title}
        </h1>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">

        {/* Search Bar */}
        <div className="relative hidden md:block">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className={cn(
              "pl-9 pr-4 py-2 text-sm rounded-xl w-56",
              "bg-slate-100 dark:bg-slate-700/50",
              "border border-transparent focus:border-primary-400",
              "text-slate-700 dark:text-slate-200",
              "placeholder:text-slate-400",
              "focus:outline-none focus:ring-2 focus:ring-primary-500/20",
              "transition-all duration-200"
            )}
          />
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="relative p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <HiBell className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown */}
          {showDropdown && (
            <div className={cn(
              "absolute right-0 top-12 w-80 rounded-2xl shadow-2xl z-50",
              "bg-white dark:bg-dark-card",
              "border border-slate-200 dark:border-dark-border",
              "overflow-hidden"
            )}>
              <div className="px-4 py-3 border-b border-slate-200 dark:border-dark-border">
                <h3 className="font-semibold text-slate-800 dark:text-white text-sm">
                  Notifications
                </h3>
              </div>

              <div className="max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="px-4 py-8 text-center text-sm text-slate-500">
                    🎉 All caught up!
                  </div>
                ) : (
                  notifications.map((n, i) => (
                    <div
                      key={i}
                      className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 border-b border-slate-100 dark:border-dark-border last:border-0"
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-lg mt-0.5">
                          {n.type === "overdue" ? "⚠️" : "🔔"}
                        </span>
                        <div>
                          <p className="text-sm text-slate-700 dark:text-slate-200">
                            {n.message}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {n.task_title}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Backdrop */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </header>
  );
}