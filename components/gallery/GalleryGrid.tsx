"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryCategories, galleryItems, type GalleryCategory } from "@/data/gallery";
import { image } from "@/data/media";

export function GalleryGrid() {
  const [cat, setCat] = useState<GalleryCategory | "all">("all");
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const items = galleryItems.filter((i) => cat === "all" || i.category === cat);
  const open = active !== null;

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const close = useCallback(() => { setActive(null); triggerRef.current?.focus(); }, []);
  const step = useCallback((dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = active !== null ? image(items[active].key) : null;
  const tab = (on: boolean) => `min-h-[44px] border px-4 text-sm font-semibold transition-colors ${on ? "border-plum bg-plum text-white" : "border-line bg-white hover:border-gold"}`;

  return (
    <section className="section" aria-label="Photo gallery">
      <div className="container-site">
        <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
          <button type="button" className={tab(cat === "all")} aria-pressed={cat === "all"} onClick={() => setCat("all")}>All</button>
          {galleryCategories.map((c) => (
            <button key={c.id} type="button" className={tab(cat === c.id)} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</button>
          ))}
        </div>
        <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((it, i) => {
            const img = image(it.key);
            return (
              <li key={it.key} className="mb-4 break-inside-avoid">
                <button type="button" className="group relative block w-full overflow-hidden rounded-sm" aria-label={`Enlarge photo: ${img.alt}`}
                  onClick={(e) => { triggerRef.current = e.currentTarget; setActive(i); }}>
                  <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="h-auto w-full transition-transform duration-500 group-hover:scale-105" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <dialog ref={dialogRef} onClose={() => setActive(null)} onClick={(e) => e.target === dialogRef.current && close()} aria-label="Photo viewer"
        className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-plum-deep/95">
        {current && (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-4 text-white">
            <button type="button" onClick={close} aria-label="Close photo viewer" className="absolute right-4 top-4 inline-flex h-12 w-12 items-center justify-center border border-white/30"><X aria-hidden /></button>
            <div className="relative h-[70vh] w-full max-w-5xl">
              <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <p className="text-center text-sm text-white/85" aria-live="polite">{current.alt}</p>
            <div className="flex gap-3">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="inline-flex h-12 w-12 items-center justify-center border border-white/30"><ChevronLeft aria-hidden /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="inline-flex h-12 w-12 items-center justify-center border border-white/30"><ChevronRight aria-hidden /></button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
