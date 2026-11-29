import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { readMinutes } from "@/content/articles";
import type { Article } from "@/content/types";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

import { PillarLabel } from "./PillarMark";

export function ArticleMeta({ article, className, reads }: { article: Article; className?: string; reads?: number | undefined }) {
  return (
    <p className={cn("text-xs text-muted-foreground", className)}>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span aria-hidden className="mx-2 text-border">
        |
      </span>
      {readMinutes(article)} min read
      {reads !== undefined && <span aria-live="polite"> · {reads} Reads</span>}
    </p>
  );
}

function Thumb({ article, className, sizes }: { article: Article; className?: string; sizes?: string }) {
  return (
    <div className={cn("overflow-hidden bg-muted", className)}>
      <img
        src={article.image}
        alt={article.imageAlt}
        loading="lazy"
        decoding="async"
        sizes={sizes}
        style={article.imagePosition ? { objectPosition: article.imagePosition } : undefined}
        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}

function TitleLink({ article, className }: { article: Article; className?: string }) {
  return (
    <Link
      to="/analysis/$slug"
      params={{ slug: article.slug }}
      className={cn(
        "text-balance text-foreground decoration-pillar decoration-1 underline-offset-4 after:absolute after:inset-0 after:content-[''] group-hover:underline",
        className,
      )}
    >
      {article.title}
    </Link>
  );
}

type Variant = "lead" | "grid" | "list" | "row" | "mini";

export function ArticleCard({
  article,
  variant = "grid",
  imageClassName,
}: {
  article: Article;
  variant?: Variant;
  imageClassName?: string;
}) {
  if (variant === "lead") {
    return (
      <article
        data-pillar={article.pillar}
        className="group relative flex h-full flex-col overflow-hidden rounded-md border bg-card shadow-card transition-shadow hover:shadow-lift"
      >
        <Thumb article={article} className="aspect-[16/9]" />
        <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
          <PillarLabel pillar={article.pillar} />
          <h3 className="font-serif text-2xl leading-tight md:text-[1.875rem]">
            <TitleLink article={article} />
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-[0.9375rem]">{article.deck}</p>
          <ArticleMeta article={article} className="mt-auto pt-1" />
        </div>
      </article>
    );
  }

  if (variant === "list") {
    return (
      <article
        data-pillar={article.pillar}
        className="group relative grid grid-cols-[112px_1fr] gap-4 border-b pb-4 last:border-b-0 last:pb-0 sm:grid-cols-[148px_1fr]"
      >
        <Thumb article={article} className="aspect-[4/3] rounded-sm" />
        <div className="flex flex-col gap-1.5">
          <PillarLabel pillar={article.pillar} className="text-[0.625rem]" />
          <h3 className="font-serif text-[1.0625rem] leading-snug sm:text-lg">
            <TitleLink article={article} />
          </h3>
          <ArticleMeta article={article} className="mt-auto" />
        </div>
      </article>
    );
  }

  if (variant === "mini") {
    return (
      <article data-pillar={article.pillar} className="group relative grid grid-cols-[76px_1fr] gap-3 border-b pb-4 last:border-b-0 last:pb-0">
        <Thumb article={article} className="aspect-square rounded-sm" />
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="font-serif text-[0.9375rem] leading-snug">
            <TitleLink article={article} />
          </h3>
          <p className="text-[0.6875rem] text-muted-foreground">{formatDate(article.date)}</p>
        </div>
      </article>
    );
  }

  if (variant === "row") {
    return (
      <article
        data-pillar={article.pillar}
        className="group relative grid grid-cols-[96px_1fr_auto] items-center gap-4 border-b py-5 sm:grid-cols-[160px_1fr_auto] sm:gap-6"
      >
        <Thumb article={article} className="aspect-[4/3] rounded-sm" />
        <div className="flex min-w-0 flex-col gap-1.5">
          <h3 className="font-serif text-lg leading-snug sm:text-xl">
            <TitleLink article={article} />
          </h3>
          <p className="text-xs text-muted-foreground">
            <PillarLabel pillar={article.pillar} className="text-[0.625rem]" />
            <span aria-hidden className="mx-2 text-border">
              |
            </span>
            {article.kind}
            <span aria-hidden className="mx-2 text-border">
              |
            </span>
            {formatDate(article.date)}
          </p>
          <p className="hidden text-sm text-muted-foreground sm:line-clamp-2">{article.deck}</p>
        </div>
        <ChevronRight className="size-5 text-pillar" aria-hidden />
      </article>
    );
  }

  return (
    <article
      data-pillar={article.pillar}
      className="group relative flex h-full flex-col overflow-hidden rounded-md border bg-card shadow-card transition-shadow hover:shadow-lift"
    >
      <Thumb article={article} className={cn("aspect-[16/10]", imageClassName)} />
      <div className="flex flex-1 flex-col gap-2.5 p-4 md:p-5">
        <PillarLabel pillar={article.pillar} className="text-[0.625rem]" />
        <h3 className="font-serif text-xl leading-snug">
          <TitleLink article={article} />
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{article.deck}</p>
        <ArticleMeta article={article} className="mt-auto pt-1" />
      </div>
    </article>
  );
}
