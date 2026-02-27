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

const STATUS_COLORS  = ["#94a3b8", "#3b82f6", "#22c55e"];
const PRIORITY_COLORS = ["#22c55e", "#eab308", "#ef4444"];

export default function ProgressChart({ stats }: ProgressChartProps) {
  const { theme } = useTheme();
const textColor = theme === "dark" ? "#ffffff" : "#000000";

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

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* Pie Chart — Status */}
      <div className="bg-white dark:bg-dark-card rounded-2xl p-5 border border-slate-200 dark:border-dark-border">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-white mb-4">
          Tasks by Status
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={4}
              dataKey="value"
            >
              {statusData.map((_, i) => (
                <Cell key={i} fill={STATUS_COLORS[i]} strokeWidth={0} />
              ))}
            </Pie>
              <Tooltip
                contentStyle={{
                  background: theme === "dark" ? "#1e293b" : "#fff",
                  border: "1px solid #334155",
                  borderRadius: "12px",
                  fontSize: "12px",
                  color: textColor, // container text
                }}
                itemStyle={{ color: textColor }}   // values ka color
                labelStyle={{ color: textColor }}  // label ka color
              />

            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: "12px", color: textColor }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart — Priority */}
      <div className="bg-white dark:bg-dark-card rounded-2xl p-5 border border-slate-200 dark:border-dark-border">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-white mb-4">
          Tasks by Priority
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={priorityData} barSize={36}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: textColor }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: textColor }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                background: theme === "dark" ? "#1e293b" : "#fff",
                border: "1px solid #334155",
                borderRadius: "12px",
                fontSize: "12px",
                color: textColor,
              }}
              cursor={{ fill: "transparent" }}
              itemStyle={{ color: textColor }}   // values ka color
              labelStyle={{ color: textColor }}  // label ka color
            />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {priorityData.map((_, i) => (
                <Cell key={i} fill={PRIORITY_COLORS[i]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}