"use client";

import { Person } from "@/lib/types";
import Avatar from "@/components/ui/Avatar";
import { HiMail, HiClipboardList, HiPencil, HiTrash } from "react-icons/hi";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface PersonCardProps {
  person:   Person;
  onEdit:   (person: Person) => void;
  onDelete: (id: number) => void;
}

export default function PersonCard({
  person, onEdit, onDelete
}: PersonCardProps) {
  return (
    <div className={cn(
      "group bg-white dark:bg-dark-card rounded-2xl p-5",
      "border border-slate-200 dark:border-dark-border",
      "hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
    )}>

      {/* Top Row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar
            name={person.name}
            color={person.avatar_color}
            emoji={person.avatar_emoji}
            size="lg"
          />
          <div>
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">
              {person.name}
            </h3>
            <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
              <HiMail className="w-3.5 h-3.5" />
              {person.email}
            </div>
          </div>
        </div>

        {/* Actions — visible on touch, hover on desktop */}
        <div className="flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(person)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 transition-colors"
          >
            <HiPencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(person.id)}
            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-500 hover:text-red-500 transition-colors"
          >
            <HiTrash className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Task Count */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
          <HiClipboardList className="w-4 h-4 text-primary-500" />
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
            {person.task_count} Tasks
          </span>
        </div>

        <Link
          href={`/people/${person.id}`}
          className="text-xs text-primary-500 hover:text-primary-600 font-medium transition-colors"
        >
          View Tasks →
        </Link>
      </div>
    </div>
  );
}