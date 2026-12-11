"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "white" | "outline" | "ghost" | "dark";
type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  asChild?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary hover:bg-tertiary text-secondary shadow-sm",
  white:
    "bg-secondary hover:bg-tertiary/10 text-primary shadow-sm border border-tertiary/12",
  outline:
    "border border-tertiary/25 text-primary hover:border-tertiary  hover:text-secondary",
  ghost: "text-primary hover:bg-secondary",
  dark: "bg-secondary hover:bg-tertiary/10 text-primary",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs uppercase tracking-[0.14em]",
  md: "px-6 py-3 text-xs uppercase tracking-[0.16em]",
  lg: "px-8 py-4 text-xs uppercase tracking-[0.18em]",
  xl: "px-10 py-5 text-sm uppercase tracking-[0.18em]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading,
      className,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
