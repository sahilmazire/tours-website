import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { image } from "@/data/media";
import type { Tour } from "@/data/types";
import { formatInr } from "@/lib/format";
import { T } from "@/components/ui/T";

export function TourCard({ tour }: { tour: Tour }) {
  const img = image(tour.cover);
  return (
    <article className="group flex flex-col overflow-hidden rounded-md border border-line bg-white">
      <Link href={`/tours/${tour.slug}`} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden>
        <Image src={img.src} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1 text-sm text-ink-soft"><MapPin size={14} aria-hidden />{tour.destination}</p>
        <h3 className="mt-1 text-lg font-bold leading-snug">
          <Link href={`/tours/${tour.slug}`} className="hover:text-gold-dark">{tour.name}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{tour.description}</p>
        <div className="mt-auto flex items-end justify-between border-t border-line pt-4 mt-5">
          <p className="flex items-center gap-1 text-sm"><Clock size={14} aria-hidden />{tour.durationDays} <T k="c.days" /></p>
          <p className="text-right text-sm text-ink-soft"><T k="c.from" /> <span className="block text-lg font-extrabold text-plum">{formatInr(tour.startingPriceInr)}</span></p>
        </div>
      </div>
    </article>
  );
}
