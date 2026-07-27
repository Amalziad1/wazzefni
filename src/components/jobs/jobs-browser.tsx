"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, Search, X } from "lucide-react";
import { JobListCard } from "@/src/components/jobs/job-list-card";
import { JobFilters, type Filters } from "@/src/components/jobs/job-filters";
import type { Job } from "@/src/types/job";

type JobsBrowserProps = {
  jobs: Job[];
  cities: string[];
  categories: string[];
  jobTypes: string[];
  workModes: Job["workMode"][];
  experienceLevels: Job["experienceLevel"][];
};

const emptyFilters: Filters = {
  city: "",
  category: "",
  jobType: "",
  workMode: "",
  experience: "",
  minSalary: 0,
};

export function JobsBrowser({
  jobs,
  cities,
  categories,
  jobTypes,
  workModes,
  experienceLevels,
}: JobsBrowserProps) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [saved, setSaved] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const salaryCeiling = useMemo(
    () => Math.max(...jobs.map((j) => j.salaryMax), 5000),
    [jobs],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (q) {
        const haystack = `${job.title} ${job.company} ${job.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (filters.city && job.city !== filters.city) return false;
      if (filters.category && job.category !== filters.category) return false;
      if (filters.jobType && job.type !== filters.jobType) return false;
      if (filters.workMode && job.workMode !== filters.workMode) return false;
      if (filters.experience && job.experienceLevel !== filters.experience)
        return false;
      if (filters.minSalary && job.salaryMax < filters.minSalary) return false;
      return true;
    });
  }, [jobs, query, filters]);

  const activeFilterCount =
    (filters.city ? 1 : 0) +
    (filters.category ? 1 : 0) +
    (filters.jobType ? 1 : 0) +
    (filters.workMode ? 1 : 0) +
    (filters.experience ? 1 : 0) +
    (filters.minSalary ? 1 : 0);

  function handleChange(next: Partial<Filters>) {
    setFilters((prev) => ({ ...prev, ...next }));
  }

  function handleReset() {
    setFilters(emptyFilters);
  }

  function toggleSave(id: string) {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  const options = { cities, categories, jobTypes, workModes, experienceLevels };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm font-bold tracking-[0.2em] text-accent-dark">
          سوق الوظائف
        </p>
        <h1 className="text-balance text-3xl font-black tracking-tight text-ink sm:text-4xl">
          استكشف الوظائف المتاحة في فلسطين
        </h1>
        <p className="text-pretty text-base leading-8 text-muted">
          ابحث وفلتر بين مئات الفرص المهنية للعثور على الوظيفة التي تناسب مهاراتك وطموحك.
        </p>
      </header>

      {/* Search bar */}
      <div className="flex flex-col gap-3 rounded-3xl border border-border bg-white p-3 shadow-sm shadow-slate-200/60 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-3 rounded-2xl bg-background px-4 py-3">
          <Search className="h-5 w-5 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن مسمى وظيفي أو كلمة مفتاحية..."
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          />
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex items-center justify-center gap-2 rounded-2xl border border-border px-4 py-3 text-sm font-semibold text-brand transition hover:bg-brand-light lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          الفلاتر
          {activeFilterCount > 0 ? (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-xs text-white">
              {activeFilterCount}
            </span>
          ) : null}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-3xl border border-border bg-white p-6 shadow-sm shadow-slate-200/60">
            <JobFilters
              filters={filters}
              options={options}
              salaryCeiling={salaryCeiling}
              onChange={handleChange}
              onReset={handleReset}
            />
          </div>
        </aside>

        {/* Results */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-muted">
              <span className="text-ink">{results.length}</span> وظيفة متاحة
            </p>
          </div>

          {results.length > 0 ? (
            <div className="space-y-4">
              {results.map((job) => (
                <JobListCard
                  key={job.id}
                  job={job}
                  saved={saved.includes(job.id)}
                  onToggleSave={toggleSave}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-border bg-white p-12 text-center">
              <p className="text-lg font-bold text-ink">لا توجد نتائج مطابقة</p>
              <p className="mt-2 text-sm text-muted">
                جرّب تعديل الفلاتر أو كلمات البحث للعثور على وظائف أخرى.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 rounded-2xl bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                إعادة تعيين الفلاتر
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/40"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-border p-4">
              <h2 className="text-base font-bold text-ink">تصفية النتائج</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="إغلاق الفلاتر"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <JobFilters
                filters={filters}
                options={options}
                salaryCeiling={salaryCeiling}
                onChange={handleChange}
                onReset={handleReset}
              />
            </div>
            <div className="border-t border-border p-4">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-full rounded-2xl bg-brand py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
              >
                عرض {results.length} وظيفة
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
