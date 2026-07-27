import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Building2,
  Calendar,
  Clock,
  MapPin,
  Monitor,
  BriefcaseBusiness,
  Wallet,
  GraduationCap,
  CheckCircle2,
  Gift,
  ArrowLeft,
} from "lucide-react";
import { SiteShell } from "@/src/components/layout/site-shell";
import { Badge } from "@/src/components/ui/badge";
import { JobDetailActions } from "@/src/components/jobs/job-detail-actions";
import { companyProfiles, featuredJobs } from "@/src/lib/mock-data";
import type { Job } from "@/src/types/job";

type JobDetailsPageProps = {
  params: Promise<{ id: string }>;
};

const fallbackRequirements = [
  "خبرة عملية ذات صلة بالمجال المطلوب",
  "مهارات تواصل قوية باللغتين العربية والإنجليزية",
  "القدرة على العمل ضمن فريق وإدارة الوقت بكفاءة",
  "الالتزام والدافعية للتعلم والتطور المستمر",
];

const fallbackBenefits = [
  "راتب تنافسي يتناسب مع الخبرة",
  "بيئة عمل داعمة ومحفزة",
  "فرص للتطور والنمو المهني",
  "إجازات مدفوعة وتأمين صحي",
];

export async function generateMetadata({
  params,
}: JobDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const job = featuredJobs.find((item) => item.id === id);
  if (!job) {
    return { title: "وظيفة غير موجودة | وظفني" };
  }
  return {
    title: `${job.title} - ${job.company} | وظفني`,
    description: job.summary,
  };
}

function initials(name: string) {
  return name.trim().charAt(0);
}

function MetaItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-border bg-white p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <p className="mt-1 truncate font-semibold text-ink">{value}</p>
      </div>
    </div>
  );
}

function ListSection({
  title,
  icon: Icon,
  items,
}: {
  title: string;
  icon: typeof CheckCircle2;
  items: string[];
}) {
  return (
    <section className="mt-8">
      <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
        <Icon className="h-6 w-6 text-accent" />
        {title}
      </h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-base leading-8 text-muted">
            <CheckCircle2 className="mt-1.5 h-5 w-5 shrink-0 text-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function JobDetailsPage({ params }: JobDetailsPageProps) {
  const { id } = await params;
  const job: Job | undefined = featuredJobs.find((item) => item.id === id);

  if (!job) {
    notFound();
  }

  const requirements = job.requirements ?? fallbackRequirements;
  const benefits = job.benefits ?? fallbackBenefits;
  const skills = job.skills ?? job.tags;
  const description = job.description ?? job.summary;
  const company = companyProfiles[job.company];
  const similarJobs = featuredJobs
    .filter((item) => item.category === job.category && item.id !== job.id)
    .slice(0, 3);

  return (
    <SiteShell>
      <div className="pb-24 lg:pb-0">
        <nav className="mb-6 flex items-center gap-2 text-sm text-muted">
          <Link href="/jobs" className="flex items-center gap-1 hover:text-brand">
            <ArrowLeft className="h-4 w-4" />
            العودة إلى الوظائف
          </Link>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.5fr_0.5fr]">
          <div className="space-y-8">
            {/* Header card */}
            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm shadow-slate-200/60 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-light text-2xl font-black text-brand"
                  aria-hidden="true"
                >
                  {initials(job.company)}
                </div>
                <div className="min-w-0 flex-1">
                  <Badge>{job.category}</Badge>
                  <h1 className="mt-3 text-balance text-3xl font-black tracking-tight text-ink sm:text-4xl">
                    {job.title}
                  </h1>
                  <p className="mt-2 flex items-center gap-2 text-lg font-medium text-muted">
                    <Building2 className="h-5 w-5 text-brand" />
                    {job.company}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <MetaItem icon={MapPin} label="المدينة" value={job.city} />
                <MetaItem icon={BriefcaseBusiness} label="نوع الوظيفة" value={job.type} />
                <MetaItem icon={Monitor} label="نمط العمل" value={job.workMode} />
                <MetaItem icon={Wallet} label="نطاق الراتب" value={job.salary} />
                <MetaItem icon={GraduationCap} label="الخبرة" value={job.experience} />
                <MetaItem icon={Calendar} label="تاريخ النشر" value={job.postedAt} />
              </div>

              <div className="mt-6 hidden lg:block">
                <JobDetailActions jobTitle={job.title} variant="inline" />
              </div>
            </div>

            {/* Description + lists */}
            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm shadow-slate-200/60 sm:p-8">
              <section>
                <h2 className="text-2xl font-bold text-ink">الوصف الوظيفي</h2>
                <p className="mt-4 text-base leading-8 text-muted">{description}</p>
              </section>

              <ListSection
                title="المسؤوليات"
                icon={CheckCircle2}
                items={job.responsibilities}
              />
              <ListSection title="المتطلبات" icon={CheckCircle2} items={requirements} />

              <section className="mt-8">
                <h2 className="text-2xl font-bold text-ink">المهارات المطلوبة</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-brand-light px-4 py-2 text-sm font-semibold text-brand"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              <ListSection title="المزايا" icon={Gift} items={benefits} />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm shadow-slate-200/60">
              <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
                <Building2 className="h-5 w-5 text-brand" />
                عن الشركة
              </h2>
              <div className="mt-4 flex items-center gap-3">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-light text-lg font-black text-brand"
                  aria-hidden="true"
                >
                  {initials(job.company)}
                </div>
                <p className="font-bold text-ink">{job.company}</p>
              </div>
              {company ? (
                <>
                  <p className="mt-4 text-sm leading-7 text-muted">{company.about}</p>
                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <dt className="text-muted">القطاع</dt>
                      <dd className="font-semibold text-ink">{company.industry}</dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-muted">الموقع</dt>
                      <dd className="font-semibold text-ink">{company.location}</dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-muted">حجم الشركة</dt>
                      <dd className="font-semibold text-ink">{company.size}</dd>
                    </div>
                  </dl>
                </>
              ) : null}
            </div>

            <div className="rounded-[2rem] border border-border bg-brand p-6 text-white shadow-lg shadow-brand/25">
              <h2 className="text-lg font-bold">مهتم بهذه الوظيفة؟</h2>
              <p className="mt-2 text-sm leading-7 text-white/80">
                أنشئ حسابك وقدّم طلبك خلال دقائق وتابع حالة التقديم من لوحة التحكم.
              </p>
              <Link
                href="/register"
                className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-brand transition hover:bg-white/90"
              >
                <Clock className="h-4 w-4" />
                إنشاء حساب للتقديم
              </Link>
            </div>
          </aside>
        </div>

        {/* Similar jobs */}
        {similarJobs.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-ink">وظائف مشابهة</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {similarJobs.map((item) => (
                <Link
                  key={item.id}
                  href={`/jobs/${item.id}`}
                  className="group rounded-3xl border border-border bg-white p-5 shadow-sm shadow-slate-200/60 transition hover:border-brand/30 hover:shadow-lg hover:shadow-brand/10"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-lg font-black text-brand"
                      aria-hidden="true"
                    >
                      {initials(item.company)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-bold text-ink group-hover:text-brand">
                        {item.title}
                      </h3>
                      <p className="truncate text-sm text-muted">{item.company}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-accent" />
                      {item.city}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Wallet className="h-4 w-4 text-accent" />
                      {item.salary}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {/* Mobile sticky apply bar */}
      <JobDetailActions jobTitle={job.title} variant="sticky" />
    </SiteShell>
  );
}
