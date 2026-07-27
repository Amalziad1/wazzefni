import type { ComponentType, ReactNode } from "react";
import type { LucideProps } from "lucide-react";

type AuthFieldProps = {
  label: string;
  icon?: ComponentType<LucideProps>;
  children?: ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function AuthField({
  label,
  icon: Icon,
  children,
  ...inputProps
}: AuthFieldProps) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-ink">{label}</span>
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 transition focus-within:border-brand/50 focus-within:bg-white">
        {Icon ? <Icon className="h-5 w-5 shrink-0 text-brand" /> : null}
        {children ?? (
          <input
            {...inputProps}
            className="w-full border-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          />
        )}
      </div>
    </label>
  );
}
