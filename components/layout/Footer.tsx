"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { navLinks, site, whatsappLink } from "@/data/site";
import { useT } from "@/lib/i18n/LanguageProvider";

export function Footer() {
  const { t } = useT();
  return (
    <footer className="bg-plum-deep text-white/80">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo className="h-12 w-auto" />
          <p className="mt-5 text-sm leading-relaxed">
            {t("footer.blurb")}
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-base font-semibold text-gold">{t("footer.explore")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-gold">{t(l.key)}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-base font-semibold text-gold">{t("footer.talk")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>{site.phone}</li>
            <li>{site.email}</li>
            <li>{site.address}</li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:text-gold">{t("footer.whatsapp")}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">
        {t("footer.demo")}</div>
    </footer>
  );
}
