import type { Metadata } from "next";
import { T } from "@/components/ui/T";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { destinations } from "@/data/destinations";
import { image } from "@/data/media";
import { tours } from "@/data/tours";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Explore domestic and international destinations and the tour packages available for each.",
};

const groups = [
  { cat: "domestic" as const, title: "p.within" as const },
  { cat: "international" as const, title: "p.abroad" as const },
];

export default function DestinationsPage() {
  return (
    <>
      <PageHeader title={<T k="p.dest" />} intro={<T k="p.destIntro" />} crumbs={[{ label: <T k="p.home" />, href: "/" }, { label: <T k="p.dest" /> }]} />
      {groups.map((g) => (
        <section key={g.cat} className="section" aria-labelledby={`d-${g.cat}`}>
          <div className="container-site">
            <h2 id={`d-${g.cat}`} className="text-3xl font-extrabold text-plum"><T k={g.title} /></h2>
            <ul className="mt-8 space-y-10">
              {destinations.filter((d) => d.category === g.cat).map((d, i) => {
                const img = image(d.image);
                const related = tours.filter((t) => t.destination === d.match || t.country === d.match);
                return (
                  <li key={d.id} id={d.id} className={`grid scroll-mt-28 items-center gap-6 md:grid-cols-2 md:gap-10 ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
                    <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
                      <Image src={img.src} alt={img.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{d.name}</h3>
                      <p className="mt-3 max-w-prose text-ink-soft">{d.blurb}</p>
                      {related.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {related.map((t) => (
                            <li key={t.id}><Link href={`/tours/${t.slug}`} className="inline-block border border-line bg-white px-3 py-2 text-sm font-semibold text-plum hover:border-gold">{t.name}, {t.durationDays} days</Link></li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
