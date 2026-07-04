"use client";

import Link from "next/link";
import { useState } from "react";
import { LockKeyhole, Mail } from "lucide-react";
import { AuthLayout } from "@/src/components/auth/auth-layout";
import { AuthField } from "@/src/components/auth/auth-field";
import { GoogleButton } from "@/src/components/auth/google-button";

export default function LoginPage() {
  const [remember, setRemember] = useState(true);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
  }

  return (
    <AuthLayout
      eyebrow="تسجيل الدخول"
      title="مرحباً بعودتك"
      description="ادخل إلى حسابك لمتابعة طلباتك أو إدارة وظائفك ومنشوراتك."
      footer={
        <>
          ليس لديك حساب؟{" "}
          <Link href="/register" className="font-bold text-brand hover:underline">
            إنشاء حساب جديد
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthField
          label="البريد الإلكتروني"
          icon={Mail}
          type="email"
          name="email"
          placeholder="name@company.com"
          autoComplete="email"
          required
        />

        <AuthField
          label="كلمة المرور"
          icon={LockKeyhole}
          type="password"
          name="password"
          placeholder="********"
          autoComplete="current-password"
          required
        />

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-muted">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="h-4 w-4 rounded border-border text-brand focus:ring-brand"
            />
            تذكرني
          </label>
          <Link href="#" className="font-semibold text-brand hover:underline">
            نسيت كلمة المرور؟
          </Link>
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-brand px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
        >
          دخول
        </button>

        <div className="flex items-center gap-3 text-xs font-medium text-muted">
          <span className="h-px flex-1 bg-border" />
          أو
          <span className="h-px flex-1 bg-border" />
        </div>

        <GoogleButton label="الدخول باستخدام Google" />
      </form>
    </AuthLayout>
  );
}
