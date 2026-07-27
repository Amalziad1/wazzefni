"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Download,
  Filter,
  Mail,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  Users,
} from "lucide-react";

type ApplicantStatus =
  | "new"
  | "review"
  | "shortlisted"
  | "interview"
  | "rejected";

type Applicant = {
  id: number;
  name: string;
  initials: string;
  title: string;
  city: string;
  experience: string;
  experienceYears: number;
  skills: string[];
  status: ApplicantStatus;
  shortlisted: boolean;
  appliedAt: string;
  color: string;
};

const statusOptions: { value: ApplicantStatus; label: string }[] = [
  { value: "new", label: "طلب جديد" },
  { value: "review", label: "قيد المراجعة" },
  { value: "shortlisted", label: "القائمة المختصرة" },
  { value: "interview", label: "مقابلة" },
  { value: "rejected", label: "غير مناسب" },
];

const initialApplicants: Applicant[] = [
  {
    id: 1,
    name: "سارة خالد",
    initials: "سخ",
    title: "مطوّر واجهات أمامية",
    city: "رام الله والبيرة",
    experience: "3 سنوات",
    experienceYears: 3,
    skills: ["React", "TypeScript", "Tailwind"],
    status: "new",
    shortlisted: false,
    appliedAt: "اليوم",
    color: "bg-violet-100 text-violet-700",
  },
  {
    id: 2,
    name: "محمد نصّار",
    initials: "من",
    title: "مطوّر واجهات أمامية",
    city: "نابلس",
    experience: "5 سنوات",
    experienceYears: 5,
    skills: ["Next.js", "React", "Figma"],
    status: "review",
    shortlisted: false,
    appliedAt: "منذ يوم",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 3,
    name: "ليان أحمد",
    initials: "لأ",
    title: "مصمم UI/UX",
    city: "الخليل",
    experience: "سنتان",
    experienceYears: 2,
    skills: ["Figma", "UX Research", "Prototyping"],
    status: "shortlisted",
    shortlisted: true,
    appliedAt: "منذ يومين",
    color: "bg-pink-100 text-pink-700",
  },
  {
    id: 4,
    name: "عمر عوض",
    initials: "عع",
    title: "مطوّر واجهات أمامية",
    city: "بيت لحم",
    experience: "بدون خبرة",
    experienceYears: 0,
    skills: ["JavaScript", "CSS", "Git"],
    status: "new",
    shortlisted: false,
    appliedAt: "منذ 3 أيام",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    id: 5,
    name: "رنا سمير",
    initials: "رس",
    title: "مهندس ضمان جودة",
    city: "رام الله والبيرة",
    experience: "4 سنوات",
    experienceYears: 4,
    skills: ["Testing", "Cypress", "Jira"],
    status: "interview",
    shortlisted: true,
    appliedAt: "منذ 4 أيام",
    color: "bg-green-100 text-green-700",
  },
];

const statusStyles: Record<ApplicantStatus, string> = {
  new: "border-blue-200 bg-blue-50 text-blue-700",
  review: "border-amber-200 bg-amber-50 text-amber-700",
  shortlisted: "border-violet-200 bg-violet-50 text-violet-700",
  interview: "border-green-200 bg-green-50 text-green-700",
  rejected: "border-red-200 bg-red-50 text-red-700",
};

