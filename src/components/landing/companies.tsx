import Link from "next/link";
import { Building2, MapPin } from "lucide-react";
import { Container } from "@/src/components/ui/container";
import { SectionHeading } from "@/src/components/ui/section-heading";
import { ButtonLink } from "@/src/components/ui/button-link";
import { featuredCompanies } from "@/src/lib/mock-data";

export function Companies() {
  return (
    <section id="companies" className="py-16">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="شركات موثوقة"
          title="شركات مميزة تبحث عن كفاءات"
          description="نخبة من الشركات الفلسطينية الرائدة التي تثق بمنصة وظفني للعثور على أفضل المواهب."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCompanies.map((company) => (
            <Link
              key={company.name}
              href="/jobs"
              className="group flex items-center gap-4 rounded-3xl border border-border bg-white p-5 shadow-sm shadow-slate-200/50 transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/10"
            >
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-light text-brand">
                <Building2 className="h-7 w-7" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-base font-bold text-ink">
                  {company.name}
                </h3>
                <p className="text-sm text-muted">{company.industry}</p>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1 text-muted">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    {company.location}
                  </span>
                  <span className="rounded-full bg-accent-light px-2 py-0.5 font-semibold text-accent-dark">
                    {company.openJobs} وظائف
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="flex justify-center">
          <ButtonLink href="/register" variant="secondary">
            سجّل شركتك على وظفني
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
