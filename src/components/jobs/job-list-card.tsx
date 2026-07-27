"use client";

import Link from "next/link";
import {
  Bookmark,
  BriefcaseBusiness,
  Clock,
  MapPin,
  Monitor,
  Wallet,
} from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import type { Job } from "@/src/types/job";

type JobListCardProps = {
  job: Job;
  saved: boolean;
  onToggleSave: (id: string) => void;
};

function initials(name: string) {
  return name.trim().charAt(0);
}

export function JobListCard({ job, saved, onToggleSave }: JobListCardProps) {
  return (
    <article className="rounded-3xl border border-border bg-white p-5 shadow-sm shadow-slate-200/60 transition hover:border-brand/30 hover:shadow-lg hover:shadow-brand/10 sm:p-6">
      <div className="flex items-start gap-4">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-light text-xl font-black text-brand"
          aria-hidden="true"
        >
          {initials(job.company)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Badge>{job.category}</Badge>
              <h3 className="mt-2 truncate text-lg font-bold text-ink">
                <Link href={`/jobs/${job.id}`} className="hover:text-brand">
                  {job.title}
                </Link>
              </h3>
              <p className="mt-1 text-sm font-medium text-muted">{job.company}</p>
            </div>

            <button
              type="button"
              onClick={() => onToggleSave(job.id)}
              aria-pressed={saved}
              aria-label={saved ? "إزالة الوظيفة من المحفوظات" : "حفظ الوظيفة"}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
                saved
                  ? "border-accent bg-accent-light text-accent-dark"
                  : "border-border bg-white text-muted hover:border-brand/40 hover:text-brand"
              }`}
            >
              <Bookmark className={`h-5 w-5 ${saved ? "fill-current" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 text-sm text-muted sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-accent" />
          <span>{job.city}</span>
        </div>
        <div className="flex items-center gap-2">
          <BriefcaseBusiness className="h-4 w-4 text-accent" />
          <span>{job.type}</span>
        </div>
        <div className="flex items-center gap-2">
          <Monitor className="h-4 w-4 text-accent" />
          <span>{job.workMode}</span>
        </div>
        <div className="flex items-center gap-2">
          <Wallet className="h-4 w-4 text-accent" />
          <span>{job.salary}</span>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-2 text-xs font-medium text-muted">
          <Clock className="h-4 w-4" />
          {job.postedAt}
        </span>
        <div className="flex items-center gap-2">
          <Link
            href={`/jobs/${job.id}`}
            className="rounded-2xl border border-border px-4 py-2 text-sm font-semibold text-brand transition hover:border-brand/40 hover:bg-brand-light"
          >
            التفاصيل
          </Link>
          <Link
            href={`/jobs/${job.id}`}
            className="rounded-2xl bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            تقدّم الآن
          </Link>
        </div>
      </div>
    </article>
  );
}
