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

  const accentLineClass = align === "left" ? "accent-line-left" : "";

  return (
    <div className={cn("mb-7 sm:mb-12", alignClass, className)}>
      {eyebrow && (
        <p
          className={cn(
            "uppercase tracking-[0.26em] text-[11px] font-semibold mb-3",
            light ? "text-secondary" : "text-primary"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-serif text-4xl sm:text-5xl font-normal tracking-[-0.015em] leading-[1.04] mb-4 accent-line",
          accentLineClass,
          light ? "text-secondary" : "text-primary"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-base md:text-[17px] max-w-2xl leading-relaxed mt-5 font-light",
            align === "center" && "mx-auto",
            light ? "text-secondary/75" : "text-tertiary"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
