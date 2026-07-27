import { AlertTriangle, Building2, Users } from "lucide-react";
import { DashboardShell } from "@/src/components/dashboard/dashboard-shell";
import { StatCard } from "@/src/components/dashboard/stat-card";
import { dashboardStats } from "@/src/lib/mock-data";

const statIcons = [Users, Building2, AlertTriangle];

const reviewItems = [
  { title: "مراجعة 9 بلاغات عن وظائف مكررة", priority: "عالية" },
  { title: "اعتماد 14 شركة جديدة", priority: "متوسطة" },
  { title: "متابعة أداء صفحات الوظائف الأكثر زيارة", priority: "منخفضة" },
  { title: "مراجعة طلبات التحقق من الحسابات", priority: "متوسطة" },
];

const priorityStyles: Record<string, string> = {
  عالية: "bg-red-50 text-red-600",
  متوسطة: "bg-brand-light text-brand",
  منخفضة: "bg-accent-light text-accent-dark",
};

export default function AdminDashboardPage() {
  return (
    <DashboardShell role="admin">
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-black text-ink">نظرة عامة على المنصة</h2>
          <p className="mt-1 text-sm text-muted">
            راقب نمو المستخدمين ونشاط الشركات والعناصر التي تحتاج إلى مراجعة.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dashboardStats.admin.map((item, index) => (
            <StatCard
              key={item.label}
              label={item.label}
              value={item.value}
              icon={statIcons[index]}
              trend={index === 0 ? "+2.1% هذا الشهر" : undefined}
            />
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm shadow-slate-200/60 lg:col-span-2">
            <h3 className="text-lg font-bold text-ink">عناصر تحتاج متابعة</h3>
            <div className="mt-5 space-y-3">
              {reviewItems.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-3 rounded-3xl border border-border bg-background px-5 py-4"
                >
                  <span className="text-sm font-medium text-ink">{item.title}</span>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[item.priority]}`}
                  >
                    {item.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm shadow-slate-200/60">
            <h3 className="text-lg font-bold text-ink">أحدث النشاطات</h3>
            <ul className="mt-5 space-y-4 text-sm">
              {[
                { text: "انضمام شركة مدار الرقمية", time: "منذ 10 دقائق" },
                { text: "نشر 24 وظيفة جديدة", time: "منذ ساعة" },
                { text: "تسجيل 320 مستخدم جديد", time: "اليوم" },
                { text: "إغلاق 12 بلاغ", time: "أمس" },
              ].map((activity) => (
                <li key={activity.text} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <div>
                    <p className="font-medium text-ink">{activity.text}</p>
                    <p className="text-xs text-muted">{activity.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
