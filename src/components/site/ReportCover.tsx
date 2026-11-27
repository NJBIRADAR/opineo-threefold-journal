import { Link } from "@tanstack/react-router";
import { BellRing } from "lucide-react";

import type { Report } from "@/content/types";
import { reportCovers } from "@/lib/media";
import { PILLARS } from "@/lib/pillars";
import { cn } from "@/lib/utils";

/** Original owner-supplied report artwork, shown at its native A4-like ratio. */
export function ReportCover({ report, className }: { report: Report; className?: string }) {
  const pillar = PILLARS[report.pillar];
  return (
    <img
      src={reportCovers[report.pillar]}
      alt={`${pillar.name} report cover`}
      loading="eager"
      className={cn("block aspect-[1055/1491] w-full rounded-[3px] object-cover", className)}
    />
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
