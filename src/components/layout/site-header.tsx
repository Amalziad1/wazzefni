"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/src/components/ui/container";
import { ButtonLink } from "@/src/components/ui/button-link";
import { Logo } from "@/src/components/layout/logo";

const links = [
  { href: "/jobs", label: "الوظائف" },
  { href: "/#companies", label: "الشركات" },
  { href: "/#how-it-works", label: "كيف تعمل" },
  { href: "/#employers", label: "لأصحاب العمل" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-white/80 backdrop-blur-xl">
      <Container className="flex items-center justify-between gap-4 py-3">
        <Logo />

        <nav className="hidden items-center gap-1 text-sm font-semibold text-muted lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 transition hover:bg-brand-light hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ButtonLink href="/login" variant="ghost">
            تسجيل الدخول
          </ButtonLink>
          <ButtonLink href="/register">إنشاء حساب</ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-white text-ink transition hover:bg-brand-light md:hidden"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open ? (
        <div className="border-t border-border/70 bg-white md:hidden">
          <Container className="flex flex-col gap-2 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-ink transition hover:bg-brand-light hover:text-brand"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <ButtonLink href="/login" variant="secondary" className="w-full">
                تسجيل الدخول
              </ButtonLink>
              <ButtonLink href="/register" className="w-full">
                إنشاء حساب
              </ButtonLink>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
