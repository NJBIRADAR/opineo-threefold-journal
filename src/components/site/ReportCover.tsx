import { Link } from "@tanstack/react-router";
import { BellRing } from "lucide-react";

import type { Report } from "@/content/types";
import { logos } from "@/lib/media";
import { PILLARS } from "@/lib/pillars";
import { cn } from "@/lib/utils";

const BARS = [22, 34, 28, 46, 40, 58, 52, 72];

/**
 * A4 report cover: matte black, thin pillar border, logo upper-right, white serif title,
 * arcs/data motif lower-right, bottom-centred pillar label and divider ornament.
 * Structurally identical for all three pillars.
 */
export function ReportCover({ report, className }: { report: Report; className?: string }) {
  const pillar = PILLARS[report.pillar];
  return (
    <div
      data-pillar={report.pillar}
      data-surface="ink"
      className={cn(
        "relative isolate flex aspect-[1/1.414] flex-col overflow-hidden rounded-[3px] bg-ink p-[9%] text-ink-foreground",
        className,
      )}
      role="img"
      aria-label={`${pillar.name} report cover: ${report.title} — ${report.subtitle}`}
    >
      <div className="pointer-events-none absolute inset-[3.5%] border border-pillar/70" aria-hidden />
      <div className="arc-lines pointer-events-none absolute inset-0 -z-10 opacity-90" aria-hidden />
      <div
        className="pointer-events-none absolute -bottom-[18%] -right-[18%] -z-10 size-[70%] rounded-full bg-pillar/25 blur-2xl"
        aria-hidden
      />
      <div className="relative flex items-start justify-between">
        <span className="mt-[4%] block h-px w-[22%] bg-pillar" aria-hidden />
        <img src={logos.stacked.white[report.pillar]} alt="" className="w-[28%]" />
      </div>
      <div className="relative mt-[12%]">
        <p className="font-serif text-[clamp(0.95rem,2.1vw,1.45rem)] leading-[1.08] text-balance">
          {report.title}
        </p>
        <span className="mt-[6%] block h-px w-[22%] bg-pillar" aria-hidden />
        <p className="mt-[5%] font-serif text-[clamp(0.6rem,1vw,0.8rem)] italic text-pillar">{report.subtitle}</p>
      </div>
      <div className="absolute bottom-[16%] right-[9%] flex items-end gap-[3px]" aria-hidden>
        {BARS.map((h, i) => (
          <span key={i} className="w-[5px] rounded-t-[1px] bg-pillar" style={{ height: `${h * 0.6}px`, opacity: 0.35 + i * 0.08 }} />
        ))}
      </div>
      <div className="relative mt-auto text-center">
        <p className="text-[clamp(0.4rem,0.62vw,0.55rem)] font-bold tracking-[0.3em] text-pillar">{pillar.label}</p>
        <div className="mx-auto mt-[4%] flex w-[40%] items-center gap-1.5" aria-hidden>
          <span className="h-px flex-1 bg-pillar/70" />
          <span className="size-1 rotate-45 bg-pillar" />
          <span className="h-px flex-1 bg-pillar/70" />
        </div>
      </div>
    </div>
  );
}

export function ReportCard({ report }: { report: Report }) {
  const pillar = PILLARS[report.pillar];
  return (
    <article data-pillar={report.pillar} className="group flex flex-col">
      <div className="transition-transform duration-500 group-hover:-translate-y-1">
        <ReportCover report={report} className="shadow-lift" />
      </div>
      <div className="mt-4 flex flex-1 flex-col gap-1.5">
        <span className="label-caps text-[0.625rem] text-pillar-text">{pillar.name}</span>
        <h3 className="font-serif text-lg leading-snug">
          {report.title}: {report.subtitle}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{report.summary}</p>
        <p className="text-xs text-muted-foreground">
          {report.status}
          <span aria-hidden className="mx-2 text-border">
            |
          </span>
          {report.format}
          <span aria-hidden className="mx-2 text-border">
            |
          </span>
          Expected {report.expected}
        </p>
        <Link
          to="/subscribe"
          search={{ interest: report.pillar }}
          className="mt-2 inline-flex items-center gap-1.5 self-start text-xs font-bold text-pillar-text hover:underline"
        >
          <BellRing className="size-3.5" aria-hidden /> Notify me on release
        </Link>
      </div>
    </article>
  );
}
