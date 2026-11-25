import { Link, useNavigate } from "@tanstack/react-router";
import { Instagram, Menu, Search } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import { BrandLockup } from "./Logo";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, NAV_ITEMS } from "./nav";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  function submitSearch(e: FormEvent) {
    e.preventDefault();
    setOpen(false);
    const query = q.trim();
    void navigate({ to: "/search", search: query ? { q: query } : {} });
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/85">
      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[76px]">
        <div className="flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="-ml-2 size-11 xl:hidden" aria-label="Open menu">
                <Menu className="!size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              data-surface="ink"
              className="flex w-full max-w-[22rem] flex-col gap-0 overflow-y-auto border-ink-border bg-ink p-0 text-ink-foreground sm:max-w-[22rem]"
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <div className="flex h-16 items-center border-b border-ink-border px-6">
                <BrandLockup tone="white" className="h-8" />
              </div>
              <nav aria-label="Mobile" className="flex flex-col px-4 py-4">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    data-pillar={item.pillar}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: item.to === "/" }}
                    className={cn(
                      "flex min-h-12 items-center border-b border-ink-border/70 py-3 pl-4 text-[0.9375rem] text-ink-foreground/90 transition-colors hover:text-ink-foreground",
                      "data-[status=active]:bg-ink-foreground/5 data-[status=active]:font-bold data-[status=active]:text-ink-foreground",
                      item.pillar ? "border-l-2 border-l-pillar" : "border-l-2 border-l-transparent",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <form onSubmit={submitSearch} className="px-6 pt-2" role="search">
                <label htmlFor="mobile-search" className="sr-only">
                  Search articles
                </label>
                <div className="flex items-center gap-2 rounded-full border border-ink-border px-4">
                  <Search className="size-4 text-ink-muted" aria-hidden />
                  <input
                    id="mobile-search"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search articles…"
                    className="h-11 w-full bg-transparent text-sm text-ink-foreground outline-none placeholder:text-ink-muted"
                  />
                </div>
              </form>
              <div className="px-6 pt-4" data-pillar="institutional">
                <Button asChild variant="pillar" size="lg" className="w-full">
                  <Link to="/subscribe" onClick={() => setOpen(false)}>
                    Subscribe
                  </Link>
                </Button>
              </div>
              <div className="mt-auto px-6 py-8">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm text-ink-muted hover:text-ink-foreground"
                >
                  <span className="grid size-10 place-items-center rounded-full border border-ink-border">
                    <Instagram className="size-4" aria-hidden />
                  </span>
                  {INSTAGRAM_HANDLE}
                </a>
                <p className="mt-6 text-[0.6875rem] tracking-[0.2em] text-ink-muted uppercase">
                  Strategies | Predictions | Analysis
                </p>
              </div>
            </SheetContent>
          </Sheet>
          <Link to="/" aria-label="OPINEO INDIA — home" className="shrink-0">
            <BrandLockup className="h-8 lg:h-10" />
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden h-full items-center gap-4 xl:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              data-pillar={item.pillar}
              activeOptions={{ exact: item.to === "/" }}
              className="relative flex h-full items-center whitespace-nowrap text-[0.8125rem] text-foreground/80 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-pillar after:transition-transform hover:text-foreground hover:after:scale-x-100 data-[status=active]:font-bold data-[status=active]:text-foreground data-[status=active]:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Button asChild variant="ghost" size="icon" className="size-11" aria-label="Search">
            <Link to="/search">
              <Search className="!size-5" />
            </Link>
          </Button>
          <Button asChild variant="ink" size="sm" className="hidden h-9 px-4 sm:inline-flex">
            <Link to="/subscribe">Subscribe</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
