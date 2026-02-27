"use client";

import { Task } from "@/lib/types";
import TaskCard from "./TaskCard";
import EmptyState from "@/components/ui/EmptyState";
import Button from "@/components/ui/Button";
import { HiPlus } from "react-icons/hi";

interface TaskListProps {
  tasks:          Task[];
  loading:        boolean;
  onEdit:         (task: Task) => void;
  onDelete:       (id: number) => void;
  onStatusChange: (id: number, status: Task["status"]) => void;
  onCreateNew:    () => void;
}

export default function TaskList({
  tasks, loading, onEdit,
  onDelete, onStatusChange, onCreateNew
}: TaskListProps) {

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-44 rounded-2xl bg-slate-100 dark:bg-slate-700/50 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <EmptyState
        icon="📋"
        title="No tasks found"
        description="Create your first task or adjust your filters"
        action={
          <Button variant="primary" onClick={onCreateNew}>
            <HiPlus className="w-4 h-4" />
            New Task
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}