import { LockKeyhole, Mail } from "lucide-react";
import { SiteShell } from "@/src/components/layout/site-shell";
import { ButtonLink } from "@/src/components/ui/button-link";

export default function LoginPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-2xl">
        <div className="surface rounded-[2rem] border border-white/70 p-8 shadow-xl shadow-blue-100/40 sm:p-10">
          <div className="mb-8 space-y-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-600">
              تسجيل الدخول
            </p>
            <h1 className="text-3xl font-black text-slate-950">مرحباً بعودتك</h1>
            <p className="text-slate-600">
              ادخل إلى حسابك لمتابعة الطلبات أو إدارة الوظائف والمنشورات.
            </p>
          </div>

          <form className="space-y-5">
            <label className="block space-y-2">
              <span className="text-sm font-semibold text-slate-700">البريد الإلكتروني</span>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <Mail className="h-5 w-5 text-blue-600" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full border-0 bg-transparent text-slate-900 outline-none"
                />
              </div>
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-slate-700">كلمة المرور</span>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <LockKeyhole className="h-5 w-5 text-blue-600" />
                <input
                  type="password"
                  placeholder="********"
                  className="w-full border-0 bg-transparent text-slate-900 outline-none"
                />
              </div>
            </label>

            <button
              type="submit"
              className="w-full rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              دخول
            </button>
          </form>

          <div className="mt-6 flex justify-center">
            <ButtonLink href="/register" variant="ghost" className="text-blue-700">
              ليس لديك حساب؟ إنشاء حساب جديد
            </ButtonLink>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
