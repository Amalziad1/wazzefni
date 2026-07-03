import Image from "next/image";
import { BarChart3, LayoutDashboard, UserCheck, Zap } from "lucide-react";
import { Container } from "@/src/components/ui/container";
import { Badge } from "@/src/components/ui/badge";
import { ButtonLink } from "@/src/components/ui/button-link";

const features = [
  {
    icon: Zap,
    title: "نشر سريع للوظائف",
    text: "انشر إعلانك الوظيفي خلال دقائق وابدأ في استقبال الطلبات فوراً.",
  },
  {
    icon: UserCheck,
    title: "فرز المرشحين",
    text: "أدوات ذكية لفرز الطلبات واختيار أفضل الكفاءات بسرعة.",
  },
  {
    icon: LayoutDashboard,
    title: "لوحة تحكم متكاملة",
    text: "أدر جميع وظائفك ومرشحيك من مكان واحد منظم وواضح.",
  },
  {
    icon: BarChart3,
    title: "تحليلات الأداء",
    text: "تابع أداء إعلاناتك ومعدلات التقديم لاتخاذ قرارات أفضل.",
  },
];

export function ForEmployers() {
  return (
    <section id="employers" className="bg-brand py-16 text-white">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-sm font-semibold text-white">
              لأصحاب العمل والشركات
            </span>
            <h2 className="text-balance text-3xl font-black tracking-tight sm:text-4xl">
              وظّف أفضل الكفاءات الفلسطينية بأسرع وقت وأقل جهد
            </h2>
            <p className="text-pretty leading-8 text-white/80">
              انشر وظائفك، وتواصل مع آلاف الباحثين عن عمل المؤهلين، وأدر عملية
              التوظيف بالكامل من لوحة تحكم واحدة سهلة الاستخدام.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white">
                    <feature.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-bold">{feature.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-white/75">{feature.text}</p>
                </div>
              ))}
            </div>
            <ButtonLink href="/register" variant="accent">
              انشر وظيفة الآن
            </ButtonLink>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl">
            <Image
              src="/employer.png"
              alt="فريق عمل يراجع طلبات المرشحين على منصة وظفني"
              width={720}
              height={560}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
