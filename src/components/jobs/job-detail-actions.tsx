"use client";

import { useState } from "react";
import { Bookmark, Send } from "lucide-react";

type JobDetailActionsProps = {
  jobTitle: string;
  variant: "inline" | "sticky";
};

export function JobDetailActions({ jobTitle, variant }: JobDetailActionsProps) {
  const [saved, setSaved] = useState(false);

  const applyButton = (
    <a
      href="/register"
      className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
    >
      <Send className="h-4 w-4" />
      تقدّم الآن
    </a>
  );

  const saveButton = (
    <button
      type="button"
      onClick={() => setSaved((prev) => !prev)}
      aria-pressed={saved}
      aria-label={saved ? "إزالة الوظيفة من المحفوظات" : "حفظ الوظيفة"}
      className={`flex items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-sm font-semibold transition ${
        saved
          ? "border-accent bg-accent-light text-accent-dark"
          : "border-border bg-white text-brand hover:border-brand/40 hover:bg-brand-light"
      }`}
    >
      <Bookmark className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
      <span className={variant === "sticky" ? "sr-only sm:not-sr-only" : ""}>
        {saved ? "محفوظة" : "حفظ"}
      </span>
    </button>
  );

  if (variant === "sticky") {
    return (
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-4 shadow-[0_-4px_20px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden">
        <div className="flex items-center gap-3">
          <p className="sr-only">{jobTitle}</p>
          {saveButton}
          {applyButton}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {applyButton}
      {saveButton}
    </div>
  );
}
