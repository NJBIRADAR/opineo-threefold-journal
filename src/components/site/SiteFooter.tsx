import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

import { BrandLogo } from "./Logo";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "./nav";

const linkCls = "block py-1 text-sm text-ink-muted transition-colors hover:text-ink-foreground";

export function SiteFooter() {
  return (
    <footer data-surface="ink" className="bg-ink text-ink-foreground">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:py-16">
        <div className="max-w-xs">
          <Link to="/" aria-label="OPINEO INDIA — home">
            <BrandLogo tone="white" className="w-40" />
          </Link>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted">
            Decoding Politics. Policy. People.
            <br />
            Independent perspectives for a more informed India and beyond.
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink-foreground"
          >
            <Instagram className="size-4" aria-hidden /> {INSTAGRAM_HANDLE}
          </a>
        </div>
        <div>
          <h2 className="mb-3 font-serif text-lg">Explore</h2>
          <Link to="/institutional-analysis" className={linkCls}>
            Institutional Analysis
          </Link>
          <Link to="/political-forecasting" className={linkCls}>
            Political Forecasting
          </Link>
          <Link to="/electoral-intelligence" className={linkCls}>
            Electoral Intelligence
          </Link>
          <Link to="/upsc-corner" className={linkCls}>
            OPINEO UPSC CORNER
          </Link>
          <Link to="/reports" className={linkCls}>
            Reports
          </Link>
        </div>
        <div>
          <h2 className="mb-3 font-serif text-lg">About</h2>
          <Link to="/about" className={linkCls}>
            About OPINEO
          </Link>
          <Link to="/editorial-standards" className={linkCls}>
            Editorial Standards
          </Link>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
            Contact
          </a>
        </div>
        <div>
          <h2 className="mb-3 font-serif text-lg">Resources</h2>
          <Link to="/reports" className={linkCls}>
            Research Reports
          </Link>
          <Link to="/search" className={linkCls}>
            Search Archive
          </Link>
          <Link to="/subscribe" className={linkCls}>
            Newsletter
          </Link>
          <Link to="/dashboard" className={linkCls}>
            Writers Desk
          </Link>
        </div>
      </div>
      <div className="border-t border-ink-border">
        <div className="wrap flex flex-col gap-2 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 OPINEO INDIA. All rights reserved.</span>
          <span className="tracking-[0.18em] uppercase">Strategies | Predictions | Analysis</span>
        </div>
      </div>
    </footer>
  );
}
