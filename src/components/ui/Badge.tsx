import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

export function Badge({ children, color = "#C8A96A", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        className
      )}
      style={{
        backgroundColor: `${color}20`,
        color: color,
        border: `1px solid ${color}40`,
      }}
    >
      {children}
    </span>
  );
}

interface SpiceBadgeProps {
  level: string;
  className?: string;
}

const spiceColors: Record<string, string> = {
  NONE: "#6B7280",
  MILD: "#10B981",
  MEDIUM: "#F59E0B",
  HOT: "#EF4444",
  EXTRA_HOT: "#DC2626",
};

const spiceLabels: Record<string, string> = {
  NONE: "No Spice",
  MILD: "Mild",
  MEDIUM: "Medium",
  HOT: "Hot 🌶",
  EXTRA_HOT: "Extra Hot 🌶🌶",
};

export function SpiceBadge({ level, className }: SpiceBadgeProps) {
  const color = spiceColors[level] || "#6B7280";
  return (
    <Badge color={color} className={className}>
      {spiceLabels[level] || level}
    </Badge>
  );
}
