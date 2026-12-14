import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
};

const base =
  "inline-flex min-h-12 items-center justify-center px-6 font-sans text-[15px] font-medium transition-colors duration-200 active:scale-[0.98]";

export const buttonStyles = {
  solid: cn(base, "bg-ivory text-ink hover:bg-ivory-hover"),
  outline: cn(base, "border border-line-strong text-ivory hover:border-ivory"),
};

export function LinkButton({ href, children, variant = "solid", className }: LinkButtonProps) {
  return (
    <a href={href} className={cn(buttonStyles[variant], className)}>
      {children}
    </a>
  );
}
