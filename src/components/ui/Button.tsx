"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "gold" | "white" | "outline" | "ghost" | "dark";
type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  asChild?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  gold: "bg-[#0D171E] hover:bg-[#192D3C] text-[#FAF8F5] shadow-sm",
  white:
    "bg-white hover:bg-[#F1ECE3] text-[#0D171E] shadow-sm border border-[#0D171E]/12",
  outline:
    "border border-[#0D171E]/25 text-[#0D171E] hover:border-[#0D171E] hover:bg-[#0D171E] hover:text-[#FAF8F5]",
  ghost: "text-[#0D171E] hover:bg-[#F1ECE3]",
  dark: "bg-[#D4B26E] hover:bg-[#E2C383] text-[#0D171E]",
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
      variant = "gold",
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
          "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#B89146] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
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
