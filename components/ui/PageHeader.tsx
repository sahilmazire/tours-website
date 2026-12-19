import { Breadcrumbs } from "./Breadcrumbs";

export function PageHeader({ title, intro, crumbs }: { title: React.ReactNode; intro: React.ReactNode; crumbs: { label: React.ReactNode; href?: string }[] }) {
  return (
    <header className="bg-plum text-white">
      <div className="container-site py-12 md:py-16">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-5 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-xl text-white/80">{intro}</p>
      </div>
    </header>
  );
}
