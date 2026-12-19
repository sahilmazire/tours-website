import Link from "next/link";
import { HeroMedia } from "./HeroMedia";
import { video } from "@/data/media";
import { T } from "@/components/ui/T";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[calc(100svh-var(--header-h))] items-end overflow-hidden bg-plum-deep text-white">
      <HeroMedia media={video("hero-home")} />
      <div className="absolute inset-0 bg-gradient-to-t from-plum-deep via-plum-deep/60 to-plum/20" aria-hidden />
      <div className="container-site relative pb-16 pt-32 md:pb-24">
        <h1 id="hero-title" className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          <T k="hero.title" />
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          <T k="hero.sub" />
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/tours/domestic" className="btn btn-primary"><T k="hero.explore" /></Link>
          <Link href="/contact" className="btn btn-outline"><T k="hero.contact" /></Link>
        </div>
      </div>
    </section>
  );
}
