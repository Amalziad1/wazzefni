import { notFound } from "next/navigation";
import { SiteShell } from "@/src/components/layout/site-shell";
import { Badge } from "@/src/components/ui/badge";
import { ButtonLink } from "@/src/components/ui/button-link";
import { featuredJobs } from "@/src/lib/mock-data";

type JobDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function JobDetailsPage({ params }: JobDetailsPageProps) {
  const { id } = await params;
  const job = featuredJobs.find((item) => item.id === id);

  if (!job) {
    notFound();
  }

  return (
    <SiteShell>
      <section className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="surface rounded-[2rem] border border-white/70 p-8 shadow-xl shadow-slate-200/60 sm:p-10">
          <Badge>{job.category}</Badge>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-950">
            {job.title}
          </h1>
          <p className="mt-3 text-lg font-medium text-slate-500">{job.company}</p>
          <p className="mt-6 text-base leading-8 text-slate-600">{job.summary}</p>

          <div className="mt-8 grid gap-4 rounded-3xl bg-slate-50 p-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">الموقع</p>
              <p className="mt-1 font-semibold text-slate-950">{job.location}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">نوع الوظيفة</p>
              <p className="mt-1 font-semibold text-slate-950">{job.type}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">الراتب</p>
              <p className="mt-1 font-semibold text-slate-950">{job.salary}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">الخبرة</p>
              <p className="mt-1 font-semibold text-slate-950">{job.experience}</p>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-bold text-slate-950">المسؤوليات</h2>
            <ul className="mt-4 space-y-3 text-slate-600">
              {job.responsibilities.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="surface rounded-[2rem] border border-white/70 p-6 shadow-sm shadow-slate-200/60">
            <p className="text-sm font-medium text-slate-500">تاريخ النشر</p>
            <p className="mt-2 text-xl font-bold text-slate-950">{job.postedAt}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="surface rounded-[2rem] border border-white/70 p-6 shadow-sm shadow-slate-200/60">
            <h2 className="text-xl font-bold text-slate-950">خطوات سريعة</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              هذه الصفحة الأساسية تعرض هيكل تفاصيل الوظيفة. ربط التقديم الفعلي مع
              Supabase يمكن إضافته لاحقاً فوق هذا الأساس.
            </p>
            <div className="mt-6 space-y-3">
              <ButtonLink href="/register" className="w-full">
                إنشاء حساب للتقديم
              </ButtonLink>
              <ButtonLink href="/jobs" variant="secondary" className="w-full">
                العودة إلى الوظائف
              </ButtonLink>
            </div>
          </div>
        </aside>
      </section>
    </SiteShell>
  );
}
