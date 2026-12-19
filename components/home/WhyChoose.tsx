import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";
import { reasons } from "@/data/content";

export function WhyChoose() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading id="why-title" title={<T k="why.title" />} intro={<T k="why.intro" />} />
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {reasons.map((r) => (
            <div key={r.title} className="border-t-2 border-gold pt-4">
              <dt className="font-bold text-plum">{r.title}</dt>
              <dd className="mt-2 text-ink-soft">{r.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
