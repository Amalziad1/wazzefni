"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, LogOut, Menu, Search, X } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { Logo } from "@/src/components/layout/logo";
import {
  dashboardConfig,
  roleIcon,
  type DashboardRole,
} from "@/src/lib/dashboard-nav";

type DashboardShellProps = {
  role: DashboardRole;
  children: React.ReactNode;
};

export function DashboardShell({ role, children }: DashboardShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const config = dashboardConfig[role];
  const RoleIcon = roleIcon[role];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex w-full max-w-[1600px]">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-l border-border bg-white lg:flex">
          <div className="flex h-20 items-center border-b border-border px-6">
            <Logo />
          </div>
          <div className="flex items-center gap-3 border-b border-border px-6 py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand">
              <RoleIcon className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-ink">{config.badge}</p>
              <p className="text-xs text-muted">وظفني</p>
            </div>
          </div>
          <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-6">
            {config.nav.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition",
                    active
                      ? "bg-brand text-white shadow-lg shadow-brand/25"
                      : "text-muted hover:bg-brand-light hover:text-brand",
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-border p-4">
            <Link
              href="/login"
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-muted transition hover:bg-red-50 hover:text-red-600"
            >
              <LogOut className="h-5 w-5" />
              <span>تسجيل الخروج</span>
            </Link>
          </div>
        </aside>

        {/* Main column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Topbar */}
          <header className="sticky top-0 z-30 flex h-20 items-center gap-3 border-b border-border bg-white/90 px-4 backdrop-blur sm:px-6">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-ink lg:hidden"
              aria-label="فتح القائمة"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="hidden min-w-0 flex-col lg:flex">
              <h1 className="truncate text-lg font-black text-ink">{config.title}</h1>
              <p className="truncate text-xs text-muted">{config.subtitle}</p>
            </div>

            <div className="relative mr-auto hidden w-full max-w-sm items-center md:flex">
              <Search className="pointer-events-none absolute right-3 h-4 w-4 text-muted" />
              <input
                type="search"
                placeholder="ابحث عن وظائف، شركات، أشخاص..."
                className="h-11 w-full rounded-2xl border border-border bg-background pr-10 pl-4 text-sm text-ink outline-none transition focus:border-brand focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-2 mr-auto md:mr-0">
              <button
                type="button"
                className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-border text-ink transition hover:bg-background"
                aria-label="الإشعارات"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent" />
              </button>
              <div className="flex items-center gap-3 rounded-2xl border border-border bg-white px-2 py-1.5 sm:pr-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white">
                  {config.user.initials}
                </span>
                <div className="hidden leading-tight sm:block">
                  <p className="text-sm font-bold text-ink">{config.user.name}</p>
                  <p className="text-xs text-muted">{config.user.email}</p>
                </div>
              </div>
            </div>
          </header>

          {/* Mobile search */}
          <div className="border-b border-border bg-white px-4 py-3 md:hidden">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute right-3 h-4 w-4 text-muted" />
              <input
                type="search"
                placeholder="ابحث..."
                className="h-11 w-full rounded-2xl border border-border bg-background pr-10 pl-4 text-sm text-ink outline-none focus:border-brand focus:bg-white"
              />
            </div>
          </div>

          <main className="flex-1 px-4 pb-28 pt-6 sm:px-6 lg:pb-10">{children}</main>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="إغلاق القائمة"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
          />
          <aside className="absolute right-0 top-0 flex h-full w-80 max-w-[85%] flex-col bg-white shadow-2xl">
            <div className="flex h-20 items-center justify-between border-b border-border px-5">
              <Logo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-ink"
                aria-label="إغلاق"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-6">
              {config.nav.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition",
                      active
                        ? "bg-brand text-white shadow-lg shadow-brand/25"
                        : "text-muted hover:bg-brand-light hover:text-brand",
                    )}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-border p-4">
              <Link
                href="/login"
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-muted transition hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-5 w-5" />
                <span>تسجيل الخروج</span>
              </Link>
            </div>
          </aside>
        </div>
      ) : null}

      {/* Mobile bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-stretch justify-around border-t border-border bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        {config.nav.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 py-2.5 text-[0.65rem] font-semibold transition",
                active ? "text-brand" : "text-muted",
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-xl transition",
                  active ? "bg-brand-light" : "bg-transparent",
                )}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="max-w-full truncate px-0.5">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
