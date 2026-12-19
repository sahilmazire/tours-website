"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { useT } from "@/lib/i18n/LanguageProvider";

const field = "min-h-[48px] w-full rounded-sm border border-line bg-white px-3 text-sm";

export function SearchBar() {
  const router = useRouter();
  const { t } = useT();
  const [type, setType] = useState("domestic");
  const [q, setQ] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    router.push(`/tours/${type}${term ? `?q=${encodeURIComponent(term)}` : ""}`);
  };

  return (
    <form role="search" aria-label={t("search.aria")} onSubmit={submit} className="grid gap-4 border border-line bg-white p-5 shadow-lg md:grid-cols-[200px_1fr_auto] md:items-end md:p-6">
      <div>
        <label htmlFor="s-type" className="mb-1 block text-sm font-semibold">{t("search.travelling")}</label>
        <select id="s-type" value={type} onChange={(e) => setType(e.target.value)} className={field}>
          <option value="domestic">{t("search.india")}</option>
          <option value="international">{t("search.abroad")}</option>
        </select>
      </div>
      <div>
        <label htmlFor="s-q" className="mb-1 block text-sm font-semibold">{t("search.where")}</label>
        <input id="s-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search.placeholder")} className={field} />
      </div>
      <button type="submit" className="btn btn-primary"><Search size={18} aria-hidden />{t("search.find")}</button>
    </form>
  );
}
