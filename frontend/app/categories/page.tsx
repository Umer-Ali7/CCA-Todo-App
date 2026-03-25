"use client";

import { useState } from "react";
import { Category, CategoryFormData } from "@/lib/types";
import { useCategories } from "@/hooks/useCategories";
import EmptyState from "@/components/ui/EmptyState";
import Button     from "@/components/ui/Button";
import Modal      from "@/components/ui/Modal";
import {
  HiPlus, HiPencil, HiTrash,
  HiClipboardList
} from "react-icons/hi";
import { cn } from "@/lib/utils";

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

const PRESET_ICONS = [
  // Work & Productivity
  "💼","📁","📊","📈","🗂️","📋","📌","🖥️","⌨️","🖨️",
  // Creative & Learning
  "🎨","✏️","📚","🎓","💡","🔬","🔭","🎭","🎬","🎵",
  // Tech & Build
  "🚀","🛠️","⚙️","🤖","💻","📱","🔌","🧩","🗜️","🛡️",
  // Life & Health
  "🏠","❤️","🏋️","🧘","🍎","💊","🌿","🛁","🌙","🧠",
  // Finance & Goals
  "💰","💳","🏆","🎯","📉","🏦","💹","🤝","⭐","👑",
  // Fun & Hobbies
  "🎮","🎲","⚽","🎸","🍕","✈️","📸","🌈","🎪","🎁",
];
const PRESET_COLORS  = [
  "#6366f1","#8b5cf6","#ec4899","#f43f5e",
  "#f97316","#eab308","#22c55e","#14b8a6",
  "#3b82f6","#06b6d4","#64748b","#e11d48",
];

const defaultForm: CategoryFormData = {
  name: "", color: "#6366f1", icon: "📁"
};

export default function CategoriesPage() {
  const { categories, loading, createCategory, updateCategory, deleteCategory } = useCategories();

  const [modalOpen,       setModalOpen]       = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [form,            setForm]            = useState<CategoryFormData>(defaultForm);
  const [saving,          setSaving]          = useState(false);

  const handleEdit = (cat: Category) => {
    setEditingCategory(cat);
    setForm({ name: cat.name, color: cat.color, icon: cat.icon });
    setModalOpen(true);
  };

  const handleCreate = () => {
    setEditingCategory(null);
    setForm(defaultForm);
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.name.trim()) return;
    setSaving(true);
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, form);
      } else {
        await createCategory(form);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-28 sm:h-32 rounded-2xl bg-slate-200 dark:bg-slate-700 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">

      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500 dark:text-dark-text">
          {categories.length} {categories.length === 1 ? "category" : "categories"}
        </p>
        <Button variant="primary" onClick={handleCreate}>
          <HiPlus className="w-4 h-4" />
          New Category
        </Button>
      </div>

      {/* Grid */}
      {categories.length === 0 ? (
        <EmptyState
          icon="🗂️"
          title="No categories yet"
          description="Create categories to organize your tasks"
          action={
            <Button variant="primary" onClick={handleCreate}>
              <HiPlus className="w-4 h-4" />
              New Category
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {categories.map(cat => (
            <div
              key={cat.id}
              className={cn(
                "group bg-white dark:bg-dark-card rounded-2xl p-5",
                "border border-slate-200 dark:border-dark-border",
                "hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              )}
            >
              {/* Top Row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {/* Icon Circle */}
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                    style={{ backgroundColor: cat.color + "22" }}
                  >
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">
                      {cat.name}
                    </h3>
                    <div className="flex items-center gap-1 mt-0.5">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="text-xs text-slate-400">{cat.color}</span>
                    </div>
                  </div>
                </div>

                {/* Actions — visible on touch, hover on desktop */}
                <div className="flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleEdit(cat)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 transition-colors"
                  >
                    <HiPencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteCategory(cat.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-500 hover:text-red-500 transition-colors"
                  >
                    <HiTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Task Count */}
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{ backgroundColor: cat.color + "15" }}
              >
                <HiClipboardList
                  className="w-4 h-4"
                  style={{ color: cat.color }}
                />
                <span
                  className="text-xs font-semibold"
                  style={{ color: cat.color }}
                >
                  {cat.task_count} Tasks
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Category Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCategory ? "Edit Category" : "New Category"}
        size="sm"
      >
        <div className="space-y-4">

          {/* Preview */}
          <div className="flex items-center justify-center py-2">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
              style={{ backgroundColor: form.color + "22" }}
            >
              {form.icon}
            </div>
          </div>

          {/* Name */}
          <div>
            <label className={labelClass}>Category Name *</label>
            <input
              type="text"
              placeholder="e.g. Work, Personal..."
              value={form.name}
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              className={inputClass}
            />
          </div>

          {/* Icon Picker */}
          <div>
            <label className={labelClass}>Icon</label>
            <div className="grid grid-cols-10 gap-1 max-h-48 overflow-y-auto pr-1">
              {PRESET_ICONS.map(icon => (
                <button
                  key={icon}
                  onClick={() => setForm(p => ({ ...p, icon }))}
                  className={cn(
                    "w-9 h-9 rounded-xl text-lg transition-all hover:scale-110 flex items-center justify-center",
                    form.icon === icon
                      ? "ring-2 ring-primary-500 bg-primary-50 dark:bg-primary-900/30"
                      : "bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600"
                  )}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Color Picker */}
          <div>
            <label className={labelClass}>Color</label>
            <div className="flex flex-wrap gap-2">
              {PRESET_COLORS.map(color => (
                <button
                  key={color}
                  onClick={() => setForm(p => ({ ...p, color }))}
                  className="w-7 h-7 rounded-full transition-transform hover:scale-110 focus:outline-none flex items-center justify-center"
                  style={{ backgroundColor: color }}
                >
                  {form.color === color && (
                    <span className="text-white text-xs font-bold">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200 dark:border-dark-border">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              loading={saving}
              onClick={handleSave}
              disabled={!form.name.trim()}
            >
              {editingCategory ? "Save Changes" : "Create"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
