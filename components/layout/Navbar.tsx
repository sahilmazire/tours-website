"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { navLinks, whatsappLink } from "@/data/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useT } from "@/lib/i18n/LanguageProvider";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { t } = useT();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-plum text-white">
      <div className="container-site flex h-[var(--header-h)] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-white/85 transition-colors hover:text-gold">
              {t(l.key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block"><LanguageSwitcher /></div>
          <Link href="/booking" className="btn btn-primary hidden md:inline-flex">{t("nav.plan")}</Link>
          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-white/25 lg:hidden"
            aria-label={open ? t("nav.close") : t("nav.open")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-white/10 bg-plum-deep lg:hidden">
          <ul className="container-site flex flex-col py-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 text-base font-medium">
                  {t(l.key)}
                </Link>
              </li>
            ))}
            <li className="flex flex-col gap-3 py-5">
              <div className="sm:hidden"><LanguageSwitcher /></div>
              <Link href="/booking" onClick={() => setOpen(false)} className="btn btn-primary">{t("nav.plan")}</Link>
              <a href={whatsappLink()} className="btn btn-outline" target="_blank" rel="noopener noreferrer">{t("nav.whatsapp")}</a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
