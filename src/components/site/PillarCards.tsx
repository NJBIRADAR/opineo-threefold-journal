import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PILLAR_LIST } from "@/lib/pillars";

import { PillarIcon } from "./PillarMark";

export function PillarCards() {
  return (
    <div className="grid gap-3 sm:grid-cols-3 md:gap-4">
      {PILLAR_LIST.map((p) => (
        <Link
          key={p.key}
          to={p.path}
          data-pillar={p.key}
          className="group relative flex items-center gap-4 overflow-hidden rounded-md border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-pillar/50 hover:shadow-lift md:p-5"
        >
          <span className="absolute inset-x-0 top-0 h-[2px] bg-pillar" aria-hidden />
          <PillarIcon pillar={p.key} />
          <div className="min-w-0 flex-1">
            <h3 className="font-serif text-lg leading-tight text-pillar-text md:text-xl">{p.name}</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.short}</p>
          </div>
          <span className="grid size-7 shrink-0 place-items-center rounded-full border border-pillar/60 text-pillar transition-colors group-hover:bg-pillar group-hover:text-pillar-foreground">
            <ArrowRight className="size-3.5" aria-hidden />
          </span>
        </Link>
      ))}
    </div>
  );
}
