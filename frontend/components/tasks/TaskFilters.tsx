"use client";

import { Person, Category } from "@/lib/types";

interface FilterState {
  status: string;
  priority: string;
  assignee_id: string;
  category_id: string;
  sort_by: string;
  order: string;
}

interface TaskFiltersProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  people: Person[];
  categories: Category[];
}

const inputClass = `
  w-full px-3 py-2 text-sm rounded-xl border
  bg-white dark:bg-slate-700/50
  border-slate-200 dark:border-dark-border
  text-slate-700 dark:text-slate-200
  focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400
  transition-all duration-200
`;

export default function TaskFilters({ filters, onChange, people, categories }: TaskFiltersProps) {
  const update = (key: keyof FilterState, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">

      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Status</label>
        <select value={filters.status} onChange={(e) => update("status", e.target.value)} className={inputClass}>
          <option value="">All</option>
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Priority</label>
        <select value={filters.priority} onChange={(e) => update("priority", e.target.value)} className={inputClass}>
          <option value="">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Assignee</label>
        <select value={filters.assignee_id} onChange={(e) => update("assignee_id", e.target.value)} className={inputClass}>
          <option value="">Any</option>
          {people.map(p => (
            <option key={p.id} value={String(p.id)}>{p.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Category</label>
        <select value={filters.category_id} onChange={(e) => update("category_id", e.target.value)} className={inputClass}>
          <option value="">Any</option>
          {categories.map(c => (
            <option key={c.id} value={String(c.id)}>{c.name}</option>
          ))}
        </select>
      </div>

    </div>
  );
}
