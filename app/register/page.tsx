"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Building2,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  UserRound,
  UserRoundPlus,
} from "lucide-react";
import { AuthLayout } from "@/src/components/auth/auth-layout";
import { AuthField } from "@/src/components/auth/auth-field";
import { RoleCard } from "@/src/components/auth/role-card";

const cities = [
  "رام الله",
  "نابلس",
  "غزة",
  "الخليل",
  "بيت لحم",
  "جنين",
  "طولكرم",
  "قلقيلية",
  "أريحا",
];

type Role = "seeker" | "employer";

export default function RegisterPage() {
  const [role, setRole] = useState<Role>("seeker");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
  }

  return (
    <AuthLayout
      maxWidth="lg"
      eyebrow="إنشاء حساب"
      title="ابدأ رحلتك على وظفني"
      description="اختر نوع حسابك أولاً ثم أدخل بياناتك، ستظهر الحقول المناسبة لدورك تلقائياً."
      footer={
        <>
          لديك حساب بالفعل؟{" "}
          <Link href="/login" className="font-bold text-brand hover:underline">
            تسجيل الدخول
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <fieldset className="space-y-3">
          <legend className="mb-1 text-sm font-semibold text-ink">
            اختر نوع الحساب
          </legend>
          <div className="grid gap-4 md:grid-cols-2">
            <RoleCard
              title="باحث عن عمل"
              description="أنشئ ملفك، احفظ الوظائف، وتابع الطلبات والمقابلات."
              icon={<UserRound className="h-6 w-6" />}
              accent="blue"
              selected={role === "seeker"}
              onSelect={() => setRole("seeker")}
            />
            <RoleCard
              title="صاحب عمل"
              description="أنشر الوظائف، راجع المرشحين، وأدر فريق التوظيف."
              icon={<Building2 className="h-6 w-6" />}
              accent="green"
              selected={role === "employer"}
              onSelect={() => setRole("employer")}
            />
          </div>
        </fieldset>

        <div className="grid gap-5 md:grid-cols-2">
          <AuthField
            label="الاسم الكامل"
            icon={UserRound}
            type="text"
            name="fullName"
            placeholder="أدخل اسمك الكامل"
            autoComplete="name"
            required
          />

          {role === "employer" ? (
            <AuthField
              label="اسم الشركة"
              icon={Building2}
              type="text"
              name="companyName"
              placeholder="أدخل اسم الشركة"
              required
            />
          ) : null}

          <AuthField
            label="البريد الإلكتروني"
            icon={Mail}
            type="email"
            name="email"
            placeholder="name@company.com"
            autoComplete="email"
            required
          />

          <AuthField label="المدينة" icon={MapPin}>
            <select
              name="city"
              required
              defaultValue=""
              className="w-full border-0 bg-transparent text-sm text-ink outline-none"
              aria-label="المدينة"
            >
              <option value="" disabled>
                اختر مدينتك
              </option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </AuthField>

          <AuthField
            label="رقم الهاتف"
            icon={Phone}
            type="tel"
            name="phone"
            placeholder="05x xxx xxxx"
            autoComplete="tel"
            required
          />

          <AuthField
            label="كلمة المرور"
            icon={LockKeyhole}
            type="password"
            name="password"
            placeholder="أنشئ كلمة مرور قوية"
            autoComplete="new-password"
            required
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark sm:w-auto"
        >
          <UserRoundPlus className="h-4 w-4" />
          إنشاء الحساب
        </button>
      </form>
    </AuthLayout>
  );
}
