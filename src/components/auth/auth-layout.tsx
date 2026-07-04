import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/src/components/layout/logo";

type AuthLayoutProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
  maxWidth?: "md" | "lg";
};

export function AuthLayout({
  eyebrow,
  title,
  description,
  children,
  footer,
  maxWidth = "md",
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between px-5 py-5 sm:px-8">
        <Logo />
        <Link
          href="/"
          className="rounded-2xl px-4 py-2 text-sm font-semibold text-muted transition hover:bg-white hover:text-brand"
        >
          العودة للرئيسية
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-8 sm:py-12">
        <div
          className={`w-full ${maxWidth === "lg" ? "max-w-3xl" : "max-w-md"}`}
        >
          <div className="rounded-[2rem] border border-border bg-white p-7 shadow-xl shadow-brand/10 sm:p-9">
            <div className="mb-7 space-y-2 text-center">
              <p className="text-sm font-bold tracking-[0.18em] text-accent-dark">
                {eyebrow}
              </p>
              <h1 className="text-3xl font-black text-ink">{title}</h1>
              <p className="text-pretty text-sm leading-7 text-muted">
                {description}
              </p>
            </div>
            {children}
          </div>
          <div className="mt-6 text-center text-sm text-muted">{footer}</div>
        </div>
      </main>
    </div>
  );
}
