import { cn } from "@/lib/utils";
import { Priority, Status } from "@/lib/types";
import { priorityConfig, statusConfig } from "@/lib/utils";

interface BadgeProps {
  type: "priority" | "status";
  value: Priority | Status;
  className?: string;
}

export default function Badge({ type, value, className }: BadgeProps) {
  const config = type === "priority"
    ? priorityConfig[value as Priority]
    : statusConfig[value as Status];

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
      config.bg,
      config.color,
      className
    )}>
      {type === "priority" && (
        <span className={cn("w-1.5 h-1.5 rounded-full", (config as any).dot)} />
      )}
      {config.label}
    </span>
  );
}