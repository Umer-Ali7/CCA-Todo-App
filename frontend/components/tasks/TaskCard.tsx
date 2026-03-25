"use client";

import { Task } from "@/lib/types";
import Avatar from "@/components/ui/Avatar";
import { HiPencil, HiTrash } from "react-icons/hi";
import { cn, formatDate } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: Task["status"]) => void;
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  return (
    <div className={cn(
      "group bg-white dark:bg-dark-card rounded-2xl p-4 sm:p-5",
      "border border-slate-200 dark:border-dark-border",
      "hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
    )}>

      {/* Top row: title + actions */}
      <div className="flex items-start justify-between mb-3 gap-2">
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-slate-800 dark:text-white leading-snug">{task.title}</h4>
          {task.description && (
            <p className="text-xs text-slate-500 dark:text-dark-text mt-1 line-clamp-2">{task.description}</p>
          )}
        </div>

        {/* Actions — always visible on touch, hover-only on desktop */}
        <div className="flex items-center gap-1 flex-shrink-0 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 transition-colors"
            aria-label="Edit task"
          >
            <HiPencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-500 hover:text-red-500 transition-colors"
            aria-label="Delete task"
          >
            <HiTrash className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom row: assignee + date + status — wraps on small screens */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {/* Assignee */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <Avatar name={task.assignee?.name ?? "?"} color={task.assignee?.avatar_color ?? "#64748b"} size="sm" />
          <div className="text-xs hidden sm:block">
            <div className="font-medium text-slate-700 dark:text-white leading-none">{task.assignee?.name ?? "Unassigned"}</div>
            {task.category?.name && (
              <div className="text-slate-400 mt-0.5">{task.category.name}</div>
            )}
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Due date — hidden on xs */}
        {task.start_date && (
          <span className="text-xs text-slate-400 hidden sm:block flex-shrink-0">
            {formatDate(task.start_date)}
          </span>
        )}

        {/* Status select */}
        <select
          value={task.status}
          onChange={e => onStatusChange(task.id, e.target.value as Task["status"])}
          className="text-xs px-2 py-1 rounded-lg border border-slate-200 dark:border-dark-border bg-slate-50 dark:bg-slate-700/50 text-slate-700 dark:text-slate-200 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
        >
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
    </div>
  );
}
