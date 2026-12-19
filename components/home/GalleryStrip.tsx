import Image from "next/image";
import { T } from "@/components/ui/T";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { image, type ImageKey } from "@/data/media";

const keys: ImageKey[] = ["kerala", "rajasthan", "bali", "pokhara", "rishikesh", "mahabaleshwar"];

export function GalleryStrip() {
  return (
    <section className="bg-mist section" aria-labelledby="g-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading id="g-title" title={<T k="gal.title" />} />
          <Link href="/gallery" className="btn btn-outline text-plum"><T k="gal.open" /></Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {keys.map((k) => { const g = image(k); return (
            <li key={k} className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image src={g.src} alt={g.alt} fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover" />
            </li>
          ); })}
        </ul>
      </div>
    </section>
  );
}
