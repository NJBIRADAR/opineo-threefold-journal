import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Editorial hero: artwork fades into ivory. On phones the artwork sits above the text so copy
 * never runs over the image; from md up it sits behind the right side of the hero.
 */
export function PageHero({
  image,
  children,
  imageWidth = "md:w-[62%]",
  minHeight = "md:min-h-[460px]",
  priority = false,
}: {
  image: string;
  children: ReactNode;
  imageWidth?: string;
  minHeight?: string;
  priority?: boolean;
}) {
  return (
    <section className="relative overflow-hidden border-b">
      <div
        className={cn("pointer-events-none relative h-56 w-full sm:h-72 md:absolute md:inset-y-0 md:right-0 md:h-auto", imageWidth)}
        aria-hidden
      >
        <img
          src={image}
          alt=""
          fetchPriority={priority ? "high" : "auto"}
          className="size-full object-cover object-[85%_center] md:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent md:bg-gradient-to-r md:from-background md:via-background/5 md:to-transparent" />
      </div>
      <div className={cn("wrap relative -mt-12 grid items-center pb-12 sm:-mt-16 md:mt-0 md:py-16", minHeight)}>
        <div className="animate-rise">{children}</div>
      </div>
    </section>
  );
}
