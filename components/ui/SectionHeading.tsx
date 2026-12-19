export function SectionHeading({ id, title, intro, light = false }: { id: string; title: React.ReactNode; intro?: React.ReactNode; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${light ? "text-white" : "text-plum"}`}>{title}</h2>
      {intro && <p className={`mt-3 ${light ? "text-white/80" : "text-ink-soft"}`}>{intro}</p>}
    </div>
  );
}
