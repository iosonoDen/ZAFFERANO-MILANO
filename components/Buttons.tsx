import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
};

const base =
  "inline-flex min-h-11 items-center justify-center px-5 py-3 font-sans text-sm font-medium transition-colors duration-200";

export const buttonStyles = {
  solid: cn(base, "bg-gold text-ink hover:bg-gold-soft"),
  outline: cn(base, "border border-[#5a4c37] text-ivory hover:border-gold hover:text-gold-soft"),
};

export function LinkButton({ href, children, variant = "solid", className }: LinkButtonProps) {
  return (
    <a href={href} className={cn(buttonStyles[variant], className)}>
      {children}
    </a>
  );
}
