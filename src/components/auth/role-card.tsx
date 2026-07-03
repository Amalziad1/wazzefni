import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";

type RoleCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  accent?: "blue" | "green";
};

const accents = {
  blue: "border-blue-200 bg-blue-50/70 text-blue-700",
  green: "border-emerald-200 bg-emerald-50/70 text-emerald-700",
};

export function RoleCard({
  title,
  description,
  icon,
  accent = "blue",
}: RoleCardProps) {
  return (
    <label className="surface flex cursor-pointer items-start gap-4 rounded-3xl border border-white/70 p-5 shadow-sm shadow-slate-200/60 transition hover:-translate-y-0.5">
      <input
        type="radio"
        name="role"
        value={title}
        className="mt-1 h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500"
        defaultChecked={accent === "blue"}
      />
      <div className="space-y-3">
        <span
          className={cn(
            "inline-flex h-12 w-12 items-center justify-center rounded-2xl border",
            accents[accent],
          )}
        >
          {icon}
        </span>
        <div>
          <p className="text-lg font-bold text-slate-950">{title}</p>
          <p className="mt-1 text-sm leading-7 text-slate-600">{description}</p>
        </div>
      </div>
    </label>
  );
}
