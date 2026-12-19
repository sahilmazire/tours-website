import Image from "next/image";
import { T } from "@/components/ui/T";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { popularDestinations } from "@/data/content";
import { image } from "@/data/media";

export function PopularDestinations() {
  return (
    <section className="section" aria-labelledby="pop-title">
      <div className="container-site">
        <SectionHeading id="pop-title" title={<T k="pop.title" />} intro={<T k="pop.intro" />} />
        <ul className="mt-10 grid gap-4 md:auto-rows-[220px] md:grid-cols-4">
          {popularDestinations.map((d, i) => {
            const img = image(d.image);
            return (
              <li key={d.slug} className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}>
                <Link href={`/tours/${d.slug}`} className="group relative block h-full min-h-[240px] overflow-hidden rounded-sm bg-plum-deep">
                  <Image src={img.src} alt={img.alt} fill sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 100vw"} className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-plum-deep/90 via-plum-deep/20 to-transparent" aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <span className="block text-xl font-bold">{d.name}</span>
                    <span className="mt-1 block text-sm text-white/85">{d.line}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
