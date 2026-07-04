import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/src/lib/utils";

type RoleCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  accent?: "blue" | "green";
  selected?: boolean;
  onSelect?: () => void;
};

const accents = {
  blue: {
    ring: "border-brand bg-brand-light",
    badge: "bg-brand text-white",
    icon: "bg-brand-light text-brand",
  },
  green: {
    ring: "border-accent bg-accent-light",
    badge: "bg-accent text-white",
    icon: "bg-accent-light text-accent-dark",
  },
};

export function RoleCard({
  title,
  description,
  icon,
  accent = "blue",
  selected = false,
  onSelect,
}: RoleCardProps) {
  const theme = accents[accent];
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "relative flex items-start gap-4 rounded-3xl border bg-white p-5 text-right shadow-sm shadow-slate-200/60 transition hover:-translate-y-0.5",
        selected ? theme.ring : "border-border",
      )}
    >
      <span
        className={cn(
          "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
          theme.icon,
        )}
      >
        {icon}
      </span>
      <div className="space-y-1">
        <p className="text-lg font-bold text-ink">{title}</p>
        <p className="text-sm leading-7 text-muted">{description}</p>
      </div>
      {selected ? (
        <span
          className={cn(
            "absolute left-4 top-4 inline-flex h-6 w-6 items-center justify-center rounded-full",
            theme.badge,
          )}
        >
          <Check className="h-4 w-4" />
        </span>
      ) : null}
    </button>
  );
}
