"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Briefcase, MapPin, Search } from "lucide-react";

const cities = [
  "كل المدن",
  "رام الله",
  "نابلس",
  "غزة",
  "الخليل",
  "بيت لحم",
  "جنين",
  "طولكرم",
  "قلقيلية",
  "أريحا",
];

export function SearchBar() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [city, setCity] = useState(cities[0]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (title.trim()) params.set("q", title.trim());
    if (city && city !== cities[0]) params.set("city", city);
    router.push(`/jobs${params.toString() ? `?${params.toString()}` : ""}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-3xl border border-border bg-white p-3 shadow-xl shadow-brand/10 sm:grid-cols-[1.4fr_1fr_auto] sm:items-center"
    >
      <label className="flex items-center gap-3 rounded-2xl bg-background px-4 py-3">
        <Briefcase className="h-5 w-5 shrink-0 text-brand" />
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="المسمى الوظيفي أو المهارة"
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          aria-label="المسمى الوظيفي"
        />
      </label>

      <label className="flex items-center gap-3 rounded-2xl bg-background px-4 py-3">
        <MapPin className="h-5 w-5 shrink-0 text-accent" />
        <select
          value={city}
          onChange={(event) => setCity(event.target.value)}
          className="w-full bg-transparent text-sm text-ink outline-none"
          aria-label="المدينة"
        >
          {cities.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
      >
        <Search className="h-5 w-5" />
        <span>ابحث</span>
      </button>
    </form>
  );
}
