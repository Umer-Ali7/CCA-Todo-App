"use client";

import { useEffect, useState } from "react";
import { useParams }   from "next/navigation";
import { Person, Task } from "@/lib/types";
import { peopleApi }    from "@/lib/api";
import Avatar    from "@/components/ui/Avatar";
import TaskCard  from "@/components/tasks/TaskCard";
import TaskModal from "@/components/tasks/TaskModal";
import EmptyState from "@/components/ui/EmptyState";
import Badge     from "@/components/ui/Badge";
import Button    from "@/components/ui/Button";
import { useTasks }      from "@/hooks/useTasks";
import { usePeople }     from "@/hooks/usePeople";
import { useCategories } from "@/hooks/useCategories";
import { HiArrowLeft, HiMail, HiCalendar } from "react-icons/hi";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export default function PersonDetailPage() {
  const { id }   = useParams();
  const personId = Number(id);

  const [person,      setPerson]      = useState<Person | null>(null);
  const [modalOpen,   setModalOpen]   = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [loading,     setLoading]     = useState(true);

  const { tasks, createTask, updateTask, deleteTask, updateStatus } =
    useTasks({ assignee_id: personId });
  const { people }     = usePeople();
  const { categories } = useCategories();

  useEffect(() => {
    peopleApi.getById(personId)
      .then(setPerson)
      .catch(() => console.error("Person not found"))
      .finally(() => setLoading(false));
  }, [personId]);

  const handleSave = async (data: Parameters<typeof createTask>[0]) => {
    const withAssignee = { ...data, assignee_id: personId };
    if (editingTask) await updateTask(editingTask.id, withAssignee);
    else             await createTask(withAssignee);
  };

  if (loading) {
    return (
      <div className="space-y-4 sm:space-y-6 animate-pulse">
        <div className="h-32 sm:h-36 rounded-2xl bg-slate-200 dark:bg-slate-700" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-36 sm:h-44 rounded-2xl bg-slate-200 dark:bg-slate-700" />
          ))}
        </div>
      </div>
    );
  }

  if (!person) {
    return (
      <EmptyState
        icon="❓"
        title="Person not found"
        description="This person doesn't exist"
        action={<Link href="/people"><Button variant="primary">Back to People</Button></Link>}
      />
    );
  }

  const completed  = tasks.filter(t => t.status === "completed").length;
  const inProgress = tasks.filter(t => t.status === "in_progress").length;
  const todo       = tasks.filter(t => t.status === "todo").length;
  const progress   = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

  return (
    <div className="space-y-4 sm:space-y-6">

      {/* Back */}
      <Link href="/people"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-primary-500 transition-colors">
        <HiArrowLeft className="w-4 h-4" />
        Back to People
      </Link>

      {/* Profile Card */}
      <div className="bg-white dark:bg-dark-card rounded-2xl p-4 sm:p-6 border border-slate-200 dark:border-dark-border">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">

          {/* Avatar + info */}
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <Avatar name={person.name} color={person.avatar_color} emoji={person.avatar_emoji} size="lg" />
            <div className="flex-1 min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white mb-1 truncate">
                {person.name}
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-slate-500 dark:text-dark-text">
                <span className="flex items-center gap-1 truncate">
                  <HiMail className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{person.email}</span>
                </span>
                <span className="flex items-center gap-1 flex-shrink-0">
                  <HiCalendar className="w-4 h-4" />
                  Joined {formatDate(person.created_at)}
                </span>
              </div>

              {/* Mini Stats */}
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <Badge type="status" value="todo" />
                <span className="text-xs text-slate-500">{todo} to do</span>
                <Badge type="status" value="in_progress" />
                <span className="text-xs text-slate-500">{inProgress} active</span>
                <Badge type="status" value="completed" />
                <span className="text-xs text-slate-500">{completed} done</span>
              </div>
            </div>
          </div>

          {/* Progress circle */}
          <div className="text-center flex-shrink-0 self-center sm:self-start">
            <div className="relative w-14 h-14 sm:w-16 sm:h-16">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="26" fill="none" stroke="#e2e8f0" strokeWidth="6" />
                <circle cx="32" cy="32" r="26" fill="none" stroke="#6366f1" strokeWidth="6"
                  strokeDasharray={`${2 * Math.PI * 26}`}
                  strokeDashoffset={`${2 * Math.PI * 26 * (1 - progress / 100)}`}
                  strokeLinecap="round" className="transition-all duration-700"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-xs sm:text-sm font-bold text-primary-500">
                {progress}%
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Complete</p>
          </div>
        </div>
      </div>

      {/* Tasks Header */}
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-700 dark:text-white">
          Tasks ({tasks.length})
        </h3>
        <Button variant="primary" onClick={() => { setEditingTask(null); setModalOpen(true); }}>
          + Assign Task
        </Button>
      </div>

      {/* Tasks Grid */}
      {tasks.length === 0 ? (
        <EmptyState icon="📋" title="No tasks assigned" description="Assign tasks to this person" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={(t) => { setEditingTask(t); setModalOpen(true); }}
              onDelete={deleteTask}
              onStatusChange={updateStatus}
            />
          ))}
        </div>
      )}

      <TaskModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingTask(null); }}
        onSave={handleSave}
        task={editingTask}
        people={people}
        categories={categories}
      />
    </div>
  );
}
