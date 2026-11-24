import { PILLARS, type PillarKey } from "@/lib/pillars";
import { cn } from "@/lib/utils";

/** Pillar icon tile. Always paired with a written pillar label elsewhere — never colour alone. */
export function PillarIcon({
  pillar,
  size = "md",
  className,
}: {
  pillar: PillarKey;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const Icon = PILLARS[pillar].icon;
  return (
    <span
      data-pillar={pillar}
      aria-hidden
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-md bg-pillar text-pillar-foreground",
        size === "sm" && "size-9 [&_svg]:size-4",
        size === "md" && "size-12 [&_svg]:size-6",
        size === "lg" && "size-16 [&_svg]:size-8",
        className,
      )}
    >
      <Icon strokeWidth={1.75} />
    </span>
  );
}

/** Uppercase pillar label in the pillar colour. */
export function PillarLabel({ pillar, className }: { pillar: PillarKey; className?: string }) {
  return (
    <span data-pillar={pillar} className={cn("label-caps text-pillar-text", className)}>
      {PILLARS[pillar].name}
    </span>
  );
}
