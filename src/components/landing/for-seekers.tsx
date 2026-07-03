import Image from "next/image";
import { BellRing, FileText, Search, ShieldCheck } from "lucide-react";
import { Container } from "@/src/components/ui/container";
import { Badge } from "@/src/components/ui/badge";
import { ButtonLink } from "@/src/components/ui/button-link";

const features = [
  {
    icon: Search,
    title: "بحث ذكي ودقيق",
    text: "فلترة الوظائف حسب المدينة والمجال ونوع الدوام للوصول للفرصة المناسبة.",
  },
  {
    icon: FileText,
    title: "ملف مهني احترافي",
    text: "أنشئ سيرتك الذاتية وقدّم على الوظائف بنقرة واحدة دون تعقيد.",
  },
  {
    icon: BellRing,
    title: "تنبيهات فورية",
    text: "استلم إشعارات بالوظائف الجديدة المطابقة لاهتماماتك أولاً بأول.",
  },
  {
    icon: ShieldCheck,
    title: "فرص موثوقة",
    text: "جميع الوظائف من شركات تم التحقق منها لضمان تجربة آمنة.",
  },
];

export function ForSeekers() {
  return (
    <section id="seekers" className="py-16">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative order-last overflow-hidden rounded-[2rem] border border-border bg-white shadow-xl shadow-brand/10 lg:order-first">
            <Image
              src="/job-seeker.png"
              alt="باحثة عن عمل تستخدم منصة وظفني"
              width={720}
              height={560}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <Badge>للباحثين عن عمل</Badge>
            <h2 className="text-balance text-3xl font-black tracking-tight text-ink sm:text-4xl">
              خطوتك القادمة نحو وظيفة أحلامك تبدأ من هنا
            </h2>
            <p className="text-pretty leading-8 text-muted">
              كل ما تحتاجه للعثور على العمل المناسب في مكان واحد، من البحث الذكي
              إلى التقديم السريع ومتابعة حالة طلباتك بسهولة.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border bg-white p-4 shadow-sm shadow-slate-200/50"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand">
                    <feature.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-bold text-ink">{feature.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{feature.text}</p>
                </div>
              ))}
            </div>
            <ButtonLink href="/register">أنشئ حسابك مجاناً</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
