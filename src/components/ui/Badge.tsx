import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

export function Badge({ children, color = "#8F6A27", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-sm text-[11px] uppercase tracking-[0.12em] font-semibold",
        className
      )}
      style={{
        backgroundColor: `${color}14`,
        color: color,
        border: `1px solid ${color}35`,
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
  NONE: "#475569",
  MILD: "#2E6F4E",
  MEDIUM: "#9A6715",
  HOT: "#B43C2E",
  EXTRA_HOT: "#8F2218",
};

const spiceLabels: Record<string, string> = {
  NONE: "No Spice",
  MILD: "Mild",
  MEDIUM: "Medium",
  HOT: "Hot",
  EXTRA_HOT: "Extra Hot",
};

export function SpiceBadge({ level, className }: SpiceBadgeProps) {
  const color = spiceColors[level] || "#6B7280";
  return (
    <Badge color={color} className={className}>
      {spiceLabels[level] || level}
    </Badge>
  );
}
