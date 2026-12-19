import Link from "next/link";
import { T } from "@/components/ui/T";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TourCard } from "@/components/tours/TourCard";
import { tours } from "@/data/tours";

export function FeaturedTours() {
  const featured = tours.filter((t) => t.featured).slice(0, 6);
  return (
    <section className="bg-mist section" aria-labelledby="feat-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading id="feat-title" title={<T k="feat.title" />} intro={<T k="feat.intro" />} />
          <Link href="/tours/domestic" className="btn btn-outline text-plum"><T k="feat.all" /></Link>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => <li key={t.id}><TourCard tour={t} /></li>)}
        </ul>
      </div>
    </section>
  );
}
