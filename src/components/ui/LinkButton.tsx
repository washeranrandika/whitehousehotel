import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import {
  getButtonClassName,
  type ButtonSize,
  type ButtonVariant,
} from "./buttonStyles";

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function LinkButton({
  variant = "primary",
  size = "md",
  href,
  className,
  ...props
}: LinkButtonProps) {
  const buttonClassName = getButtonClassName(variant, size, className);

  if (/^(https?:|mailto:|tel:|#)/i.test(href)) {
    return <a href={href} className={buttonClassName} {...props} />;
  }

  return <Link href={href} className={buttonClassName} {...props} />;
}
