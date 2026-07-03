import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/src/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const styles = {
  primary:
    "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700",
  secondary:
    "border border-blue-200 bg-white text-blue-700 hover:border-blue-300 hover:bg-blue-50",
  ghost:
    "bg-transparent text-slate-700 hover:bg-white/70",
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