export default function ApplicantsPage() {
  const [applicants, setApplicants] = useState(initialApplicants);
  const [query, setQuery] = useState("");
  const [jobFilter, setJobFilter] = useState("all");
  const [cityFilter, setCityFilter] = useState("all");
  const [experienceFilter, setExperienceFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [notice, setNotice] = useState("");

  const filteredApplicants = useMemo(
    () =>
      applicants.filter((applicant) => {
        const normalizedQuery = query.trim().toLowerCase();
        const matchesQuery =
          applicant.name.toLowerCase().includes(normalizedQuery) ||
          applicant.title.toLowerCase().includes(normalizedQuery) ||
          applicant.skills.some((skill) =>
            skill.toLowerCase().includes(normalizedQuery),
          );
        const matchesJob = jobFilter === "all" || applicant.title === jobFilter;
        const matchesCity =
          cityFilter === "all" || applicant.city === cityFilter;
        const matchesExperience =
          experienceFilter === "all" ||
          (experienceFilter === "junior" && applicant.experienceYears <= 2) ||
          (experienceFilter === "mid" &&
            applicant.experienceYears >= 3 &&
            applicant.experienceYears <= 4) ||
          (experienceFilter === "senior" && applicant.experienceYears >= 5);

        return matchesQuery && matchesJob && matchesCity && matchesExperience;
      }),
    [applicants, query, jobFilter, cityFilter, experienceFilter],
  );

  function updateStatus(id: number, status: ApplicantStatus) {
    setApplicants((current) =>
      current.map((applicant) =>
        applicant.id === id
          ? {
              ...applicant,
              status,
              shortlisted:
                status === "shortlisted" ? true : applicant.shortlisted,
            }
          : applicant,
      ),
    );
    showNotice("تم تحديث حالة المتقدم");
  }

  function toggleShortlist(id: number) {
    setApplicants((current) =>
      current.map((applicant) =>
        applicant.id === id
          ? {
              ...applicant,
              shortlisted: !applicant.shortlisted,
              status: !applicant.shortlisted ? "shortlisted" : applicant.status,
            }
          : applicant,
      ),
    );
    showNotice("تم تحديث القائمة المختصرة");
  }

  function showNotice(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2800);
  }

  function clearFilters() {
    setQuery("");
    setJobFilter("all");
    setCityFilter("all");
    setExperienceFilter("all");
  }

  const uniqueJobs = [
    ...new Set(applicants.map((applicant) => applicant.title)),
  ];
  const uniqueCities = [
    ...new Set(applicants.map((applicant) => applicant.city)),
  ];
  const hasFilters =
    query ||
    jobFilter !== "all" ||
    cityFilter !== "all" ||
    experienceFilter !== "all";

  return (
    <div className="min-h-screen bg-background text-ink">
      <header className="sticky top-0 z-30 border-b border-border bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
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
              <p className="text-xs text-muted">لوحة صاحب العمل</p>
            </div>
          </div>
          <Link
            href="/employer/post-job"
            className="flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
          >
            <BriefcaseBusiness className="h-4 w-4" />
            <span className="hidden sm:inline">إضافة وظيفة</span>
            <span className="sm:hidden">إضافة</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[90rem] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-bold text-brand">إدارة التوظيف</p>
            <h1 className="text-3xl font-black">المتقدمون للوظائف</h1>
            <p className="mt-2 text-sm text-muted">
              راجع الطلبات، رتّب المرشحين، وتواصل مع الأنسب.
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-bold">
            <Users className="h-4 w-4 text-brand" />
            {applicants.length} متقدمين
          </div>
        </div>

        <div className="mb-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-white p-4">
            <p className="text-xs font-bold text-muted">طلبات جديدة</p>
            <p className="mt-2 text-2xl font-black text-brand">
              {
                applicants.filter((applicant) => applicant.status === "new")
                  .length
              }
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-4">
            <p className="text-xs font-bold text-muted">القائمة المختصرة</p>
            <p className="mt-2 text-2xl font-black text-violet-700">
              {applicants.filter((applicant) => applicant.shortlisted).length}
            </p>
          </div>
          <div className="rounded-2xl border border-accent/20 bg-accent-light p-4">
            <p className="text-xs font-bold text-accent-dark">مقابلات</p>
            <p className="mt-2 text-2xl font-black text-accent-dark">
              {
                applicants.filter(
                  (applicant) => applicant.status === "interview",
                ).length
              }
            </p>
          </div>
        </div>

        <section className="overflow-hidden rounded-[1.5rem] border border-border bg-white shadow-sm">
          <div className="border-b border-border p-4">
            <div className="flex flex-col gap-3 lg:flex-row">
              <div className="relative flex-1">
                <Search className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="w-full rounded-xl border border-border bg-background py-3 pr-11 pl-4 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10"
                  placeholder="ابحث بالاسم، الوظيفة، أو المهارة"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowFilters((current) => !current)}
                className="flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-bold lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                عوامل التصفية
              </button>
              <div
                className={`${showFilters ? "grid" : "hidden"} gap-3 sm:grid-cols-3 lg:flex`}
              >
                <select
                  value={jobFilter}
                  onChange={(event) => setJobFilter(event.target.value)}
                  className="rounded-xl border border-border bg-white px-4 py-3 text-sm font-bold outline-none focus:border-brand"
                >
                  <option value="all">كل الوظائف</option>
                  {uniqueJobs.map((job) => (
                    <option key={job}>{job}</option>
                  ))}
                </select>
                <select
                  value={cityFilter}
                  onChange={(event) => setCityFilter(event.target.value)}
                  className="rounded-xl border border-border bg-white px-4 py-3 text-sm font-bold outline-none focus:border-brand"
                >
                  <option value="all">كل المدن</option>
                  {uniqueCities.map((city) => (
                    <option key={city}>{city}</option>
                  ))}
                </select>
                <select
                  value={experienceFilter}
                  onChange={(event) => setExperienceFilter(event.target.value)}
                  className="rounded-xl border border-border bg-white px-4 py-3 text-sm font-bold outline-none focus:border-brand"
                >
                  <option value="all">كل الخبرات</option>
                  <option value="junior">0–2 سنة</option>
                  <option value="mid">3–4 سنوات</option>
                  <option value="senior">5+ سنوات</option>
                </select>
              </div>
            </div>
            {hasFilters ? (
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-muted">
                  {filteredApplicants.length} نتائج مطابقة
                </span>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="font-bold text-brand hover:underline"
                >
                  مسح التصفية
                </button>
              </div>
            ) : null}
          </div>

          <div className="hidden overflow-x-auto xl:block">
            <table className="w-full min-w-[1100px] text-right">
              <thead className="bg-slate-50 text-xs font-bold text-muted">
                <tr>
                  <th className="px-5 py-4">المتقدم</th>
                  <th className="px-5 py-4">الوظيفة</th>
                  <th className="px-5 py-4">المدينة والخبرة</th>
                  <th className="px-5 py-4">المهارات</th>
                  <th className="px-5 py-4">السيرة الذاتية</th>
                  <th className="px-5 py-4">الحالة</th>
                  <th className="px-5 py-4">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredApplicants.map((applicant) => (
                  <tr
                    key={applicant.id}
                    className="transition hover:bg-slate-50/60"
                  >
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl text-xs font-black ${applicant.color}`}
                        >
                          {applicant.initials}
                        </div>
                        <div>
                          <p className="font-extrabold">{applicant.name}</p>
                          <p className="mt-1 text-xs text-muted">
                            {applicant.appliedAt}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-5 text-sm font-bold">
                      {applicant.title}
                    </td>
                    <td className="px-5 py-5">
                      <p className="flex items-center gap-1 text-sm">
                        <MapPin className="h-3.5 w-3.5 text-muted" />
                        {applicant.city}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {applicant.experience}
                      </p>
                    </td>
                    <td className="px-5 py-5">
                      <div className="flex max-w-56 flex-wrap gap-1.5">
                        {applicant.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-700"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-5">
                      <button
                        type="button"
                        onClick={() =>
                          showNotice(`تم تجهيز سيرة ${applicant.name} للتنزيل`)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand hover:underline"
                      >
                        <Download className="h-4 w-4" />
                        تنزيل CV
                      </button>
                    </td>
                    <td className="px-5 py-5">
                      <div className="relative">
                        <select
                          value={applicant.status}
                          onChange={(event) =>
                            updateStatus(
                              applicant.id,
                              event.target.value as ApplicantStatus,
                            )
                          }
                          className={`appearance-none rounded-xl border py-2 pr-3 pl-8 text-xs font-bold outline-none ${statusStyles[applicant.status]}`}
                        >
                          {statusOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2" />
                      </div>
                    </td>
                    <td className="px-5 py-5">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => toggleShortlist(applicant.id)}
                          className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${
                            applicant.shortlisted
                              ? "border-violet-200 bg-violet-50 text-violet-700"
                              : "border-border text-muted hover:text-violet-700"
                          }`}
                          aria-label="إضافة للقائمة المختصرة"
                        >
                          <Star
                            className="h-4 w-4"
                            fill={
                              applicant.shortlisted ? "currentColor" : "none"
                            }
                          />
                        </button>
                        <a
                          href={`mailto:applicant-${applicant.id}@example.com`}
                          className="flex h-9 items-center justify-center gap-1.5 rounded-xl border border-border px-3 text-xs font-bold transition hover:border-brand/30 hover:bg-brand-light hover:text-brand"
                        >
                          <Mail className="h-4 w-4" />
                          تواصل
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 bg-background/50 p-4 sm:grid-cols-2 xl:hidden">
            {filteredApplicants.map((applicant) => (
              <article
                key={applicant.id}
                className="rounded-2xl border border-border bg-white p-4 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-black ${applicant.color}`}
                  >
                    {applicant.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-extrabold">{applicant.name}</h2>
                    <p className="mt-1 truncate text-xs font-bold text-brand">
                      {applicant.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleShortlist(applicant.id)}
                    className={`p-2 ${applicant.shortlisted ? "text-violet-700" : "text-slate-300"}`}
                    aria-label="إضافة للقائمة المختصرة"
                  >
                    <Star
                      className="h-5 w-5"
                      fill={applicant.shortlisted ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <div className="mt-4 flex items-center gap-4 text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {applicant.city}
                  </span>
                  <span>{applicant.experience}</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {applicant.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-bold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <select
                  value={applicant.status}
                  onChange={(event) =>
                    updateStatus(
                      applicant.id,
                      event.target.value as ApplicantStatus,
                    )
                  }
                  className={`mt-4 w-full rounded-xl border px-3 py-2.5 text-xs font-bold outline-none ${statusStyles[applicant.status]}`}
                >
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      showNotice(`تم تجهيز سيرة ${applicant.name} للتنزيل`)
                    }
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-border py-2.5 text-xs font-bold"
                  >
                    <Download className="h-4 w-4" />
                    تنزيل CV
                  </button>
                  <a
                    href={`mailto:applicant-${applicant.id}@example.com`}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-brand-light py-2.5 text-xs font-bold text-brand"
                  >
                    <Mail className="h-4 w-4" />
                    تواصل
                  </a>
                </div>
              </article>
            ))}
          </div>

          {filteredApplicants.length === 0 ? (
            <div className="px-4 py-16 text-center">
              <Filter className="mx-auto h-9 w-9 text-slate-300" />
              <p className="mt-3 font-extrabold">لا يوجد متقدمون مطابقون</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-2 text-sm font-bold text-brand hover:underline"
              >
                مسح عوامل التصفية
              </button>
            </div>
          ) : null}
        </section>
      </main>

      {notice ? (
        <div
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-2xl bg-ink px-5 py-3 text-sm font-bold text-white shadow-2xl"
          role="status"
        >
          <Check className="h-4 w-4 text-green-400" />
          {notice}
        </div>
      ) : null}
    </div>
  );
}
