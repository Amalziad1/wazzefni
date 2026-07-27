import type { LucideIcon } from "lucide-react";
import { cn } from "@/src/lib/utils";

type StatCardProps = {
  label: string;
  value: string;
  icon?: LucideIcon;
  trend?: string;
};

export function StatCard({ label, value, icon: Icon, trend }: StatCardProps) {
  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-sm shadow-slate-200/60">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-3 text-3xl font-black text-ink">{value}</p>
        </div>
        {Icon ? (
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-light text-brand">
            <Icon className="h-5 w-5" />
          </span>
        ) : null}
      </div>
      {trend ? (
        <p
          className={cn(
            "mt-4 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
            "bg-accent-light text-accent-dark",
          )}
        >
          {trend}
        </p>
      ) : null}
    </div>
  );
}
