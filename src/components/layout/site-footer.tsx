import Link from "next/link";
import { AtSign, Globe, Mail, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import { Container } from "@/src/components/ui/container";
import { Logo } from "@/src/components/layout/logo";

const columns = [
  {
    title: "الباحثون عن عمل",
    links: [
      { label: "تصفّح الوظائف", href: "/jobs" },
      { label: "إنشاء حساب", href: "/register" },
      { label: "نصائح مهنية", href: "/#how-it-works" },
      { label: "الوظائف المحفوظة", href: "/login" },
    ],
  },
  {
    title: "أصحاب العمل",
    links: [
      { label: "انشر وظيفة", href: "/register" },
      { label: "تصفّح المرشحين", href: "/register" },
      { label: "لوحة التحكم", href: "/dashboard/employer" },
      { label: "الأسعار", href: "/#employers" },
    ],
  },
  {
    title: "المنصة",
    links: [
      { label: "من نحن", href: "/#seekers" },
      { label: "كيف تعمل", href: "/#how-it-works" },
      { label: "الشركات", href: "/#companies" },
      { label: "تواصل معنا", href: "/#" },
    ],
  },
];

const socials = [
  { icon: Globe, href: "#", label: "الموقع الإلكتروني" },
  { icon: AtSign, href: "#", label: "البريد" },
  { icon: MessageCircle, href: "#", label: "تواصل" },
  { icon: Share2, href: "#", label: "مشاركة" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-white">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm leading-7 text-muted">
              منصة التوظيف العربية الأولى في فلسطين، نصل الكفاءات بالفرص المناسبة
              بكل سهولة وموثوقية.
            </p>
            <ul className="space-y-2 text-sm text-muted">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" /> رام الله، فلسطين
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" /> info@wazzefni.ps
              </li>
              <li className="flex items-center gap-2" dir="ltr">
                <Phone className="h-4 w-4 text-accent" /> +970 59 000 0000
              </li>
            </ul>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-bold text-ink">{column.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition hover:text-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} وظفني. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-muted transition hover:border-brand/30 hover:bg-brand-light hover:text-brand"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
