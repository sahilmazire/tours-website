import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";
import { testimonials } from "@/data/content";

export function Testimonials() {
  return (
    <section className="section" aria-labelledby="t-title">
      <div className="container-site">
        <SectionHeading id="t-title" title={<T k="test.title" />} intro={<T k="test.intro" />} />
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.trip}>
              <figure className="h-full border-l-4 border-gold bg-white p-6">
                <blockquote className="text-ink-soft">{t.quote}</blockquote>
                <figcaption className="mt-4 text-sm"><span className="font-bold text-plum">{t.name}</span><br />{t.trip}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
