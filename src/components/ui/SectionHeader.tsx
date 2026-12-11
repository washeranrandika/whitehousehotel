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

  const goldLineClass = align === "left" ? "gold-line-left" : "";

  return (
    <div className={cn("mb-12", alignClass, className)}>
      {eyebrow && (
        <p
          className={cn(
            "uppercase tracking-[0.26em] text-[11px] font-semibold mb-3",
            light ? "text-[#D4B26E]" : "text-[#8C6A28]"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-serif text-4xl sm:text-5xl font-normal tracking-[-0.015em] leading-[1.04] mb-4 gold-line",
          goldLineClass,
          light ? "text-[#FAF8F5]" : "text-[#0D171E]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-base md:text-[17px] max-w-2xl leading-relaxed mt-5 font-light",
            align === "center" && "mx-auto",
            light ? "text-[#FAF8F5]/75" : "text-[#4A5560]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
