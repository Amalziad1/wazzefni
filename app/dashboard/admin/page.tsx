import { SiteShell } from "@/src/components/layout/site-shell";
import { StatCard } from "@/src/components/dashboard/stat-card";
import { SectionHeading } from "@/src/components/ui/section-heading";
import { dashboardStats } from "@/src/lib/mock-data";

export default function AdminDashboardPage() {
  return (
    <SiteShell>
      <section className="space-y-8">
        <SectionHeading
          eyebrow="لوحة الإدارة"
          title="مراقبة صحة المنصة"
          description="صفحة تأسيسية للمشرف تعرض حالة الاستخدام والنشاط العام وعناصر تحتاج مراجعة."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {dashboardStats.admin.map((item) => (
            <StatCard key={item.label} label={item.label} value={item.value} />
          ))}
        </div>

        <div className="surface rounded-[2rem] border border-white/70 p-8 shadow-sm shadow-slate-200/60">
          <h2 className="text-2xl font-bold text-slate-950">عناصر تحتاج متابعة</h2>
          <div className="mt-6 space-y-4">
            {[
              "مراجعة 9 بلاغات عن وظائف مكررة",
              "اعتماد 14 شركة جديدة",
              "متابعة أداء صفحات الوظائف الأكثر زيارة",
            ].map((item) => (
              <div key={item} className="rounded-3xl bg-slate-50 p-5 text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
