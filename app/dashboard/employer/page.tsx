import { SiteShell } from "@/src/components/layout/site-shell";
import { StatCard } from "@/src/components/dashboard/stat-card";
import { SectionHeading } from "@/src/components/ui/section-heading";
import { dashboardStats } from "@/src/lib/mock-data";

export default function EmployerDashboardPage() {
  return (
    <SiteShell>
      <section className="space-y-8">
        <SectionHeading
          eyebrow="لوحة صاحب العمل"
          title="إدارة الوظائف والمرشحين"
          description="واجهة أساسية لصاحب العمل مع مؤشرات نشر الوظائف واستقبال طلبات التوظيف."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {dashboardStats.employer.map((item) => (
            <StatCard key={item.label} label={item.label} value={item.value} />
          ))}
        </div>

        <div className="surface rounded-[2rem] border border-white/70 p-8 shadow-sm shadow-slate-200/60">
          <h2 className="text-2xl font-bold text-slate-950">وظائفك الحالية</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              "مهندس Frontend أول",
              "أخصائي تسويق رقمي",
              "مدير منتجات",
              "مصمم تجربة مستخدم",
            ].map((role) => (
              <div key={role} className="rounded-3xl bg-slate-50 p-5">
                <p className="text-lg font-bold text-slate-950">{role}</p>
                <p className="mt-1 text-sm text-slate-600">آخر تحديث منذ 3 ساعات</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
