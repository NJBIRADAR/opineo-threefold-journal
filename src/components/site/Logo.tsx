import { logos } from "@/lib/media";
import type { PillarKey } from "@/lib/pillars";
import { cn } from "@/lib/utils";

/** Horizontal header lockup assembled from the original symbol and wordmark artwork. */
export function BrandLockup({ tone = "ink", className }: { tone?: "ink" | "white"; className?: string }) {
  return (
    <img
      src={tone === "ink" ? logos.lockupInk : logos.lockupWhite}
      alt="OPINEO INDIA"
      width={805}
      height={160}
      className={cn("block h-9 w-auto select-none", className)}
      draggable={false}
    />
  );
}

/** Full stacked master logo (with Strategies | Predictions | Analysis line). */
export function BrandLogo({
  tone = "ink",
  variant = "master",
  className,
}: {
  tone?: "ink" | "white";
  variant?: PillarKey | "master";
  className?: string;
}) {
  return (
    <img
      src={logos.stacked[tone][variant]}
      alt="OPINEO INDIA — Strategies | Predictions | Analysis"
      width={640}
      height={570}
      className={cn("block h-auto select-none", className)}
      draggable={false}
    />
  );
}
