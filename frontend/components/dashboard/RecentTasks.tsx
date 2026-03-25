"use client";

import { Task } from "@/lib/types";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import { formatDate, isOverdue, cn } from "@/lib/utils";
import Link from "next/link";
import { HiArrowRight, HiClock } from "react-icons/hi";

interface RecentTasksProps {
  tasks: Task[];
}

export default function RecentTasks({ tasks }: RecentTasksProps) {
  const recent = tasks.slice(0, 6);

  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl border border-slate-200 dark:border-dark-border overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b border-slate-200 dark:border-dark-border">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-white">Recent Tasks</h3>
        <Link
          href="/tasks"
          className="flex items-center gap-1 text-xs text-primary-500 hover:text-primary-600 font-medium transition-colors"
        >
          View All <HiArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Task Rows */}
      <div className="divide-y divide-slate-100 dark:divide-dark-border">
        {recent.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-400">No tasks yet 📭</div>
        ) : (
          recent.map(task => {
            const overdue = isOverdue(task.end_date) && task.status !== "completed";
            return (
              <div
                key={task.id}
                className="flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
              >
                {/* Title + category */}
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "text-sm font-medium truncate",
                    task.status === "completed"
                      ? "line-through text-slate-400"
                      : "text-slate-700 dark:text-slate-200"
                  )}>
                    {task.title}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    {task.category && (
                      <span className="text-xs text-slate-400 hidden sm:inline">
                        {task.category.icon} {task.category.name}
                      </span>
                    )}
                    {overdue && (
                      <span className="flex items-center gap-0.5 text-xs text-red-500">
                        <HiClock className="w-3 h-3" />
                        Overdue
                      </span>
                    )}
                  </div>
                </div>

                {/* Status badge — always shown */}
                <div className="flex-shrink-0">
                  <Badge type="status" value={task.status} />
                </div>

                {/* Priority badge — hidden on small screens */}
                <div className="flex-shrink-0 hidden sm:block">
                  <Badge type="priority" value={task.priority} />
                </div>

                {/* Due date — only large screens */}
                <span className={cn(
                  "text-xs flex-shrink-0 hidden lg:block w-16 text-right",
                  overdue ? "text-red-500" : "text-slate-400"
                )}>
                  {formatDate(task.end_date)}
                </span>

                {/* Assignee avatar */}
                {task.assignee && (
                  <Avatar
                    name={task.assignee.name}
                    color={task.assignee.avatar_color}
                    size="sm"
                  />
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
