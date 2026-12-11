"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import {
  getButtonClassName,
  type ButtonSize,
  type ButtonVariant,
} from "./buttonStyles";

type LegacyButtonVariant = "white" | "dark";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant | LegacyButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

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
          getButtonClassName(
            variant === "white" || variant === "dark" ? "secondary" : variant,
            size,
            className
          )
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
