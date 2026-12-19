"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Tour } from "@/data/types";
import { useT } from "@/lib/i18n/LanguageProvider";
import type { Key } from "@/lib/i18n/dictionaries";
import { TourCard } from "./TourCard";

type Sort = "featured" | "price-asc" | "price-desc" | "duration-asc";

const PRICE = [
  { id: "all", label: "l.anyPrice" as Key, test: () => true },
  { id: "u20", label: "l.u20" as Key, test: (p: number) => p < 20000 },
  { id: "m", label: "l.mid" as Key, test: (p: number) => p >= 20000 && p <= 60000 },
  { id: "o60", label: "l.o60" as Key, test: (p: number) => p > 60000 },
];
const DURATION = [
  { id: "all", label: "l.anyLen" as Key, test: () => true },
  { id: "s", label: "l.s" as Key, test: (d: number) => d <= 4 },
  { id: "m", label: "l.m" as Key, test: (d: number) => d >= 5 && d <= 7 },
  { id: "l", label: "l.l" as Key, test: (d: number) => d >= 8 },
];

const field = "min-h-[48px] w-full rounded-sm border border-line bg-white px-3 text-sm";

export function TourListing({ tours, groupLabel }: { tours: Tour[]; groupLabel: "l.destination" | "l.country" }) {
  const { t } = useT();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [place, setPlace] = useState("all");
  const [price, setPrice] = useState("all");
  const [duration, setDuration] = useState("all");
  const [sort, setSort] = useState<Sort>("featured");

  const places = useMemo(() => Array.from(new Set(tours.map((t) => t.country === "India" ? t.destination : t.country))).sort(), [tours]);

  const result = useMemo(() => {
    const p = PRICE.find((x) => x.id === price)!;
    const d = DURATION.find((x) => x.id === duration)!;
    const term = q.trim().toLowerCase();
    const list = tours.filter((t) => {
      const key = t.country === "India" ? t.destination : t.country;
      return (
        (place === "all" || key === place) &&
        p.test(t.startingPriceInr) &&
        d.test(t.durationDays) &&
        (!term || `${t.name} ${t.destination} ${t.country}`.toLowerCase().includes(term))
      );
    });
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.startingPriceInr - b.startingPriceInr);
    if (sort === "price-desc") sorted.sort((a, b) => b.startingPriceInr - a.startingPriceInr);
    if (sort === "duration-asc") sorted.sort((a, b) => a.durationDays - b.durationDays);
    if (sort === "featured") sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    return sorted;
  }, [tours, q, place, price, duration, sort]);

  const reset = () => { setQ(""); setPlace("all"); setPrice("all"); setDuration("all"); setSort("featured"); };

  return (
    <section className="section" aria-label="Tour packages">
      <div className="container-site">
        <form role="search" onSubmit={(e) => e.preventDefault()} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-1">
            <label htmlFor="f-q" className="mb-1 block text-sm font-semibold">{t("l.search")}</label>
            <div className="relative">
              <Search size={16} aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
              <input id="f-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("l.searchPh")} className={`${field} pl-9`} />
            </div>
          </div>
          <div>
            <label htmlFor="f-place" className="mb-1 block text-sm font-semibold">{t(groupLabel)}</label>
            <select id="f-place" value={place} onChange={(e) => setPlace(e.target.value)} className={field}>
              <option value="all">{t("l.all")}</option>
              {places.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-price" className="mb-1 block text-sm font-semibold">{t("l.price")}</label>
            <select id="f-price" value={price} onChange={(e) => setPrice(e.target.value)} className={field}>
              {PRICE.map((o) => <option key={o.id} value={o.id}>{t(o.label)}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-dur" className="mb-1 block text-sm font-semibold">{t("l.duration")}</label>
            <select id="f-dur" value={duration} onChange={(e) => setDuration(e.target.value)} className={field}>
              {DURATION.map((o) => <option key={o.id} value={o.id}>{t(o.label)}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-sort" className="mb-1 block text-sm font-semibold">{t("l.sort")}</label>
            <select id="f-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={field}>
              <option value="featured">{t("l.featured")}</option>
              <option value="price-asc">{t("l.pAsc")}</option>
              <option value="price-desc">{t("l.pDesc")}</option>
              <option value="duration-asc">{t("l.short")}</option>
            </select>
          </div>
        </form>

        <p className="mt-8 text-sm text-ink-soft" role="status" aria-live="polite">
          {result.length} {t("l.count")}. {t("feat.intro")}
        </p>

        {result.length > 0 ? (
          <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {result.map((t) => <li key={t.id}><TourCard tour={t} /></li>)}
          </ul>
        ) : (
          <div className="mt-8 border border-line bg-white p-8 text-center">
            <p className="font-semibold">{t("l.none")}</p>
            <p className="mt-1 text-ink-soft">{t("l.noneHint")}</p>
            <button type="button" onClick={reset} className="btn btn-primary mt-5">{t("l.clear")}</button>
          </div>
        )}
      </div>
    </section>
  );
}
