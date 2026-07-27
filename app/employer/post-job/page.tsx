"use client";

import { FormEvent, KeyboardEvent, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  CircleDollarSign,
  Eye,
  FileText,
  MapPin,
  Plus,
  Save,
  Send,
  Sparkles,
  X,
} from "lucide-react";

type Choice = {
  value: string;
  label: string;
};

const workModes: Choice[] = [
  { value: "onsite", label: "من مقر الشركة" },
  { value: "remote", label: "عن بُعد" },
  { value: "hybrid", label: "هجين" },
];

const jobTypes: Choice[] = [
  { value: "full-time", label: "دوام كامل" },
  { value: "part-time", label: "دوام جزئي" },
  { value: "internship", label: "تدريب" },
  { value: "freelance", label: "عمل حر" },
];

const fieldClass =
  "w-full rounded-2xl border border-border bg-white px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/10";

const labelClass = "mb-2 block text-sm font-bold text-ink";

function Section({
  number,
  title,
  description,
  icon: Icon,
  children,
}: {
  number: number;
  title: string;
  description: string;
  icon: typeof BriefcaseBusiness;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[1.5rem] border border-border bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-7">
      <div className="mb-6 flex items-start gap-3">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-light text-brand">
          <Icon className="h-5 w-5" />
          <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-white">
            {number}
          </span>
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-ink">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function ChoiceGroup({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Choice[];
  onChange: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{label}</legend>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {options.map((option) => {
          const selected = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-bold transition ${
                selected
                  ? "border-brand bg-brand-light text-brand ring-2 ring-brand/10"
                  : "border-border bg-white text-muted hover:border-brand/40 hover:text-ink"
              }`}
              aria-pressed={selected}
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                  selected
                    ? "border-brand bg-brand text-white"
                    : "border-slate-300"
                }`}
              >
                {selected ? (
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                ) : null}
              </span>
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function PreviewModal({
  title,
  city,
  workMode,
  jobType,
  description,
  skills,
  onClose,
}: {
  title: string;
  city: string;
  workMode: string;
  jobType: string;
  description: string;
  skills: string[];
  onClose: () => void;
}) {
  const workModeLabel = workModes.find(
    (item) => item.value === workMode,
  )?.label;
  const jobTypeLabel = jobTypes.find((item) => item.value === jobType)?.label;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="معاينة إعلان الوظيفة"
      onMouseDown={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] bg-background p-5 shadow-2xl sm:rounded-[2rem] sm:p-7"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-brand">معاينة الإعلان</p>
            <h2 className="mt-1 text-xl font-extrabold">
              هكذا سيظهر للباحثين عن عمل
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-muted transition hover:text-ink"
            aria-label="إغلاق المعاينة"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <article className="rounded-[1.5rem] border border-border bg-white p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-light text-brand">
              <Building2 className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-ink">
                {title || "المسمى الوظيفي"}
              </h3>
              <p className="mt-1 text-sm font-semibold text-muted">اسم شركتك</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
            <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-2 text-muted">
              <MapPin className="h-3.5 w-3.5" />
              {city || "المدينة"}
            </span>
            <span className="rounded-full bg-brand-light px-3 py-2 text-brand">
              {workModeLabel}
            </span>
            <span className="rounded-full bg-accent-light px-3 py-2 text-accent-dark">
              {jobTypeLabel}
            </span>
          </div>

          <div className="mt-6 border-t border-border pt-5">
            <h4 className="font-extrabold">عن الوظيفة</h4>
            <p className="mt-2 whitespace-pre-line text-sm leading-7 text-muted">
              {description || "أضف وصفاً واضحاً للوظيفة ليظهر هنا."}
            </p>
          </div>

          {skills.length > 0 ? (
            <div className="mt-5">
              <h4 className="mb-3 font-extrabold">المهارات المطلوبة</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-bold text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </article>
      </div>
    </div>
  );
}

export default function PostJobPage() {
  const [workMode, setWorkMode] = useState("onsite");
  const [jobType, setJobType] = useState("full-time");
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [description, setDescription] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState<string[]>(["التواصل"]);
  const [showPreview, setShowPreview] = useState(false);
  const [notice, setNotice] = useState("");

  const completion = useMemo(() => {
    const completed = [title, city, description, workMode, jobType].filter(
      Boolean,
    ).length;
    return Math.round((completed / 5) * 100);
  }, [title, city, description, workMode, jobType]);

  function addSkill() {
    const nextSkill = skillInput.trim();
    if (nextSkill && !skills.includes(nextSkill)) {
      setSkills((current) => [...current, nextSkill]);
    }
    setSkillInput("");
  }

  function handleSkillKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addSkill();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("تم تجهيز إعلانك للنشر بنجاح");
    window.setTimeout(() => setNotice(""), 3500);
  }

  function saveDraft() {
    setNotice("تم حفظ المسودة");
    window.setTimeout(() => setNotice(""), 3000);
  }

  return (
    <div className="min-h-screen bg-background text-ink">
      <header className="sticky top-0 z-30 border-b border-border/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-muted transition hover:border-brand/30 hover:text-brand"
              aria-label="العودة"
            >
              <ArrowRight className="h-5 w-5" />
            </Link>
            <div>
              <p className="text-base font-black text-brand">وظفني</p>
              <p className="hidden text-xs text-muted sm:block">
                لوحة صاحب العمل
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-left sm:block">
              <p className="text-xs font-bold text-ink">إضافة وظيفة جديدة</p>
              <p className="text-[11px] text-muted">اكتمل {completion}٪</p>
            </div>
            <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-accent transition-all duration-500"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand/10 bg-brand-light px-3 py-1.5 text-xs font-bold text-brand">
            <Sparkles className="h-3.5 w-3.5" />
            انشر فرصتك القادمة
          </div>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            إضافة وظيفة جديدة
          </h1>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            شارك تفاصيل الوظيفة بوضوح لتصل إلى المرشحين الأنسب. يمكنك حفظها
            كمسودة والعودة إليها لاحقاً.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="space-y-5">
              <Section
                number={1}
                title="المعلومات الأساسية"
                description="ابدأ بالمعلومات التي تساعد المرشحين على فهم الفرصة سريعاً."
                icon={BriefcaseBusiness}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="sm:col-span-2">
                    <span className={labelClass}>
                      المسمى الوظيفي <span className="text-red-500">*</span>
                    </span>
                    <input
                      required
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      className={fieldClass}
                      placeholder="مثال: مطوّر واجهات أمامية"
                    />
                  </label>

                  <label>
                    <span className={labelClass}>
                      التصنيف <span className="text-red-500">*</span>
                    </span>
                    <select required defaultValue="" className={fieldClass}>
                      <option value="" disabled>
                        اختر التصنيف
                      </option>
                      <option>تكنولوجيا المعلومات</option>
                      <option>التسويق والمبيعات</option>
                      <option>الإدارة والأعمال</option>
                      <option>الهندسة</option>
                      <option>التعليم</option>
                      <option>الصحة</option>
                    </select>
                  </label>

                  <label>
                    <span className={labelClass}>
                      المدينة <span className="text-red-500">*</span>
                    </span>
                    <select
                      required
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                      className={fieldClass}
                    >
                      <option value="" disabled>
                        اختر المدينة
                      </option>
                      <option>رام الله والبيرة</option>
                      <option>القدس</option>
                      <option>نابلس</option>
                      <option>الخليل</option>
                      <option>بيت لحم</option>
                      <option>جنين</option>
                      <option>طولكرم</option>
                      <option>قلقيلية</option>
                      <option>أريحا</option>
                      <option>غزة</option>
                    </select>
                  </label>

                  <div className="sm:col-span-2">
                    <ChoiceGroup
                      label="نظام العمل"
                      value={workMode}
                      options={workModes}
                      onChange={setWorkMode}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <ChoiceGroup
                      label="نوع الوظيفة"
                      value={jobType}
                      options={jobTypes}
                      onChange={setJobType}
                    />
                  </div>

                  <label>
                    <span className={labelClass}>مستوى الخبرة</span>
                    <select defaultValue="" className={fieldClass}>
                      <option value="" disabled>
                        اختر مستوى الخبرة
                      </option>
                      <option>بدون خبرة</option>
                      <option>مبتدئ (1–2 سنة)</option>
                      <option>متوسط (3–5 سنوات)</option>
                      <option>خبير (أكثر من 5 سنوات)</option>
                      <option>إدارة</option>
                    </select>
                  </label>
                </div>
              </Section>

              <Section
                number={2}
                title="الراتب"
                description="اختياري، لكن عرض نطاق واضح يزيد من جودة طلبات التوظيف."
                icon={CircleDollarSign}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <label>
                    <span className={labelClass}>الحد الأدنى</span>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        className={`${fieldClass} pl-16`}
                        placeholder="3,500"
                      />
                      <span className="absolute inset-y-0 left-4 flex items-center text-xs font-bold text-muted">
                        شيكل
                      </span>
                    </div>
                  </label>
                  <label>
                    <span className={labelClass}>الحد الأعلى</span>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        className={`${fieldClass} pl-16`}
                        placeholder="5,000"
                      />
                      <span className="absolute inset-y-0 left-4 flex items-center text-xs font-bold text-muted">
                        شيكل
                      </span>
                    </div>
                  </label>
                </div>
              </Section>

              <Section
                number={3}
                title="تفاصيل الوظيفة"
                description="اكتب وصفاً مباشراً وسهل القراءة، ويمكنك استخدام النقاط لكل بند."
                icon={FileText}
              >
                <div className="space-y-5">
                  <label>
                    <span className={labelClass}>
                      وصف الوظيفة <span className="text-red-500">*</span>
                    </span>
                    <textarea
                      required
                      rows={5}
                      value={description}
                      onChange={(event) => setDescription(event.target.value)}
                      className={`${fieldClass} resize-y leading-7`}
                      placeholder="عرّف بالوظيفة، الفريق، والأثر المتوقع من هذا الدور..."
                    />
                  </label>

                  <label>
                    <span className={labelClass}>المسؤوليات</span>
                    <textarea
                      rows={5}
                      className={`${fieldClass} resize-y leading-7`}
                      placeholder={
                        "• تنفيذ المهام اليومية...\n• التعاون مع الفريق...\n• متابعة النتائج..."
                      }
                    />
                  </label>

                  <label>
                    <span className={labelClass}>المتطلبات</span>
                    <textarea
                      rows={5}
                      className={`${fieldClass} resize-y leading-7`}
                      placeholder={
                        "• خبرة عملية في...\n• شهادة في...\n• إجادة..."
                      }
                    />
                  </label>

                  <div>
                    <label htmlFor="skills" className={labelClass}>
                      المهارات
                    </label>
                    <div className="rounded-2xl border border-border bg-white p-3 transition focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10">
                      <div className="mb-2 flex flex-wrap gap-2">
                        {skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-light px-3 py-1.5 text-xs font-bold text-brand"
                          >
                            {skill}
                            <button
                              type="button"
                              onClick={() =>
                                setSkills((current) =>
                                  current.filter((item) => item !== skill),
                                )
                              }
                              className="rounded-full p-0.5 hover:bg-brand/10"
                              aria-label={`حذف مهارة ${skill}`}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <input
                          id="skills"
                          value={skillInput}
                          onChange={(event) =>
                            setSkillInput(event.target.value)
                          }
                          onKeyDown={handleSkillKeyDown}
                          className="min-w-0 flex-1 border-0 bg-transparent px-1 py-2 text-sm outline-none placeholder:text-slate-400"
                          placeholder="اكتب مهارة واضغط Enter"
                        />
                        <button
                          type="button"
                          onClick={addSkill}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-muted transition hover:bg-brand-light hover:text-brand"
                          aria-label="إضافة المهارة"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-2 text-xs text-muted">
                      أضف من 3 إلى 8 مهارات مرتبطة مباشرة بالوظيفة.
                    </p>
                  </div>
                </div>
              </Section>

              <Section
                number={4}
                title="استقبال الطلبات"
                description="حدد آخر موعد مناسب لاستقبال طلبات المرشحين."
                icon={CalendarDays}
              >
                <label className="block max-w-sm">
                  <span className={labelClass}>آخر موعد للتقديم</span>
                  <input type="date" className={fieldClass} />
                </label>
              </Section>
            </div>

            <aside className="hidden space-y-4 lg:sticky lg:top-24 lg:block">
              <div className="rounded-[1.5rem] border border-border bg-white p-5 shadow-sm shadow-slate-200/40">
                <h2 className="font-extrabold">جاهز للنشر؟</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  راجع المعلومات أولاً، ثم احفظ الإعلان أو انشره عندما يصبح
                  جاهزاً.
                </p>

                <div className="my-5 space-y-3 border-y border-border py-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">اكتمال الإعلان</span>
                    <span className="font-extrabold text-accent-dark">
                      {completion}٪
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-accent transition-all duration-500"
                      style={{ width: `${completion}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setShowPreview(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-brand/20 bg-brand-light px-4 py-3 text-sm font-extrabold text-brand transition hover:border-brand/40"
                  >
                    <Eye className="h-4 w-4" />
                    معاينة الإعلان
                  </button>
                  <button
                    type="button"
                    onClick={saveDraft}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-white px-4 py-3 text-sm font-extrabold text-ink transition hover:bg-slate-50"
                  >
                    <Save className="h-4 w-4" />
                    حفظ كمسودة
                  </button>
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-4 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark"
                  >
                    <Send className="h-4 w-4" />
                    نشر الوظيفة
                  </button>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-accent/15 bg-accent-light p-5">
                <div className="flex items-center gap-2 font-extrabold text-accent-dark">
                  <Sparkles className="h-4 w-4" />
                  نصيحة سريعة
                </div>
                <p className="mt-2 text-xs leading-6 text-accent-dark/80">
                  الإعلانات التي توضّح المسؤوليات والراتب تجذب طلبات أكثر
                  ملاءمة.
                </p>
              </div>
            </aside>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 rounded-[1.5rem] border border-border bg-white p-4 sm:flex-row sm:items-center sm:justify-end lg:hidden">
            <button
              type="button"
              onClick={() => setShowPreview(true)}
              className="flex items-center justify-center gap-2 rounded-2xl border border-brand/20 bg-brand-light px-5 py-3 text-sm font-extrabold text-brand"
            >
              <Eye className="h-4 w-4" />
              معاينة
            </button>
            <button
              type="button"
              onClick={saveDraft}
              className="flex items-center justify-center gap-2 rounded-2xl border border-border px-5 py-3 text-sm font-extrabold"
            >
              <Save className="h-4 w-4" />
              حفظ كمسودة
            </button>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-3 text-sm font-extrabold text-white"
            >
              <Send className="h-4 w-4" />
              نشر الوظيفة
            </button>
          </div>
        </form>
      </main>

      {showPreview ? (
        <PreviewModal
          title={title}
          city={city}
          workMode={workMode}
          jobType={jobType}
          description={description}
          skills={skills}
          onClose={() => setShowPreview(false)}
        />
      ) : null}

      {notice ? (
        <div
          className="fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-2xl bg-ink px-5 py-3 text-sm font-bold text-white shadow-2xl"
          role="status"
        >
          <Check className="h-4 w-4 text-green-400" />
          {notice}
        </div>
      ) : null}
    </div>
  );
}
