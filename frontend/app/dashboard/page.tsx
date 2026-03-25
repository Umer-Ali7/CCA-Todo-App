"use client";

import { useEffect, useState } from "react";
import { DashboardStats, Task } from "@/lib/types";
import { dashboardApi, taskApi } from "@/lib/api";
import StatsCard     from "@/components/dashboard/StatsCard";
import ProgressChart from "@/components/dashboard/ProgressChart";
import RecentTasks   from "@/components/dashboard/RecentTasks";

export default function DashboardPage() {
  const [stats,   setStats]   = useState<DashboardStats | null>(null);
  const [tasks,   setTasks]   = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [s, t] = await Promise.all([
          dashboardApi.getStats(),
          taskApi.getAll({ sort_by: "created_at", order: "desc" }),
        ]);
        setStats(s);
        setTasks(t);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="space-y-4 sm:space-y-6 animate-pulse">
        <div className="h-24 sm:h-32 rounded-2xl bg-slate-200 dark:bg-slate-700" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 sm:h-28 rounded-2xl bg-slate-200 dark:bg-slate-700" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="h-56 rounded-2xl bg-slate-200 dark:bg-slate-700" />
          <div className="h-56 rounded-2xl bg-slate-200 dark:bg-slate-700" />
        </div>
        <div className="h-72 rounded-2xl bg-slate-200 dark:bg-slate-700" />
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="space-y-4 sm:space-y-6">

      {/* Progress Banner */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-4 sm:p-6 text-white">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div>
            <h2 className="text-base sm:text-xl font-bold mb-0.5 sm:mb-1">Overall Progress</h2>
            <p className="text-primary-100 text-xs sm:text-sm">
              {stats.completed} of {stats.total} tasks completed
            </p>
          </div>
          <span className="text-3xl sm:text-4xl font-black">
            {stats.progress_percentage}%
          </span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2.5 sm:h-3">
          <div
            className="bg-white rounded-full h-2.5 sm:h-3 transition-all duration-700"
            style={{ width: `${stats.progress_percentage}%` }}
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatsCard title="Total Tasks"   value={stats.total}          icon="📋" color="indigo" subtitle="All tasks"        />
        <StatsCard title="Completed"     value={stats.completed}      icon="✅" color="green"  subtitle={`${stats.progress_percentage}% done`} />
        <StatsCard title="In Progress"   value={stats.in_progress}    icon="🔄" color="blue"   subtitle="Active now"       />
        <StatsCard title="High Priority" value={stats.priority.high}  icon="🔴" color="red"    subtitle="Needs attention"  />
      </div>

      {/* Charts */}
      <ProgressChart stats={stats} />

      {/* Recent Tasks */}
      <RecentTasks tasks={tasks} />
    </div>
  );
}
