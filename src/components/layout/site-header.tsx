import Link from "next/link";
import { BriefcaseBusiness } from "lucide-react";
import { Container } from "@/src/components/ui/container";
import { ButtonLink } from "@/src/components/ui/button-link";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/jobs", label: "الوظائف" },
  { href: "/dashboard/job-seeker", label: "لوحة الباحث" },
  { href: "/dashboard/employer", label: "لوحة صاحب العمل" },
  { href: "/dashboard/admin", label: "لوحة الإدارة" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <Container className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
              <BriefcaseBusiness className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xl font-black text-slate-950">وظفني</p>
              <p className="text-sm text-slate-500">منصة التوظيف العربية</p>
            </div>
          </Link>
          <div className="hidden gap-2 md:flex">
            <ButtonLink href="/login" variant="ghost">
              دخول
            </ButtonLink>
            <ButtonLink href="/register">ابدأ الآن</ButtonLink>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-600">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 transition hover:bg-blue-50 hover:text-blue-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
