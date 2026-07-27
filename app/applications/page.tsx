"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  FileCheck2,
  Search,
  XCircle,
} from "lucide-react";

type ApplicationStatus =
  | "submitted"
  | "review"
  | "shortlisted"
  | "rejected"
  | "accepted";

type Application = {
  id: number;
  title: string;
  company: string;
  companyInitials: string;
  location: string;
  appliedAt: string;
  status: ApplicationStatus;
  color: string;
};

const statusDetails: Record<
  ApplicationStatus,
  { label: string; classes: string; icon: typeof Clock3 }
> = {
  submitted: {
    label: "تم التقديم",
    classes: "bg-slate-100 text-slate-700",
    icon: FileCheck2,
  },
  review: {
    label: "قيد المراجعة",
    classes: "bg-amber-50 text-amber-700",
    icon: Clock3,
  },
  shortlisted: {
    label: "القائمة المختصرة",
    classes: "bg-blue-50 text-brand",
    icon: CheckCircle2,
  },
  rejected: {
    label: "غير مقبول",
    classes: "bg-red-50 text-red-700",
    icon: XCircle,
  },
  accepted: {
    label: "تم القبول",
    classes: "bg-accent-light text-accent-dark",
    icon: CheckCircle2,
  },
};

const applications: Application[] = [
  {
    id: 1,
    title: "مطوّر واجهات أمامية",
    company: "شركة أبعاد للتكنولوجيا",
    companyInitials: "أت",
    location: "رام الله والبيرة",
    appliedAt: "24 تموز 2026",
    status: "review",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    title: "مهندس برمجيات مبتدئ",
    company: "حلول فلسطين الرقمية",
    companyInitials: "حر",
    location: "عن بُعد",
    appliedAt: "20 تموز 2026",
    status: "shortlisted",
    color: "bg-violet-100 text-violet-700",
  },
  {
    id: 3,
    title: "مهندس أنظمة مدمجة",
    company: "ابتكار للأنظمة الذكية",
    companyInitials: "اذ",
    location: "نابلس",
    appliedAt: "16 تموز 2026",
    status: "submitted",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    id: 4,
    title: "متدرب ضمان جودة",
    company: "شركة المدار للبرمجيات",
    companyInitials: "مر",
    location: "رام الله والبيرة",
    appliedAt: "8 تموز 2026",
    status: "accepted",
    color: "bg-green-100 text-green-700",
  },
  {
    id: 5,
    title: "مطوّر تطبيقات React",
    company: "نواة للحلول التقنية",
    companyInitials: "نت",
    location: "هجين",
    appliedAt: "2 تموز 2026",
    status: "rejected",
    color: "bg-orange-100 text-orange-700",
  },
];

function StatusBadge({ status }: { status: ApplicationStatus }) {
  const details = statusDetails[status];
  const Icon = details.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${details.classes}`}
    >
      <Icon className="h-3.5 w-3.5" />
      {details.label}
    </span>
  );
}

export default function ApplicationsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | ApplicationStatus>("all");

  const filteredApplications = useMemo(
    () =>
      applications.filter((application) => {
        const matchesQuery =
          application.title.includes(query) ||
          application.company.includes(query);
        const matchesStatus = status === "all" || application.status === status;
        return matchesQuery && matchesStatus;
      }),
    [query, status],
  );

  return (
    <div className="min-h-screen bg-background text-ink">
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition hover:text-brand"
              aria-label="العودة"
            >
              <ArrowRight className="h-5 w-5" />
            </Link>
            <div>
              <p className="font-black text-brand">وظفني</p>
              <p className="text-xs text-muted">حساب الباحث عن عمل</p>
            </div>
          </div>
          <Link
            href="/jobs"
            className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
          >
            تصفح الوظائف
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="mb-2 text-sm font-bold text-brand">متابعة طلباتك</p>
          <h1 className="text-3xl font-black">طلباتي</h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            تابع حالة طلبات التوظيف التي أرسلتها من مكان واحد.
          </p>
        </div>

        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-white p-4">
            <p className="text-xs font-bold text-muted">إجمالي الطلبات</p>
            <p className="mt-2 text-2xl font-black">{applications.length}</p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-4">
            <p className="text-xs font-bold text-muted">قيد المتابعة</p>
            <p className="mt-2 text-2xl font-black text-brand">3</p>
          </div>
          <div className="rounded-2xl border border-accent/20 bg-accent-light p-4">
            <p className="text-xs font-bold text-accent-dark">طلبات ناجحة</p>
            <p className="mt-2 text-2xl font-black text-accent-dark">1</p>
          </div>
        </div>

        <section className="overflow-hidden rounded-[1.5rem] border border-border bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="w-full rounded-xl border border-border bg-background py-3 pr-11 pl-4 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10"
                placeholder="ابحث بالوظيفة أو الشركة"
              />
            </div>
            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as "all" | ApplicationStatus)
              }
              className="rounded-xl border border-border bg-white px-4 py-3 text-sm font-bold text-ink outline-none focus:border-brand"
            >
              <option value="all">جميع الحالات</option>
              {Object.entries(statusDetails).map(([value, details]) => (
                <option key={value} value={value}>
                  {details.label}
                </option>
              ))}
            </select>
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-right">
              <thead className="bg-slate-50 text-xs font-bold text-muted">
                <tr>
                  <th className="px-5 py-4">الوظيفة والشركة</th>
                  <th className="px-5 py-4">تاريخ التقديم</th>
                  <th className="px-5 py-4">الحالة الحالية</th>
                  <th className="px-5 py-4">
                    <span className="sr-only">الإجراء</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredApplications.map((application) => (
                  <tr
                    key={application.id}
                    className="transition hover:bg-slate-50/70"
                  >
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-black ${application.color}`}
                        >
                          {application.companyInitials}
                        </div>
                        <div>
                          <p className="font-extrabold">{application.title}</p>
                          <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                            <Building2 className="h-3.5 w-3.5" />
                            {application.company} · {application.location}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-5 text-sm text-muted">
                      {application.appliedAt}
                    </td>
                    <td className="px-5 py-5">
                      <StatusBadge status={application.status} />
                    </td>
                    <td className="px-5 py-5 text-left">
                      <Link
                        href={`/jobs/${application.id}`}
                        className="inline-flex items-center gap-1 rounded-xl border border-border px-3 py-2 text-xs font-bold transition hover:border-brand/30 hover:bg-brand-light hover:text-brand"
                      >
                        عرض الوظيفة
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-border md:hidden">
            {filteredApplications.map((application) => (
              <article key={application.id} className="p-4">
                <div className="flex gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-black ${application.color}`}
                  >
                    {application.companyInitials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-extrabold">{application.title}</h2>
                    <p className="mt-1 truncate text-xs text-muted">
                      {application.company}
                    </p>
                  </div>
                  <StatusBadge status={application.status} />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                  <span className="flex items-center gap-1.5 text-xs text-muted">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {application.appliedAt}
                  </span>
                  <Link
                    href={`/jobs/${application.id}`}
                    className="text-xs font-extrabold text-brand"
                  >
                    عرض الوظيفة
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filteredApplications.length === 0 ? (
            <div className="px-4 py-16 text-center">
              <BriefcaseBusiness className="mx-auto h-9 w-9 text-slate-300" />
              <p className="mt-3 font-extrabold">لا توجد طلبات مطابقة</p>
              <p className="mt-1 text-sm text-muted">
                جرّب تغيير البحث أو الحالة.
              </p>
            </div>
          ) : null}
        </section>
      </main>
    </div>
  );
}
