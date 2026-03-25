"use client";

import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { DashboardStats } from "@/lib/types";
import { useTheme } from "@/context/ThemeContext";

interface ProgressChartProps {
  stats: DashboardStats;
}

const STATUS_COLORS   = ["#94a3b8", "#3b82f6", "#22c55e"];
const PRIORITY_COLORS = ["#22c55e", "#eab308", "#ef4444"];

export default function ProgressChart({ stats }: ProgressChartProps) {
  const { theme } = useTheme();
  const textColor = theme === "dark" ? "#cbd5e1" : "#475569";
  const bgColor   = theme === "dark" ? "#1e293b"  : "#ffffff";

  const statusData = [
    { name: "To Do",       value: stats.todo        },
    { name: "In Progress", value: stats.in_progress  },
    { name: "Completed",   value: stats.completed    },
  ];

  const priorityData = [
    { name: "Low",    value: stats.priority.low    },
    { name: "Medium", value: stats.priority.medium },
    { name: "High",   value: stats.priority.high   },
  ];

  const tooltipStyle = {
    background: bgColor,
    border: "1px solid #334155",
    borderRadius: "12px",
    fontSize: "12px",
    color: textColor,
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

      {/* Pie — Status */}
      <div className="bg-white dark:bg-dark-card rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-dark-border">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-white mb-4">Tasks by Status</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%" cy="50%"
              innerRadius={50} outerRadius={75}
              paddingAngle={4}
              dataKey="value"
            >
              {statusData.map((_, i) => (
                <Cell key={i} fill={STATUS_COLORS[i]} strokeWidth={0} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: textColor }} labelStyle={{ color: textColor }} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "12px", color: textColor }} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bar — Priority */}
      <div className="bg-white dark:bg-dark-card rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-dark-border">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-white mb-4">Tasks by Priority</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={priorityData} barSize={32}>
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "transparent" }} itemStyle={{ color: textColor }} labelStyle={{ color: textColor }} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {priorityData.map((_, i) => <Cell key={i} fill={PRIORITY_COLORS[i]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
