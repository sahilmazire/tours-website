import type { Metadata } from "next";
import { T } from "@/components/ui/T";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, X, CalendarDays, Clock, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Faq } from "@/components/ui/Faq";
import { TourCard } from "@/components/tours/TourCard";
import { image } from "@/data/media";
import { whatsappLink } from "@/data/site";
import { getTour, tours } from "@/data/tours";
import { formatInr } from "@/lib/format";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const tour = getTour(params.slug);
  if (!tour) return {};
  return {
    title: tour.name,
    description: tour.description,
    openGraph: { title: `${tour.name} | Shivsagar Tours & Travels`, description: tour.description, images: [image(tour.cover).src] },
  };
}

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default function TourPage({ params }: { params: { slug: string } }) {
  const tour = getTour(params.slug);
  if (!tour) notFound();

  const hero = image(tour.cover);
  const listHref = tour.category === "domestic" ? "/tours/domestic" : "/tours/international";
  const related = tours.filter((t) => t.slug !== tour.slug && t.category === tour.category).slice(0, 3);
  const enquiry = whatsappLink(`Hello, I would like to enquire about ${tour.name}.`);

  return (
    <>
      <header className="relative isolate overflow-hidden bg-plum-deep text-white">
        <Image src={hero.src} alt={hero.alt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-plum-deep via-plum-deep/70 to-plum/30" aria-hidden />
        <div className="container-site relative py-16 md:py-28">
          <Breadcrumbs items={[{ label: <T k="p.home" />, href: "/" }, { label: <T k={tour.category === "domestic" ? "p.dom" : "p.intl"} />, href: listHref }, { label: tour.name }]} />
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{tour.name}</h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-white/85">
            <span className="flex items-center gap-1.5"><MapPin size={16} aria-hidden />{tour.destination}, {tour.country}</span>
            <span className="flex items-center gap-1.5"><Clock size={16} aria-hidden />{tour.durationDays} <T k="c.days" /></span>
          </p>
        </div>
      </header>

      <div className="container-site grid gap-12 py-12 lg:grid-cols-[1fr_340px] lg:py-16">
        <div className="min-w-0 space-y-14">
          <section aria-labelledby="overview">
            <h2 id="overview" className="text-2xl font-bold"><T k="t.overview" /></h2>
            <p className="mt-3 max-w-prose leading-relaxed text-ink-soft">{tour.description}</p>
            <p className="mt-3 text-sm text-ink-soft"><T k="t.season" />: {tour.bestSeason}</p>
          </section>

          {tour.gallery.length > 1 && (
            <section aria-labelledby="photos">
              <h2 id="photos" className="text-2xl font-bold"><T k="t.photos" /></h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
                {tour.gallery.map((k) => { const g = image(k); return (
                  <li key={k} className="relative aspect-[4/3] overflow-hidden rounded-sm">
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
                  </li>
                ); })}
              </ul>
            </section>
          )}

          <section aria-labelledby="itinerary">
            <h2 id="itinerary" className="text-2xl font-bold"><T k="t.itinerary" /></h2>
            <ol className="mt-5 border-l-2 border-gold/60">
              {tour.itinerary.map((d) => (
                <li key={d.day} className="relative pb-7 pl-6 last:pb-0">
                  <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-gold bg-paper" aria-hidden />
                  <h3 className="font-bold"><T k="t.day" /> {d.day}: {d.title}</h3>
                  <p className="mt-1 text-ink-soft">{d.summary}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="inclusions" className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 id="inclusions" className="text-xl font-bold"><T k="t.included" /></h2>
              <ul className="mt-3 space-y-2">
                {tour.inclusions.map((i) => <li key={i} className="flex gap-2"><Check size={18} aria-hidden className="mt-0.5 shrink-0 text-gold-dark" />{i}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold"><T k="t.notIncluded" /></h2>
              <ul className="mt-3 space-y-2">
                {tour.exclusions.map((i) => <li key={i} className="flex gap-2 text-ink-soft"><X size={18} aria-hidden className="mt-0.5 shrink-0" />{i}</li>)}
              </ul>
            </div>
          </section>

          <section aria-labelledby="dates">
            <h2 id="dates" className="text-2xl font-bold"><T k="t.dates" /></h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {tour.departureDates.map((d) => (
                <li key={d} className="flex items-center gap-2 border border-line bg-white px-4 py-3 text-sm font-medium">
                  <CalendarDays size={16} aria-hidden />{dateFmt.format(new Date(d))}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ink-soft"><T k="t.datesNote" /></p>
          </section>

          <section aria-labelledby="info">
            <h2 id="info" className="text-2xl font-bold"><T k="t.info" /></h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-soft">
              <li>Prices are per person on twin sharing and are examples, not offers.</li>
              <li>Itineraries can change with weather, road and temple timings.</li>
              <li>Carry a valid photo ID. International trips need a passport valid for the stay.</li>
            </ul>
          </section>

          <section aria-labelledby="faq">
            <h2 id="faq" className="mb-4 text-2xl font-bold"><T k="t.faq" /></h2>
            <Faq items={tour.faqs} />
          </section>
        </div>

        <aside aria-label="Booking" className="lg:sticky lg:top-24 lg:self-start">
          <div className="border border-line bg-white p-6">
            <p className="text-sm text-ink-soft"><T k="c.startingFrom" /></p>
            <p className="text-3xl font-extrabold text-plum">{formatInr(tour.startingPriceInr)}</p>
            <p className="mt-1 text-sm text-ink-soft"><T k="c.perPerson" /></p>
            <Link href={`/booking?tour=${tour.slug}`} className="btn btn-primary mt-6 w-full"><T k="t.book" /></Link>
            <a href={enquiry} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-3 w-full text-plum"><T k="t.whatsapp" /></a>
          </div>
        </aside>
      </div>

      <section className="bg-mist" aria-labelledby="related">
        <div className="container-site section">
          <h2 id="related" className="text-2xl font-bold"><T k="t.more" /></h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => <li key={t.id}><TourCard tour={t} /></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
