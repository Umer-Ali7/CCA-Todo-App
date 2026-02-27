"use client";

import { cn } from "@/lib/utils";

interface StatsCardProps {
  title:     string;
  value:     number | string;
  icon:      string;
  color:     "indigo" | "green" | "blue" | "red" | "yellow";
  subtitle?: string;
}

const colorMap = {
  indigo: {
    bg:   "bg-indigo-50 dark:bg-indigo-900/20",
    icon: "bg-indigo-100 dark:bg-indigo-800/40 text-indigo-600 dark:text-indigo-400",
    text: "text-indigo-600 dark:text-indigo-400",
  },
  green: {
    bg:   "bg-green-50 dark:bg-green-900/20",
    icon: "bg-green-100 dark:bg-green-800/40 text-green-600 dark:text-green-400",
    text: "text-green-600 dark:text-green-400",
  },
  blue: {
    bg:   "bg-blue-50 dark:bg-blue-900/20",
    icon: "bg-blue-100 dark:bg-blue-800/40 text-blue-600 dark:text-blue-400",
    text: "text-blue-600 dark:text-blue-400",
  },
  red: {
    bg:   "bg-red-50 dark:bg-red-900/20",
    icon: "bg-red-100 dark:bg-red-800/40 text-red-600 dark:text-red-400",
    text: "text-red-600 dark:text-red-400",
  },
  yellow: {
    bg:   "bg-yellow-50 dark:bg-yellow-900/20",
    icon: "bg-yellow-100 dark:bg-yellow-800/40 text-yellow-600 dark:text-yellow-400",
    text: "text-yellow-600 dark:text-yellow-400",
  },
};

export default function StatsCard({
  title, value, icon, color, subtitle
}: StatsCardProps) {
  const c = colorMap[color];

  return (
    <div className={cn(
      "rounded-2xl p-5 border border-transparent",
      "bg-white dark:bg-dark-card",
      "shadow-sm hover:shadow-md transition-shadow duration-200"
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-dark-text font-medium mb-1">
            {title}
          </p>
          <p className={cn("text-3xl font-bold", c.text)}>
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-slate-400 dark:text-dark-text mt-1">
              {subtitle}
            </p>
          )}
        </div>
        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-2xl", c.icon)}>
          {icon}
        </div>
      </div>
    </div>
  );
}