"use client";

import { cn, getInitials } from "@/lib/utils";

interface AvatarProps {
	name?: string;
	color?: string;
	size?: "sm" | "md" | "lg";
	className?: string;
}

export default function Avatar({ name = "?", color = "#64748b", size = "md", className }: AvatarProps) {
	const initials = getInitials(name || "?");

	const sizes: Record<string, string> = {
		sm: "w-8 h-8 text-sm",
		md: "w-10 h-10 text-base",
		lg: "w-14 h-14 text-2xl",
	};

	return (
		<div
			className={cn(
				"rounded-full inline-flex items-center justify-center font-semibold text-white",
				sizes[size],
				className
			)}
			style={{ backgroundColor: color }}
			title={name}
		>
			{initials}
		</div>
	);
}
