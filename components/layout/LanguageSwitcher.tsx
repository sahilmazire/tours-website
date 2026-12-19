"use client";

import { useId } from "react";
import { Globe } from "lucide-react";
import { languages, type Lang } from "@/lib/i18n/dictionaries";
import { useT } from "@/lib/i18n/LanguageProvider";

export function LanguageSwitcher() {
  const { lang, setLang, t } = useT();
  const id = useId();
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">{t("lang.label")}</label>
      <Globe size={16} aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gold" />
      <select id={id} value={lang} onChange={(e) => setLang(e.target.value as Lang)}
        className="h-12 appearance-none rounded-sm border border-white/25 bg-plum-deep pl-9 pr-3 text-sm font-medium text-white">
        {languages.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
      </select>
    </div>
  );
}
