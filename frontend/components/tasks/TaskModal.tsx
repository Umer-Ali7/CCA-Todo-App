"use client";

import { useState, useEffect } from "react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { Task, TaskFormData, Person, Category } from "@/lib/types";

interface TaskModalProps {
  isOpen:     boolean;
  onClose:    () => void;
  onSave:     (data: TaskFormData) => Promise<void>;
  task?:      Task | null;
  people:     Person[];
  categories: Category[];
}

const defaultForm: TaskFormData = {
  title:       "",
  description: "",
  priority:    "medium",
  status:      "todo",
  start_date:  "",
  end_date:    "",
  reminder_at: "",
  assignee_id: undefined,
  category_id: undefined,
};

const inputClass = `
  w-full px-3 py-2 text-sm rounded-xl border
  bg-white dark:bg-slate-700/50
  border-slate-200 dark:border-dark-border
  text-slate-700 dark:text-slate-200
  placeholder:text-slate-400
  focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400
  transition-all duration-200
`;

const labelClass = "block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5";

export default function TaskModal({
  isOpen, onClose, onSave, task, people, categories
}: TaskModalProps) {
  const [form, setForm]       = useState<TaskFormData>(defaultForm);
  const [loading, setLoading] = useState(false);

  // Edit mode mein form populate karo
  useEffect(() => {
    if (task) {
      setForm({
        title:       task.title,
        description: task.description ?? "",
        priority:    task.priority,
        status:      task.status,
        start_date:  task.start_date?.slice(0, 16) ?? "",
        end_date:    task.end_date?.slice(0, 16) ?? "",
        reminder_at: task.reminder_at?.slice(0, 16) ?? "",
        assignee_id: task.assignee_id,
        category_id: task.category_id,
      });
    } else {
      setForm(defaultForm);
    }
  }, [task, isOpen]);

  const update = (key: keyof TaskFormData, value: any) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!form.title.trim()) return;
    setLoading(true);
    try {
      await onSave(form);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={task ? "Edit Task" : "Create New Task"}
      size="lg"
    >
      <div className="space-y-4">

        {/* Title */}
        <div>
          <label className={labelClass}>Title *</label>
          <input
            type="text"
            placeholder="Task title..."
            value={form.title}
            onChange={e => update("title", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Description */}
        <div>
          <label className={labelClass}>Description</label>
          <textarea
            placeholder="Task description..."
            value={form.description}
            onChange={e => update("description", e.target.value)}
            rows={3}
            className={inputClass + " resize-none"}
          />
        </div>

        {/* Priority & Status */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Priority</label>
            <select
              value={form.priority}
              onChange={e => update("priority", e.target.value)}
              className={inputClass}
            >
              <option value="low">🟢 Low</option>
              <option value="medium">🟡 Medium</option>
              <option value="high">🔴 High</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Status</label>
            <select
              value={form.status}
              onChange={e => update("status", e.target.value)}
              className={inputClass}
            >
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Start & End Date */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Start Date</label>
            <input
              type="datetime-local"
              value={form.start_date}
              onChange={e => update("start_date", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>End Date</label>
            <input
              type="datetime-local"
              value={form.end_date}
              onChange={e => update("end_date", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        {/* Reminder */}
        <div>
          <label className={labelClass}>🔔 Reminder</label>
          <input
            type="datetime-local"
            value={form.reminder_at}
            onChange={e => update("reminder_at", e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Assignee & Category */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Assign To</label>
            <select
              value={form.assignee_id ?? ""}
              onChange={e => update("assignee_id", e.target.value ? Number(e.target.value) : undefined)}
              className={inputClass}
            >
              <option value="">Unassigned</option>
              {people.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Category</label>
            <select
              value={form.category_id ?? ""}
              onChange={e => update("category_id", e.target.value ? Number(e.target.value) : undefined)}
              className={inputClass}
            >
              <option value="">No Category</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200 dark:border-dark-border">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            loading={loading}
            onClick={handleSave}
            disabled={!form.title.trim()}
          >
            {task ? "Save Changes" : "Create Task"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}