"use client";

import { cn, getInitials } from "@/lib/utils";

interface AvatarProps {
  name?: string;
  color?: string;
  emoji?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Avatar({ name = "?", color = "#64748b", emoji, size = "md", className }: AvatarProps) {
  const initials = getInitials(name || "?");

  const sizes: Record<string, string> = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
  };

  const textSizes: Record<string, string> = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-2xl",
  };

  const emojiSizes: Record<string, string> = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-3xl",
  };

  return (
    <div
      className={cn(
        "rounded-full inline-flex items-center justify-center font-semibold text-white flex-shrink-0",
        sizes[size],
        !emoji && textSizes[size],
        className
      )}
      style={{ backgroundColor: color }}
      title={name}
    >
      {emoji
        ? <span className={emojiSizes[size]}>{emoji}</span>
        : initials
      }
    </div>
  );
}
