import Link from "next/link";
import { T } from "@/components/ui/T";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { offers } from "@/data/content";

export function Offers() {
  return (
    <section className="bg-plum text-white section" aria-labelledby="offers-title">
      <div className="container-site">
        <SectionHeading id="offers-title" light title={<T k="offers.title" />} intro={<T k="offers.intro" />} />
        <ul className="mt-10 grid gap-px bg-white/15 md:grid-cols-3">
          {offers.map((o) => (
            <li key={o.title} className="flex flex-col bg-plum p-7">
              <h3 className="text-xl font-bold text-gold">{o.title}</h3>
              <p className="mt-3 flex-1 text-white/80">{o.body}</p>
              <Link href="/contact" className="mt-6 font-semibold underline decoration-gold underline-offset-4 hover:text-gold"><T k="offers.ask" /></Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
