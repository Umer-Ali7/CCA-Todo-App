"use client";

import {
  createContext, useContext, useEffect,
  useState, useCallback
} from "react";
import { Notification } from "@/lib/types";
import { dashboardApi, taskApi } from "@/lib/api";
import toast from "react-hot-toast";

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  fetchNotifications: () => void;
  dismissNotification: (taskId: number) => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType>({
  notifications: [],
  unreadCount: 0,
  fetchNotifications: () => {},
  dismissNotification: () => {},
  clearAll: () => {},
});

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  // keys can be numeric task ids or string keys like `overdue-<id>`
  const [sentReminders, setSentReminders] = useState<Record<string, boolean>>({});

  const fetchNotifications = useCallback(async () => {
    try {
      const data = await dashboardApi.getNotifications();
      setNotifications(data);

      // Build a set of already-known task ids so fallback doesn't duplicate
      const knownTaskIds = new Set<number>(data.map((n) => n.task_id));

      // Show toasts for any notifications returned from backend
      data.forEach((n) => {
        if (n.type === "overdue") {
          toast.error(n.message, { duration: 4000 });
        } else {
          toast(n.message, { icon: "🔔", duration: 4000 });
        }
      });

      // Fallback: client-side reminder checks in case backend didn't push reminders
      try {
        const tasks = await taskApi.getAll();
        const now = new Date();

        // 1) Reminder-based notifications (reminder_at)
        for (const t of tasks) {
          if (t.reminder_at && !t.reminder_sent) {
            const rem = new Date(t.reminder_at);
            // Notify if reminder time is now or in the past (small leeway: 1 minute)
            if (rem <= new Date(now.getTime() + 60 * 1000)) {
              if (!sentReminders[t.id] && !knownTaskIds.has(t.id)) {
                const msg = `Reminder: ${t.title}`;
                toast(msg, { icon: "🔔", duration: 5000 });

                // add a synthetic notification so /notifications shows it
                const synthetic = {
                  type: "reminder" as const,
                  task_id: t.id,
                  task_title: t.title,
                  message: msg,
                  time: new Date().toISOString(),
                };
                setNotifications(prev => {
                  // avoid duplicates by task_id
                  if (prev.find(p => p.task_id === t.id)) return prev;
                  return [synthetic, ...prev];
                });

                // mark as sent both locally and on backend if available
                try {
                  await dashboardApi.markNotificationSent(t.id);
                } catch (err) {
                  // ignore backend errors
                }
                setSentReminders(prev => ({ ...prev, [t.id]: true }));
              }
            }
          }
        }

        // 2) Overdue tasks: fetch from dashboard endpoint (server-side logic may be more accurate)
        try {
          const overdueTasks = await dashboardApi.getOverdue();
          for (const ot of overdueTasks) {
            // skip completed tasks and already-known notifications
            const key = `overdue-${ot.id}`;
            if (ot.status === "completed") continue;
            if (knownTaskIds.has(ot.id) || sentReminders[key as any]) continue;

            const msg = `Overdue: ${ot.title}`;
            toast.error(msg, { duration: 6000 });

            const synthetic = {
              type: "overdue" as const,
              task_id: ot.id,
              task_title: ot.title,
              message: msg,
              time: new Date().toISOString(),
            };
            setNotifications(prev => {
              if (prev.find(p => p.task_id === ot.id && p.type === "overdue")) return prev;
              return [synthetic, ...prev];
            });

            // best-effort mark sent to backend; ignore errors
            try {
              await dashboardApi.markNotificationSent(ot.id);
            } catch (err) {
              // ignore
            }
            setSentReminders(prev => ({ ...prev, [key]: true }));
          }
        } catch (e) {
          // ignore overdue fetch errors
        }
      } catch (e) {
        // ignore task fetch errors
      }
    } catch (err) {
      console.error("Failed to fetch notifications", err);
    }
  }, [sentReminders]);

  const dismissNotification = async (taskId: number) => {
    try {
      await dashboardApi.markNotificationSent(taskId);
      setNotifications(prev => prev.filter(n => n.task_id !== taskId));
    } catch (err) {
      console.error("Failed to dismiss notification", err);
    }
  };

  const clearAll = () => setNotifications([]);

  // Har 60 second mein check karo
  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 60000);
    return () => clearInterval(interval);
  }, [fetchNotifications]);

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount: notifications.length,
      fetchNotifications,
      dismissNotification,
      clearAll,
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => useContext(NotificationContext);