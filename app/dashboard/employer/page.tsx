import { Briefcase, TrendingUp, Users } from "lucide-react";
import { DashboardShell } from "@/src/components/dashboard/dashboard-shell";
import { StatCard } from "@/src/components/dashboard/stat-card";
import { dashboardStats } from "@/src/lib/mock-data";

const statIcons = [Briefcase, Users, TrendingUp];

const openRoles = [
  { title: "مهندس واجهات أمامية أول", applicants: 42, status: "نشطة" },
  { title: "أخصائي تسويق رقمي", applicants: 28, status: "نشطة" },
  { title: "مدير منتجات", applicants: 12, status: "مراجعة" },
  { title: "مصمم تجربة مستخدم", applicants: 19, status: "نشطة" },
];

export default function EmployerDashboardPage() {
  return (
    <DashboardShell role="employer">
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-black text-ink">أهلاً بك في لوحة شركتك</h2>
            <p className="mt-1 text-sm text-muted">
              تابع أداء وظائفك المنشورة وطلبات المتقدمين الجدد.
            </p>
          </div>
          <button
            type="button"
            className="rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-dark"
          >
            نشر وظيفة جديدة
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dashboardStats.employer.map((item, index) => (
            <StatCard
              key={item.label}
              label={item.label}
              value={item.value}
              icon={statIcons[index]}
              trend={index === 1 ? "+18 اليوم" : undefined}
            />
          ))}
        </div>

        <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm shadow-slate-200/60">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-ink">وظائفك الحالية</h3>
            <span className="text-sm font-semibold text-brand">إدارة الكل</span>
          </div>
          <div className="mt-5 overflow-hidden rounded-3xl border border-border">
            <table className="w-full text-right text-sm">
              <thead className="bg-background text-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">الوظيفة</th>
                  <th className="px-5 py-3 font-semibold">المتقدمون</th>
                  <th className="px-5 py-3 font-semibold">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {openRoles.map((role) => (
                  <tr key={role.title} className="bg-white">
                    <td className="px-5 py-4 font-semibold text-ink">{role.title}</td>
                    <td className="px-5 py-4 text-muted">{role.applicants} متقدم</td>
                    <td className="px-5 py-4">
                      <span
                        className={
                          role.status === "نشطة"
                            ? "rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-accent-dark"
                            : "rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand"
                        }
                      >
                        {role.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
