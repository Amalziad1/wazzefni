import { Bookmark, CalendarCheck, FileText, MapPin } from "lucide-react";
import { DashboardShell } from "@/src/components/dashboard/dashboard-shell";
import { StatCard } from "@/src/components/dashboard/stat-card";
import { dashboardStats, featuredJobs } from "@/src/lib/mock-data";

const statIcons = [FileText, CalendarCheck, Bookmark];

export default function JobSeekerDashboardPage() {
  return (
    <DashboardShell role="job-seeker">
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-black text-ink">مرحباً ليان، جاهزة لفرصتك القادمة؟</h2>
          <p className="mt-1 text-sm text-muted">
            هذه نظرة سريعة على نشاطك وأحدث الوظائف الموصى بها لك.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dashboardStats.seeker.map((item, index) => (
            <StatCard
              key={item.label}
              label={item.label}
              value={item.value}
              icon={statIcons[index]}
              trend={index === 0 ? "+3 هذا الأسبوع" : undefined}
            />
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm shadow-slate-200/60 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-ink">وظائف موصى بها لك</h3>
              <span className="text-sm font-semibold text-brand">عرض الكل</span>
            </div>
            <div className="mt-5 space-y-4">
              {featuredJobs.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col gap-3 rounded-3xl border border-border bg-background p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-base font-bold text-ink">{job.title}</p>
                    <p className="mt-1 flex items-center gap-2 text-sm text-muted">
                      <span>{job.company}</span>
                      <span className="text-border">•</span>
                      <MapPin className="h-3.5 w-3.5 text-accent" />
                      <span>{job.location}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
                      {job.type}
                    </span>
                    <button
                      type="button"
                      className="rounded-2xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
                    >
                      تقديم
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm shadow-slate-200/60">
            <h3 className="text-lg font-bold text-ink">اكتمال ملفك الشخصي</h3>
            <div className="mt-5 flex items-center gap-4">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-brand-light">
                <span className="text-xl font-black text-brand">75%</span>
              </div>
              <p className="text-sm text-muted">
                أكمل سيرتك الذاتية ومهاراتك لزيادة فرص ظهورك أمام أصحاب العمل.
              </p>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li className="flex items-center justify-between rounded-2xl bg-background px-4 py-3">
                <span>إضافة سيرة ذاتية</span>
                <span className="font-semibold text-accent-dark">تم</span>
              </li>
              <li className="flex items-center justify-between rounded-2xl bg-background px-4 py-3">
                <span>إضافة المهارات</span>
                <span className="font-semibold text-brand">مطلوب</span>
              </li>
              <li className="flex items-center justify-between rounded-2xl bg-background px-4 py-3">
                <span>إضافة صورة شخصية</span>
                <span className="font-semibold text-brand">مطلوب</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
