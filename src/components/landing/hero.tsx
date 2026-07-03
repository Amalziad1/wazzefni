import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Container } from "@/src/components/ui/container";
import { SearchBar } from "@/src/components/landing/search-bar";

const highlights = [
  "أكثر من ١٢٠٠ وظيفة نشطة",
  "شركات فلسطينية موثوقة",
  "تقديم سريع بنقرة واحدة",
];

const stats = [
  { value: "+١٢٠٠", label: "وظيفة متاحة" },
  { value: "+٤٥٠", label: "شركة مسجّلة" },
  { value: "+٣٥ ألف", label: "باحث عن عمل" },
  { value: "٪٩٢", label: "رضا المستخدمين" },
];

const popular = ["مطوّر ويب", "محاسب", "مصمم جرافيك", "أخصائي تسويق", "مهندس مدني"];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Badge>منصة التوظيف الأولى في فلسطين</Badge>
          </div>
          <h1 className="mt-6 text-balance text-4xl font-black leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
            نربط الباحثين عن العمل بأفضل الفرص، ونصل الشركات بأفضل الكفاءات
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-8 text-muted">
            وظفني منصة عربية أولاً بتصميم واضح وسريع، تجعل رحلة البحث عن عمل أو
            التوظيف أسهل من أي وقت مضى في فلسطين.
          </p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-ink">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-10 max-w-4xl">
          <SearchBar />
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-muted">
            <span className="font-semibold text-ink">بحث شائع:</span>
            {popular.map((term) => (
              <span
                key={term}
                className="rounded-full border border-border bg-white px-3 py-1 font-medium"
              >
                {term}
              </span>
            ))}
          </div>
        </div>

        <dl className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-border bg-white p-5 text-center shadow-sm shadow-slate-200/60"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block text-3xl font-black text-brand">
                  {stat.value}
                </span>
                <span className="mt-1 block text-sm font-medium text-muted">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
