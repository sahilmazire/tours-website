"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { Faq as FaqItem } from "@/data/types";

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left font-semibold"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                id={`faq-btn-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {f.q}
                {isOpen ? <Minus size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
              </button>
            </h3>
            <div id={`faq-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} hidden={!isOpen} className="pb-5 pr-8 text-ink-soft">
              {f.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
