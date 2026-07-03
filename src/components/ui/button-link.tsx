import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/src/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "accent" | "ghost";
  className?: string;
};

const styles = {
  primary:
    "bg-brand text-white shadow-lg shadow-brand/25 hover:bg-brand-dark",
  secondary:
    "border border-border bg-white text-brand hover:border-brand/40 hover:bg-brand-light",
  accent:
    "bg-accent text-white shadow-lg shadow-accent/25 hover:bg-accent-dark",
  ghost: "bg-transparent text-ink hover:bg-white/70",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition",
        styles[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
