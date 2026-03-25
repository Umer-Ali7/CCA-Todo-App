"use client";

import { usePathname, useRouter } from "next/navigation";
import { HiBell, HiSearch, HiX } from "react-icons/hi";
import { useNotifications } from "@/context/NotificationContext";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const pageTitles: Record<string, string> = {
  "/dashboard":     "Dashboard",
  "/tasks":         "Task Management",
  "/people":        "People",
  "/categories":    "Categories",
  "/notifications": "Notifications",
};

export default function Navbar({ onMobileToggle }: { onMobileToggle?: () => void }) {
  const pathname = usePathname();
  const router   = useRouter();
  const { unreadCount, notifications } = useNotifications();

  const [showDropdown,    setShowDropdown]    = useState(false);
  const [search,          setSearch]          = useState("");
  const [mobileSearch,    setMobileSearch]    = useState(false);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  const title = pageTitles[pathname] ?? "TodoApp";

  // Focus input when mobile search opens
  useEffect(() => {
    if (mobileSearch) mobileInputRef.current?.focus();
  }, [mobileSearch]);

  // Debounced search navigation
  useEffect(() => {
    const t = setTimeout(() => {
      const q = search.trim();
      if (q.length > 0) {
        router.push(`/tasks?q=${encodeURIComponent(q)}`);
      } else if (pathname.startsWith("/tasks")) {
        router.push(`/tasks`);
      }
    }, 350);
    return () => clearTimeout(t);
  }, [search]);

  return (
    <header className="bg-white dark:bg-dark-card border-b border-slate-200 dark:border-dark-border sticky top-0 z-30">

      {/* Main bar */}
      <div className="h-14 sm:h-16 flex items-center justify-between px-4 sm:px-6">

        {/* Left: hamburger + title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={() => onMobileToggle?.()}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex-shrink-0"
            aria-label="Open sidebar"
          >
            <svg className="w-5 h-5 text-slate-700 dark:text-slate-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <h1 className="text-base sm:text-xl font-bold text-slate-800 dark:text-white truncate">
            {title}
          </h1>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">

          {/* Desktop search */}
          <div className="relative hidden md:block">
            <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className={cn(
                "pl-9 pr-4 py-2 text-sm rounded-xl w-52 lg:w-64",
                "bg-slate-100 dark:bg-slate-700/50",
                "border border-transparent focus:border-primary-400",
                "text-slate-700 dark:text-slate-200 placeholder:text-slate-400",
                "focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
              )}
            />
          </div>

          {/* Mobile search toggle */}
          <button
            onClick={() => setMobileSearch(s => !s)}
            className="md:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-300"
            aria-label="Search"
          >
            {mobileSearch ? <HiX className="w-5 h-5" /> : <HiSearch className="w-5 h-5" />}
          </button>

          {/* Notification bell */}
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

            {/* Notification dropdown — full width on mobile */}
            {showDropdown && (
              <div className={cn(
                "absolute right-0 top-12 shadow-2xl z-50",
                "bg-white dark:bg-dark-card",
                "border border-slate-200 dark:border-dark-border",
                "rounded-2xl overflow-hidden",
                /* responsive width */
                "w-[min(320px,calc(100vw-2rem))]"
              )}>
                <div className="px-4 py-3 border-b border-slate-200 dark:border-dark-border">
                  <h3 className="font-semibold text-slate-800 dark:text-white text-sm">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-8 text-center text-sm text-slate-500">🎉 All caught up!</div>
                  ) : (
                    notifications.map((n, i) => (
                      <div key={i} className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 border-b border-slate-100 dark:border-dark-border last:border-0">
                        <div className="flex items-start gap-2">
                          <span className="text-lg mt-0.5">{n.type === "overdue" ? "⚠️" : "🔔"}</span>
                          <div>
                            <p className="text-sm text-slate-700 dark:text-slate-200">{n.message}</p>
                            <p className="text-xs text-slate-400 mt-0.5">{n.task_title}</p>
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
      </div>

      {/* Mobile search bar — expands below the main bar */}
      {mobileSearch && (
        <div className="md:hidden px-4 pb-3">
          <div className="relative">
            <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              ref={mobileInputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className={cn(
                "w-full pl-9 pr-4 py-2.5 text-sm rounded-xl",
                "bg-slate-100 dark:bg-slate-700/50",
                "border border-transparent focus:border-primary-400",
                "text-slate-700 dark:text-slate-200 placeholder:text-slate-400",
                "focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
              )}
            />
          </div>
        </div>
      )}

      {/* Backdrop for notification dropdown */}
      {showDropdown && (
        <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />
      )}
    </header>
  );
}
