import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-sm text-[11px] uppercase tracking-[0.12em] font-semibold bg-tertiary/10 text-tertiary border border-tertiary/20",
        className
      )}
    >
      {children}
    </span>
  );
}

interface SpiceBadgeProps {
  level: string;
  className?: string;
}

const spiceLabels: Record<string, string> = {
  NONE: "No Spice",
  MILD: "Mild",
  MEDIUM: "Medium",
  HOT: "Hot",
  EXTRA_HOT: "Extra Hot",
};

export function SpiceBadge({ level, className }: SpiceBadgeProps) {
  return (
    <Badge className={className}>
      {spiceLabels[level] || level}
    </Badge>
  );
}
