import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-accent/25 bg-accent-light px-3 py-1 text-sm font-semibold text-accent-dark",
        className,
      )}
    >
      {children}
    </span>
  );
}
