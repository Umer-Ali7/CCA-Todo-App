"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";
import {
  HiHome, HiClipboardList, HiUsers,
  HiTag, HiBell, HiChevronLeft, HiChevronRight
} from "react-icons/hi";
import { useNotifications } from "@/context/NotificationContext";
import { useState } from "react";

const navItems = [
  { href: "/",          label: "Dashboard",  icon: HiHome          },
  { href: "/tasks",     label: "Tasks",      icon: HiClipboardList },
  { href: "/people",    label: "People",     icon: HiUsers         },
  { href: "/categories",label: "Categories", icon: HiTag           },
];

export default function Sidebar({ mobileOpen, onClose }: { mobileOpen?: boolean; onClose?: () => void }) {
  const pathname = usePathname();
  const { unreadCount } = useNotifications();
  const [collapsed, setCollapsed] = useState(false);

  const content = (
    <>
      {/* Logo */}
      <div className={cn(
        "flex items-center gap-3 px-4 py-5 border-b border-slate-200 dark:border-dark-border",
        collapsed && "justify-center px-0"
      )}>
        <span className="text-2xl">✅</span>
        {!collapsed && (
          <span className="text-lg font-bold text-slate-800 dark:text-white">
            TodoApp
          </span>
        )}
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                collapsed && "justify-center px-0",
                active
                  ? "bg-primary-500 text-white shadow-md shadow-primary-500/30"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50"
              )}
              title={collapsed ? label : undefined}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}

        {/* Notifications Link */}
        <Link
          href="/notifications"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
            collapsed && "justify-center px-0",
            pathname === "/notifications"
              ? "bg-primary-500 text-white shadow-md shadow-primary-500/30"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50"
          )}
          title={collapsed ? "Notifications" : undefined}
        >
          <div className="relative flex-shrink-0">
            <HiBell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </div>
          {!collapsed && (
            <span className="flex-1 flex items-center justify-between">
              Notifications
              {unreadCount > 0 && (
                <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </span>
          )}
        </Link>
      </nav>

      {/* Bottom — Theme Toggle */}
      <div className={cn(
        "px-4 py-4 border-t border-slate-200 dark:border-dark-border",
        "flex items-center gap-3",
        collapsed && "justify-center px-0"
      )}>
        <ThemeToggle />
        {!collapsed && (
          <span className="text-xs text-slate-500 dark:text-dark-text">
            Dark Mode
          </span>
        )}
      </div>

      {/* Collapse Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={cn(
          "absolute -right-3 top-8",
          "w-6 h-6 bg-white dark:bg-dark-card rounded-full",
          "border border-slate-200 dark:border-dark-border",
          "flex items-center justify-center shadow-sm",
          "hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        )}
      >
        {collapsed
          ? <HiChevronRight className="w-3.5 h-3.5 text-slate-500" />
          : <HiChevronLeft  className="w-3.5 h-3.5 text-slate-500" />
        }
      </button>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className={cn(
        "relative hidden md:flex flex-col h-screen bg-white dark:bg-dark-card",
        "border-r border-slate-200 dark:border-dark-border",
        "transition-all duration-300",
        collapsed ? "w-16" : "w-60"
      )}>
        {content}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black/40" onClick={onClose} />
          <aside className="fixed inset-y-0 left-0 w-64 bg-white dark:bg-dark-card border-r border-slate-200 dark:border-dark-border shadow-xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}