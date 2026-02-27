import { type ClassValue, clsx } from "clsx";
import { format, formatDistanceToNow, isPast } from "date-fns";
import { Priority, Status } from "./types";

// Tailwind class merger
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// Date formatters
export const formatDate = (date?: string) => {
  if (!date) return "—";
  return format(new Date(date), "MMM dd, yyyy");
};

export const formatDateTime = (date?: string) => {
  if (!date) return "—";
  return format(new Date(date), "MMM dd, yyyy • hh:mm a");
};

export const timeAgo = (date?: string) => {
  if (!date) return "—";
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

export const isOverdue = (date?: string) => {
  if (!date) return false;
  return isPast(new Date(date));
};

// Priority styles
export const priorityConfig: Record<Priority, {
  label: string;
  color: string;
  bg: string;
  dot: string;
}> = {
  high:   { label: "High",   color: "text-red-500",    bg: "bg-red-50 dark:bg-red-900/20",    dot: "bg-red-500"    },
  medium: { label: "Medium", color: "text-yellow-500", bg: "bg-yellow-50 dark:bg-yellow-900/20", dot: "bg-yellow-500" },
  low:    { label: "Low",    color: "text-green-500",  bg: "bg-green-50 dark:bg-green-900/20",  dot: "bg-green-500"  },
};

// Status styles
export const statusConfig: Record<Status, {
  label: string;
  color: string;
  bg: string;
}> = {
  todo:        { label: "To Do",       color: "text-slate-500",  bg: "bg-slate-100 dark:bg-slate-700"  },
  in_progress: { label: "In Progress", color: "text-blue-500",   bg: "bg-blue-50 dark:bg-blue-900/20"  },
  completed:   { label: "Completed",   color: "text-green-500",  bg: "bg-green-50 dark:bg-green-900/20" },
};

// Generate initials from name
export const getInitials = (name: string) => {
  return name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

// Random avatar colors
export const avatarColors = [
  "#6366f1", "#8b5cf6", "#ec4899",
  "#f43f5e", "#f97316", "#eab308",
  "#22c55e", "#14b8a6", "#3b82f6",
];

export const randomAvatarColor = () =>
  avatarColors[Math.floor(Math.random() * avatarColors.length)];