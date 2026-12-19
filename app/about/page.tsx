import type { Metadata } from "next";
import { T } from "@/components/ui/T";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reasons } from "@/data/content";

export const metadata: Metadata = {
  title: "About Us",
  description: "Shivsagar Tours & Travels is a Pune travel agency planning domestic and international trips.",
};

const services = ["Domestic tour packages", "International tour packages", "Pilgrimage tours including Char Dham", "Customised and group itineraries", "Hotel, transport and sightseeing arrangements"];

export default function AboutPage() {
  return (
    <>
      <PageHeader title={<T k="p.about" />} intro={<T k="p.aboutIntro" />} crumbs={[{ label: <T k="p.home" />, href: "/" }, { label: <T k="nav.about" /> }]} />
      <section className="section" aria-labelledby="intro">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div>
            <h2 id="intro" className="text-3xl font-extrabold text-plum">Who we are</h2>
            <p className="mt-4 max-w-prose leading-relaxed text-ink-soft">
              Placeholder text. The team will replace this section with the real company introduction, including how the agency started and who runs it.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-plum">How we plan trips</h2>
            <p className="mt-4 max-w-prose leading-relaxed text-ink-soft">
              Placeholder text. We listen to where you want to go, suggest an itinerary, explain what is included, and adjust it with you before you decide.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-mist section" aria-labelledby="why">
        <div className="container-site">
          <SectionHeading id="why" title="Why choose us" />
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="border-t-2 border-gold pt-4">
                <dt className="font-bold text-plum">{r.title}</dt>
                <dd className="mt-2 text-ink-soft">{r.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section" aria-labelledby="services">
        <div className="container-site">
          <SectionHeading id="services" title="Our services" />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {services.map((s) => <li key={s} className="border border-line bg-white p-5 font-medium">{s}</li>)}
          </ul>
          <Link href="/contact" className="btn btn-primary mt-10">Talk to us</Link>
        </div>
      </section>
    </>
  );
}
