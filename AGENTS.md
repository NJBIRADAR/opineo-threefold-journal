<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Subscriber submissions use shared validation and server-only inserts; management uses authenticated administrator functions and RLS. Why: personal details must never be publicly readable or writable.
- Article reads use slug-keyed persistent counters and unique opening tokens in an atomic server-only database function, called only on article mount. Why: static and published articles need independent counts without preload, render or retry double-counting.
- Pillars are a single taxonomy in `src/lib/pillars.ts`; components read the accent through `[data-pillar]` → `--pillar` tokens, never per-pillar hard-coded classes. Why: the handoff requires one central theme config driving label, accent, logo and nav.
- Editorial content lives as typed data in `src/content/` (articles, reports) until a CMS exists. Why: keeps cards, search and pages on one source.
- Logo variants are derived from the original artwork by recolouring gold accents only and stored as original image files in `public/images/logos/`; all site images remain real files under `public/images/`, referenced by local paths rather than CDN pointer files. Why: the logo geometry must never be redrawn, and the owner requires every image to be visible in GitHub.
- Reports never render a download action without a verified file. Why: brand rule against fake downloads.
- Dashboard articles live in the `articles` table and are merged with `src/content/articles.ts` via `useAllArticles()`; public reads go through `src/lib/published.functions.ts`. Why: built-in and published pieces share cards, pillar pages, search and article pages.
- Public article queries refresh every three seconds while visible; ordering uses full publication timestamps and Latest includes featured articles. Why: new publications from every pillar must appear without reloads or same-day ordering errors.
- Featured choices persist on articles under existing author/admin update policies; dashboard and editor share that field. Why: featuring must survive sessions without granting other writers edit rights.
- Publishing rights come only from `user_roles` (admin/writer); the first account to sign up becomes admin. Why: owner approves every writer.
- Educational verticals use independent leaf routes; UPSC Corner is linked from shared top navigation and the footer without becoming a political pillar. Why: keeps it discoverable while preserving the three-pillar taxonomy.
- All articles, including the former built-in set, live in the `articles` table; `src/content/articles.ts` is only a first-load fallback. Why: every article must be editable from the dashboard.
- Political Forecasting articles store an `outlook` JSON and Electoral "Constituency Profiles" store a `glance` JSON; the editor shows these frameworks from pillar/topic (`usesOutlook`/`usesGlance`). Why: section-specific layouts must be database-backed.
