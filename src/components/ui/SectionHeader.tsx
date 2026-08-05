import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
}: SectionHeaderProps) {
  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  const goldLineClass =
    align === "left" ? "gold-line-left" : "";

  return (
    <div className={cn("mb-12", alignClass, className)}>
      {eyebrow && (
        <p className="text-gold uppercase tracking-[0.2em] text-xs font-semibold mb-3">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-serif text-4xl md:text-5xl font-bold mb-4 gold-line",
          goldLineClass,
          light ? "text-white" : "text-charcoal"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-lg max-w-2xl leading-relaxed mt-6",
            align === "center" && "mx-auto",
            light ? "text-gray-200" : "text-gray-600"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
