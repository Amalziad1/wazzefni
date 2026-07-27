"use client";

import type { Job } from "@/src/types/job";

export type Filters = {
  city: string;
  category: string;
  jobType: string;
  workMode: string;
  experience: string;
  minSalary: number;
};

type Options = {
  cities: string[];
  categories: string[];
  jobTypes: string[];
  workModes: Job["workMode"][];
  experienceLevels: Job["experienceLevel"][];
};

type JobFiltersProps = {
  filters: Filters;
  options: Options;
  salaryCeiling: number;
  onChange: (next: Partial<Filters>) => void;
  onReset: () => void;
};

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-2 block text-sm font-bold text-ink">{children}</label>
  );
}

const selectClass =
  "w-full rounded-2xl border border-border bg-white px-4 py-2.5 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

export function JobFilters({
  filters,
  options,
  salaryCeiling,
  onChange,
  onReset,
}: JobFiltersProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-ink">تصفية النتائج</h2>
        <button
          type="button"
          onClick={onReset}
          className="text-sm font-semibold text-brand hover:text-brand-dark"
        >
          إعادة تعيين
        </button>
      </div>

      <div>
        <FieldLabel>المدينة</FieldLabel>
        <select
          className={selectClass}
          value={filters.city}
          onChange={(e) => onChange({ city: e.target.value })}
        >
          <option value="">كل المدن</option>
          {options.cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <FieldLabel>التصنيف</FieldLabel>
        <select
          className={selectClass}
          value={filters.category}
          onChange={(e) => onChange({ category: e.target.value })}
        >
          <option value="">كل التصنيفات</option>
          {options.categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <FieldLabel>نوع الوظيفة</FieldLabel>
        <div className="flex flex-wrap gap-2">
          {options.jobTypes.map((t) => {
            const active = filters.jobType === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => onChange({ jobType: active ? "" : t })}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-border bg-white text-muted hover:border-brand/40"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <FieldLabel>نمط العمل</FieldLabel>
        <div className="flex flex-wrap gap-2">
          {options.workModes.map((m) => {
            const active = filters.workMode === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => onChange({ workMode: active ? "" : m })}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-white text-muted hover:border-accent/40"
                }`}
              >
                {m}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <FieldLabel>الخبرة</FieldLabel>
        <div className="flex flex-wrap gap-2">
          {options.experienceLevels.map((lvl) => {
            const active = filters.experience === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => onChange({ experience: active ? "" : lvl })}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-border bg-white text-muted hover:border-brand/40"
                }`}
              >
                {lvl}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <FieldLabel>الحد الأدنى للراتب</FieldLabel>
          <span className="text-sm font-bold text-brand">
            {filters.minSalary.toLocaleString("en-US")} $
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={salaryCeiling}
          step={100}
          value={filters.minSalary}
          onChange={(e) => onChange({ minSalary: Number(e.target.value) })}
          className="w-full accent-brand"
          aria-label="الحد الأدنى للراتب"
        />
        <div className="mt-1 flex justify-between text-xs text-muted">
          <span>0 $</span>
          <span>{salaryCeiling.toLocaleString("en-US")} $</span>
        </div>
      </div>
    </div>
  );
}
