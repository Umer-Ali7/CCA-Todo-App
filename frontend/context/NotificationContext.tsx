"use client";

import {
  createContext, useContext, useEffect,
  useState, useCallback, useRef
} from "react";
import { Notification } from "@/lib/types";
import { dashboardApi } from "@/lib/api";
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

function loadDismissed(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem("notif_dismissed") || "[]"));
  } catch {
    return new Set();
  }
}

function saveDismissed(keys: Set<string>) {
  try {
    localStorage.setItem("notif_dismissed", JSON.stringify([...keys]));
  } catch {}
}

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Keys we've already toasted this session — never causes re-renders
  const shownRef = useRef<Set<string>>(new Set());
  // Keys the user explicitly dismissed — backed by localStorage
  const dismissedRef = useRef<Set<string>>(loadDismissed());

  // Stable callback — no state in dependency array
  const fetchNotifications = useCallback(async () => {
    try {
      const data = await dashboardApi.getNotifications();

      // Filter out notifications the user already dismissed
      const visible = data.filter(n => {
        const key = `${n.type}-${n.task_id}`;
        return !dismissedRef.current.has(key);
      });

      setNotifications(visible);

      // Show a toast only the FIRST time we see each notification this session
      for (const n of visible) {
        const key = `${n.type}-${n.task_id}`;
        if (shownRef.current.has(key)) continue;
        shownRef.current.add(key);

        if (n.type === "overdue") {
          toast.error(n.message, { duration: 6000 });
        } else {
          toast(n.message, { icon: "🔔", duration: 5000 });
          // Tell backend the reminder was delivered so it won't return it again
          dashboardApi.markNotificationSent(n.task_id).catch(() => {});
        }
      }
    } catch (err) {
      console.error("Failed to fetch notifications", err);
    }
  }, []); // ← empty deps: reference never changes, interval never resets

  const dismissNotification = async (taskId: number) => {
    // Find type before removing from state
    const n = notifications.find(n => n.task_id === taskId);
    if (n) {
      const key = `${n.type}-${taskId}`;
      dismissedRef.current.add(key);
      shownRef.current.add(key);
      saveDismissed(dismissedRef.current);
    }
    try {
      await dashboardApi.markNotificationSent(taskId);
    } catch {}
    setNotifications(prev => prev.filter(n => n.task_id !== taskId));
  };

  const clearAll = () => {
    notifications.forEach(n => {
      const key = `${n.type}-${n.task_id}`;
      dismissedRef.current.add(key);
      shownRef.current.add(key);
    });
    saveDismissed(dismissedRef.current);
    setNotifications([]);
  };

  // Single interval, never resets because fetchNotifications is stable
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
