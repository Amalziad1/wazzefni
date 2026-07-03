import { ArrowLeft, BriefcaseBusiness, Building2, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/src/components/layout/site-shell";
import { JobCard } from "@/src/components/jobs/job-card";
import { Badge } from "@/src/components/ui/badge";
import { ButtonLink } from "@/src/components/ui/button-link";
import { SectionHeading } from "@/src/components/ui/section-heading";
import { featuredJobs } from "@/src/lib/mock-data";

export default function Home() {
  return (
    <SiteShell>
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-6">
          <Badge>منصة عربية أولاً للتوظيف الذكي</Badge>
          <div className="space-y-5">
            <h1 className="text-balance text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              اكتشف فرصاً أفضل، ووظف بسرعة أكبر عبر تجربة عربية احترافية.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              وظفني يجمع الباحثين عن العمل وأصحاب الشركات في منصة واحدة بتصميم RTL
              واضح، صفحات سريعة، ولوحات تحكم عملية لكل دور.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/jobs">تصفح الوظائف</ButtonLink>
            <ButtonLink href="/register" variant="secondary">
              أنشئ حسابك
            </ButtonLink>
          </div>
        </div>

        <div className="surface rounded-[2rem] border border-white/70 p-6 shadow-xl shadow-blue-100/60 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "للباحثين",
                text: "حفظ الوظائف وتتبع الطلبات بسهولة.",
                icon: <BriefcaseBusiness className="h-5 w-5" />,
              },
              {
                title: "للشركات",
                text: "إدارة الوظائف والمرشحين من لوحة واحدة.",
                icon: <Building2 className="h-5 w-5" />,
              },
              {
                title: "للإدارة",
                text: "مراجعة الأداء والتحكم في المنصة.",
                icon: <ShieldCheck className="h-5 w-5" />,
              },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl bg-slate-950 p-5 text-white">
                <div className="mb-4 inline-flex rounded-2xl bg-white/10 p-3 text-emerald-300">
                  {item.icon}
                </div>
                <h2 className="text-lg font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16 space-y-8">
        <SectionHeading
          eyebrow="فرص مميزة"
          title="أحدث الوظائف على المنصة"
          description="مجموعة أولية من الوظائف لعرض تجربة التصفح والتفاصيل داخل النسخة الأساسية."
        />
        <div className="grid gap-6">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
        <div className="flex justify-start">
          <ButtonLink href="/jobs" variant="ghost" className="gap-2 text-blue-700">
            عرض جميع الوظائف
            <ArrowLeft className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>
    </SiteShell>
  );
}
