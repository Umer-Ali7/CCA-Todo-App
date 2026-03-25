"use client";

import { useEffect } from "react";
import { useNotifications } from "@/context/NotificationContext";
import { formatDateTime }   from "@/lib/utils";
import { cn }               from "@/lib/utils";
import Button               from "@/components/ui/Button";
import EmptyState           from "@/components/ui/EmptyState";
import Link                 from "next/link";
import { HiX, HiExternalLink } from "react-icons/hi";

export default function NotificationsPage() {
  const {
    notifications,
    dismissNotification,
    clearAll,
    fetchNotifications,
  } = useNotifications();

  // Ensure we have latest notifications on mount
  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return (
    <div className="max-w-2xl mx-auto space-y-4 sm:space-y-5">

      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500 dark:text-dark-text">
          {notifications.length} notifications
        </p>
        {notifications.length > 0 && (
          <Button variant="outline" size="sm" onClick={clearAll}>
            Clear All
          </Button>
        )}
      </div>

      {/* Empty */}
      {notifications.length === 0 ? (
        <EmptyState
          icon="🎉"
          title="All caught up!"
          description="No pending reminders or overdue tasks"
        />
      ) : (
        <div className="space-y-3">
          {notifications.map((n, i) => (
            <div
              key={i}
              className={cn(
                "flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl",
                "bg-white dark:bg-dark-card",
                "border transition-all duration-200 hover:shadow-md",
                n.type === "overdue"
                  ? "border-red-200 dark:border-red-800/40"
                  : "border-slate-200 dark:border-dark-border"
              )}
            >
              {/* Icon */}
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0",
                n.type === "overdue"
                  ? "bg-red-50 dark:bg-red-900/20"
                  : "bg-primary-50 dark:bg-primary-900/20"
              )}>
                {n.type === "overdue" ? "⚠️" : "🔔"}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className={cn(
                  "text-sm font-semibold mb-0.5",
                  n.type === "overdue"
                    ? "text-red-600 dark:text-red-400"
                    : "text-slate-800 dark:text-white"
                )}>
                  {n.type === "overdue" ? "Overdue Task" : "Reminder"}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {n.message}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {formatDateTime(n.time)}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 flex-shrink-0">
                <Link href={`/tasks`}>
                  <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-primary-500 transition-colors">
                    <HiExternalLink className="w-4 h-4" />
                  </button>
                </Link>
                <button
                  onClick={() => dismissNotification(n.task_id)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <HiX className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Info Card */}
      <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-2xl border border-primary-100 dark:border-primary-800/30">
        <p className="text-xs text-primary-600 dark:text-primary-400 font-medium mb-1">
          ℹ️ Auto Refresh
        </p>
        <p className="text-xs text-primary-500 dark:text-primary-300">
          Notifications automatically refresh every 60 seconds.
          Reminders are triggered based on the reminder time set on each task.
        </p>
      </div>
    </div>
  );
}