import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outlineInverse"
  | "inverse"
  | "ghost"
  | "danger";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary text-secondary shadow-sm hover:bg-tertiary",
  secondary: "bg-secondary text-primary border border-tertiary/20 shadow-sm hover:bg-tertiary hover:text-secondary",
  outline: "border border-tertiary/30 text-primary hover:bg-primary hover:text-secondary",
  outlineInverse: "border border-secondary/30 text-secondary hover:bg-secondary hover:text-primary",
  inverse: "bg-secondary text-primary shadow-sm hover:bg-tertiary hover:text-secondary",
  ghost: "text-primary hover:bg-tertiary/10",
  danger: "bg-red-600 text-secondary hover:bg-red-700",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs uppercase tracking-[0.14em]",
  md: "px-6 py-3 text-xs uppercase tracking-[0.16em]",
  lg: "px-8 py-4 text-xs uppercase tracking-[0.18em]",
  xl: "px-10 py-5 text-sm uppercase tracking-[0.18em]",
};

export function getButtonClassName(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
) {
  return cn(
    "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
    variantStyles[variant],
    sizeStyles[size],
    className
  );
}
