import Image from "next/image";
import Link from "next/link";
import { cn } from "@/src/lib/utils";

type LogoProps = {
  className?: string;
  showText?: boolean;
};

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-3", className)}>
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-border">
        <Image
          src="/wazzefni-logo.png"
          alt="شعار وظفني"
          width={48}
          height={48}
          className="h-11 w-11 object-contain"
          priority
        />
      </span>
      {showText ? (
        <span className="leading-tight">
          <span className="block text-xl font-black text-brand">وظفني</span>
          <span className="block text-xs font-semibold tracking-[0.2em] text-muted">
            WAZZEFNI
          </span>
        </span>
      ) : null}
    </Link>
  );
}
