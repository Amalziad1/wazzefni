import { FileText, Search, Send, UserPlus } from "lucide-react";
import { Container } from "@/src/components/ui/container";
import { SectionHeading } from "@/src/components/ui/section-heading";

const steps = [
  {
    icon: UserPlus,
    title: "أنشئ حسابك",
    text: "سجّل مجاناً كباحث عن عمل أو صاحب عمل في أقل من دقيقة.",
  },
  {
    icon: FileText,
    title: "أكمل ملفك",
    text: "أضف سيرتك الذاتية ومهاراتك أو معلومات شركتك بالكامل.",
  },
  {
    icon: Search,
    title: "ابحث واكتشف",
    text: "تصفّح الوظائف أو المرشحين المناسبين باستخدام أدوات البحث الذكية.",
  },
  {
    icon: Send,
    title: "قدّم أو وظّف",
    text: "قدّم على الوظائف بنقرة واحدة أو تواصل مع المرشحين مباشرة.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16">
      <Container className="space-y-12">
        <div className="text-center">
          <SectionHeading
            eyebrow="بخطوات بسيطة"
            title="كيف تعمل منصة وظفني؟"
            description="أربع خطوات فقط تفصلك عن وظيفتك القادمة أو موظفك المثالي."
          />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-light text-brand">
                <step.icon className="h-7 w-7" />
              </div>
              <span className="mt-4 inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-3 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
