import { SiteShell } from "@/src/components/layout/site-shell";
import { StatCard } from "@/src/components/dashboard/stat-card";
import { SectionHeading } from "@/src/components/ui/section-heading";
import { dashboardStats, featuredJobs } from "@/src/lib/mock-data";

export default function JobSeekerDashboardPage() {
  return (
    <SiteShell>
      <section className="space-y-8">
        <SectionHeading
          eyebrow="لوحة الباحث"
          title="متابعة طلباتك وفرصك"
          description="نظرة أولية على نشاط المستخدم الباحث عن عمل مع بطاقات إحصائية وفرص موصى بها."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {dashboardStats.seeker.map((item) => (
            <StatCard key={item.label} label={item.label} value={item.value} />
          ))}
        </div>

        <div className="surface rounded-[2rem] border border-white/70 p-8 shadow-sm shadow-slate-200/60">
          <h2 className="text-2xl font-bold text-slate-950">وظائف مناسبة لك</h2>
          <div className="mt-6 grid gap-4">
            {featuredJobs.slice(0, 2).map((job) => (
              <div key={job.id} className="rounded-3xl bg-slate-50 p-5">
                <p className="text-lg font-bold text-slate-950">{job.title}</p>
                <p className="mt-1 text-sm text-slate-600">
                  {job.company} - {job.location}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
