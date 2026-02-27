"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Task, TaskFormData } from "@/lib/types";
import { useTasks }      from "@/hooks/useTasks";
import { usePeople }     from "@/hooks/usePeople";
import { useCategories } from "@/hooks/useCategories";
import TaskFilters from "@/components/tasks/TaskFilters";
import TaskList    from "@/components/tasks/TaskList";
import TaskModal   from "@/components/tasks/TaskModal";
import Button      from "@/components/ui/Button";
import { HiPlus }  from "react-icons/hi";

interface FilterState {
  status:      string;
  priority:    string;
  assignee_id: string;
  category_id: string;
  sort_by:     string;
  order:       string;
}

const defaultFilters: FilterState = {
  status:      "",
  priority:    "",
  assignee_id: "",
  category_id: "",
  sort_by:     "created_at",
  order:       "desc",
};

export default function TasksPage() {
  const [filters,     setFilters]     = useState<FilterState>(defaultFilters);
  const [modalOpen,   setModalOpen]   = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const apiFilters = {
    status:      filters.status      || undefined,
    priority:    filters.priority    || undefined,
    assignee_id: filters.assignee_id ? Number(filters.assignee_id) : undefined,
    category_id: filters.category_id ? Number(filters.category_id) : undefined,
    sort_by:     filters.sort_by,
    order:       filters.order,
  };

  const {
    tasks, loading, createTask,
    updateTask, deleteTask, updateStatus
  } = useTasks(apiFilters);

  // Read search query from URL and filter tasks client-side
  const searchParams = useSearchParams();
  const q = (searchParams?.get("q") || "").toLowerCase();
  const displayedTasks = q
    ? tasks.filter(t => (t.title || "").toLowerCase().includes(q) || (t.description || "").toLowerCase().includes(q))
    : tasks;

  const { people }     = usePeople();
  const { categories } = useCategories();

  const handleSave = async (data: TaskFormData) => {
    if (editingTask) {
      await updateTask(editingTask.id, data);
    } else {
      await createTask(data);
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  return (
    <div className="space-y-5">

      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-dark-text">
            {loading ? "Loading..." : `${tasks.length} tasks found`}
          </p>
        </div>
        <Button variant="primary" onClick={handleCreate}>
          <HiPlus className="w-4 h-4" />
          New Task
        </Button>
      </div>

      {/* Filters */}
      <TaskFilters
        filters={filters}
        onChange={setFilters}
        people={people}
        categories={categories}
      />

      {/* Task List */}
      <TaskList
        tasks={displayedTasks}
        loading={loading}
        onEdit={handleEdit}
        onDelete={deleteTask}
        onStatusChange={updateStatus}
        onCreateNew={handleCreate}
      />

      {/* Modal */}
      <TaskModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSave}
        task={editingTask}
        people={people}
        categories={categories}
      />
    </div>
  );
}