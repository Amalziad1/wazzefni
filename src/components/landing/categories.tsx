import Link from "next/link";
import {
  Calculator,
  Code2,
  GraduationCap,
  HardHat,
  Megaphone,
  PenTool,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/src/components/ui/container";
import { SectionHeading } from "@/src/components/ui/section-heading";
import { jobCategories } from "@/src/lib/mock-data";

const icons: Record<string, LucideIcon> = {
  Code2,
  PenTool,
  Megaphone,
  Calculator,
  HardHat,
  GraduationCap,
  Stethoscope,
  Users,
};

export function Categories() {
  return (
    <section id="categories" className="py-16">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="تصفح حسب المجال"
          title="فئات الوظائف الأكثر طلباً"
          description="اختر المجال الذي يناسب مهاراتك واكتشف الفرص المتاحة في كل قطاع."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {jobCategories.map((category) => {
            const Icon = icons[category.icon] ?? Code2;
            return (
              <Link
                key={category.name}
                href="/jobs"
                className="group flex flex-col gap-4 rounded-3xl border border-border bg-white p-5 shadow-sm shadow-slate-200/50 transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/10"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-ink">{category.name}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {category.jobs} وظيفة متاحة
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
