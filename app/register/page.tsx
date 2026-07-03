import { BriefcaseBusiness, Building2, UserRoundPlus } from "lucide-react";
import { SiteShell } from "@/src/components/layout/site-shell";
import { RoleCard } from "@/src/components/auth/role-card";

export default function RegisterPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-4xl">
        <div className="surface rounded-[2rem] border border-white/70 p-8 shadow-xl shadow-emerald-100/40 sm:p-10">
          <div className="mb-8 space-y-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-600">
              إنشاء حساب
            </p>
            <h1 className="text-3xl font-black text-slate-950">ابدأ رحلتك على وظفني</h1>
            <p className="mx-auto max-w-2xl text-slate-600">
              اختر دورك أولاً ثم أدخل بياناتك الأساسية. الواجهة معدّة للباحث عن
              عمل ولصاحب العمل من البداية.
            </p>
          </div>

          <form className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <RoleCard
                title="باحث عن عمل"
                description="أنشئ ملفك، احفظ الوظائف، وتابع الطلبات والمقابلات."
                icon={<BriefcaseBusiness className="h-5 w-5" />}
                accent="blue"
              />
              <RoleCard
                title="صاحب عمل"
                description="أنشر الوظائف، راجع المرشحين، وأدر فريق التوظيف."
                icon={<Building2 className="h-5 w-5" />}
                accent="green"
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="block space-y-2">
                <span className="text-sm font-semibold text-slate-700">الاسم الكامل</span>
                <input
                  type="text"
                  placeholder="أدخل اسمك"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-300"
                />
              </label>
              <label className="block space-y-2">
                <span className="text-sm font-semibold text-slate-700">البريد الإلكتروني</span>
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-300"
                />
              </label>
            </div>

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-slate-700">كلمة المرور</span>
              <input
                type="password"
                placeholder="أنشئ كلمة مرور قوية"
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-300"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <UserRoundPlus className="h-4 w-4" />
              إنشاء الحساب
            </button>
          </form>
        </div>
      </section>
    </SiteShell>
  );
}
