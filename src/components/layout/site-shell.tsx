import type { ReactNode } from "react";
import { SiteHeader } from "@/src/components/layout/site-header";
import { Container } from "@/src/components/ui/container";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="py-10 sm:py-14">
        <Container>{children}</Container>
      </main>
    </div>
  );
}
