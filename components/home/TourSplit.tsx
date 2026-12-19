import Image from "next/image";
import { T } from "@/components/ui/T";
import Link from "next/link";
import { image } from "@/data/media";
import { getToursByCategory } from "@/data/tours";

const panels = [
  { href: "/tours/domestic", title: "split.dom" as const, cat: "domestic" as const, img: "kedarnath" as const, line: "split.domLine" as const },
  { href: "/tours/international", title: "split.intl" as const, cat: "international" as const, img: "switzerland" as const, line: "split.intlLine" as const },
];

export function TourSplit() {
  return (
    <section aria-label="Tour categories" className="grid md:grid-cols-2">
      {panels.map((p) => {
        const img = image(p.img);
        const list = getToursByCategory(p.cat);
        return (
          <Link key={p.href} href={p.href} className="group relative flex min-h-[380px] items-end overflow-hidden bg-plum-deep text-white">
            <Image src={img.src} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <span className="absolute inset-0 bg-plum-deep/60" aria-hidden />
            <span className="relative p-8 md:p-12">
              <span className="block text-3xl font-extrabold"><T k={p.title} /></span>
              <span className="mt-2 block max-w-sm text-white/85"><T k={p.line} /></span>
              <span className="mt-5 inline-block border-b border-gold pb-1 font-semibold text-gold">{list.length} <T k="split.packages" /></span>
            </span>
          </Link>
        );
      })}
    </section>
  );
}
