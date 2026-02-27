"use client";

import { Task } from "@/lib/types";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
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
			"group bg-white dark:bg-dark-card rounded-2xl p-5",
			"border border-slate-200 dark:border-dark-border",
			"hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
		)}>

			<div className="flex items-start justify-between mb-3">
				<div className="flex-1">
					<h4 className="text-sm font-semibold text-slate-800 dark:text-white">{task.title}</h4>
					{task.description && (
						<p className="text-xs text-slate-500 dark:text-dark-text mt-1 line-clamp-2">{task.description}</p>
					)}
				</div>

				<div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-3">
					<button
						onClick={() => onEdit(task)}
						className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 transition-colors"
					>
						<HiPencil className="w-4 h-4" />
					</button>
					<button
						onClick={() => onDelete(task.id)}
						className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-500 hover:text-red-500 transition-colors"
					>
						<HiTrash className="w-4 h-4" />
					</button>
				</div>
			</div>

			<div className="flex items-center justify-between">
				<div className="flex items-center gap-3">
					<div className="flex items-center gap-2">
						<Avatar name={task.assignee?.name ?? "?"} color={task.assignee?.avatar_color ?? "#64748b"} size="sm" />
						<div className="text-xs">
							<div className="font-medium text-slate-700 dark:text-white">{task.assignee?.name ?? "Unassigned"}</div>
							<div className="text-xs text-slate-400">{task.category?.name ?? ""}</div>
						</div>
					</div>
				</div>

				<div className="flex items-center gap-3">
					<div className="text-xs text-slate-400">{formatDate(task.start_date)}</div>
					<select
						value={task.status}
						onChange={e => onStatusChange(task.id, e.target.value as Task["status"]) }
						className="text-xs px-2 py-1 rounded-lg border border-slate-200 dark:border-dark-border bg-slate-50 dark:bg-slate-700/50"
					>
						<option value="todo">To Do</option>
						<option value="in_progress">In Progress</option>
						<option value="completed">Completed</option>
					</select>
				</div>
			</div>
		</div>
	);
}

