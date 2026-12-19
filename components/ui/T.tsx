"use client";

import { useT } from "@/lib/i18n/LanguageProvider";
import type { Key } from "@/lib/i18n/dictionaries";

/** Translated text for use inside server components. */
export function T({ k }: { k: Key }) {
  return <>{useT().t(k)}</>;
}
