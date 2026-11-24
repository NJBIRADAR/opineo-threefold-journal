import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeader({
  title,
  description,
  action,
  className,
  as: As = "h2",
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  as?: "h2" | "h3";
}) {
  return (
    <div className={cn("mb-6 flex items-end justify-between gap-6 md:mb-8", className)}>
      <div>
        <As className="accent-rule font-serif text-[1.75rem] leading-tight md:text-[2.125rem]">{title}</As>
        {description ? <p className="mt-3 max-w-xl text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
