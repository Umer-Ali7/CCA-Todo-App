import { useState, useEffect, useCallback } from "react";
import { Task, TaskFormData } from "@/lib/types";
import { taskApi } from "@/lib/api";
import toast from "react-hot-toast";

interface FilterParams {
  status?: string;
  priority?: string;
  assignee_id?: number;
  category_id?: number;
  sort_by?: string;
  order?: string;
}

export function useTasks(filters?: FilterParams) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await taskApi.getAll(filters);
      setTasks(data);
      setError(null);
    } catch {
      setError("Failed to fetch tasks");
      toast.error("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (data: TaskFormData) => {
    try {
      const task = await taskApi.create(data);
      setTasks(prev => [task, ...prev]);
      toast.success("Task created!");
      return task;
    } catch {
      toast.error("Failed to create task");
    }
  };

  const updateTask = async (id: number, data: Partial<TaskFormData>) => {
    try {
      const updated = await taskApi.update(id, data);
      setTasks(prev => prev.map(t => t.id === id ? updated : t));
      toast.success("Task updated!");
      return updated;
    } catch {
      toast.error("Failed to update task");
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await taskApi.delete(id);
      setTasks(prev => prev.filter(t => t.id !== id));
      toast.success("Task deleted!");
    } catch {
      toast.error("Failed to delete task");
    }
  };

  const updateStatus = async (id: number, status: Task["status"]) => {
    return updateTask(id, { status });
  };

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    updateStatus,
  };
}