import Image from "@/components/ui/SmartImage";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  light?: boolean;
  size?: "sm" | "md" | "lg";
  centered?: boolean;
  compact?: boolean;
  priority?: boolean;
  className?: string;
}

export function BrandLogo({
  light = false,
  size = "md",
  centered = false,
  compact = false,
  priority = false,
  className,
}: BrandLogoProps) {
  const heightClass = compact
    ? "h-10 sm:h-12"
    : size === "lg"
    ? "h-14 sm:h-16"
    : size === "sm"
    ? "h-9 sm:h-10"
    : "h-11 sm:h-[50px]";

  return (
    <div
      className={cn(
        "inline-flex items-center select-none shrink-0",
        centered && "justify-center",
        className
      )}
    >
      <Image
        src={light ? "/logo-white.png" : "/logo-black.png"}
        alt="White Hotel Family Restaurant"
        width={1200}
        height={700}
        priority={priority}
        className={cn(
          heightClass,
          "w-auto object-contain transition-all duration-300"
        )}
      />
    </div>
  );
}
