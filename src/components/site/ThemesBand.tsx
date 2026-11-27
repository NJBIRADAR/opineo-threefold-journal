import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { storyTemplates } from "@/lib/media";
import { PILLAR_LIST } from "@/lib/pillars";

export function ThemesBand() {
  return (
    <section data-surface="ink" className="relative overflow-hidden rounded-md bg-ink p-6 text-ink-foreground md:p-10">
      <div className="arc-lines pointer-events-none absolute inset-0 opacity-40" data-pillar="institutional" aria-hidden />
      <div className="relative">
        <div className="max-w-xl">
          <p className="label-caps text-[0.625rem] text-ink-muted">Explore the publication</p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl">Our Themes</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Three editorial pillars. One consistent, evidence-led standard.
          </p>
        </div>

        <div className="no-scrollbar -mx-1 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 md:mx-auto md:mt-10 md:grid md:max-w-5xl md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
          {PILLAR_LIST.map((p) => (
            <Link
              key={p.key}
              to={p.path}
              data-pillar={p.key}
              aria-label={`Explore ${p.name}`}
              className="group relative aspect-[9/16] w-[80vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-[3px] border border-ink-border transition-transform duration-500 hover:-translate-y-1 md:w-auto md:max-w-none"
            >
              <img
                src={storyTemplates[p.key]}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover"
              />
              <div className="absolute inset-x-[10%] top-[23%] text-center">
                <p className="label-caps text-[0.55rem] text-pillar sm:text-[0.625rem]">{p.series}</p>
                <h3 className="mt-3 font-serif text-[1.75rem] leading-[1.05] text-ink-foreground sm:text-3xl">
                  {p.name}
                </h3>
                <span className="mx-auto mt-4 block h-px w-10 bg-pillar" aria-hidden />
                <p className="mx-auto mt-4 max-w-[15rem] text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {p.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[0.6875rem] font-bold text-pillar">
                  Explore theme
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
