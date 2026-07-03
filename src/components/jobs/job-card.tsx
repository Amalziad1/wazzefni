import Link from "next/link";
import { BriefcaseBusiness, MapPin, Wallet } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import type { Job } from "@/src/types/job";

type JobCardProps = {
  job: Job;
};

export function JobCard({ job }: JobCardProps) {
  return (
    <article className="rounded-3xl border border-border bg-white p-6 shadow-sm shadow-slate-200/60 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/10">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <Badge>{job.category}</Badge>
          <div>
            <h3 className="text-xl font-bold text-ink">{job.title}</h3>
            <p className="mt-1 text-sm font-medium text-muted">{job.company}</p>
          </div>
        </div>
        <p className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
          {job.postedAt}
        </p>
      </div>

      <div className="mt-5 grid gap-3 text-sm text-muted sm:grid-cols-3">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-accent" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <BriefcaseBusiness className="h-4 w-4 text-accent" />
          <span>{job.type}</span>
        </div>
        <div className="flex items-center gap-2">
          <Wallet className="h-4 w-4 text-accent" />
          <span>{job.salary}</span>
        </div>
      </div>

      <p className="mt-5 text-sm leading-7 text-muted">{job.summary}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {job.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-background px-3 py-1 text-xs font-medium text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm text-muted">الخبرة المطلوبة: {job.experience}</span>
        <Link
          href={`/jobs/${job.id}`}
          className="rounded-2xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          عرض التفاصيل
        </Link>
      </div>
    </article>
  );
}
