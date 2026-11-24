import { Link } from "@tanstack/react-router";

import { PILLAR_LIST } from "@/lib/pillars";

export function ThemesBand() {
  return (
    <section data-surface="ink" className="relative overflow-hidden rounded-md bg-ink text-ink-foreground">
      <div className="arc-lines pointer-events-none absolute inset-0 opacity-60" data-pillar="institutional" aria-hidden />
      <div className="relative grid gap-10 p-7 md:grid-cols-[0.8fr_repeat(3,1fr)] md:gap-8 md:p-10">
        <div>
          <h2 className="font-serif text-3xl">Our Themes</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Three editorial pillars. One consistent, evidence-led standard.
          </p>
        </div>
        {PILLAR_LIST.map((p) => {
          const Icon = p.icon;
          return (
            <Link key={p.key} to={p.path} data-pillar={p.key} className="group flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-pillar text-pillar">
                <Icon className="size-5" strokeWidth={1.75} aria-hidden />
              </span>
              <div>
                <p className="label-caps text-[0.625rem] text-ink-muted">{p.series}</p>
                <h3 className="mt-1 font-serif text-xl text-pillar group-hover:underline">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
