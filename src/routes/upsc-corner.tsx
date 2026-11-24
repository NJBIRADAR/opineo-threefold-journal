import { createFileRoute } from "@tanstack/react-router";

import logo from "@/assets/opineo-upsc-corner-logo.jpg.asset.json";

export const Route = createFileRoute("/upsc-corner")({
  head: () => ({
    meta: [
      { title: "OPINEO UPSC CORNER — Mains Answer Writing & Analytical Learning" },
      {
        name: "description",
        content:
          "OPINEO UPSC CORNER: daily UPSC CSE Mains PYQs, structured model answers, value addition and a Writer's Desk. Coming soon.",
      },
      { property: "og:title", content: "OPINEO UPSC CORNER — Coming Soon" },
      {
        property: "og:description",
        content: "A space for analytical learning and UPSC CSE Mains answer writing, from OPINEO INDIA.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: UpscCornerPage,
});

const APPROACH = [
  {
    n: "01",
    title: "Daily Mains Answer Writing",
    points: [
      "Daily UPSC CSE Mains Previous Year Questions.",
      "Subject-wise and year-wise classification.",
      "Systematic coverage of General Studies papers and relevant optional subjects.",
    ],
  },
  {
    n: "02",
    title: "Structured Model Answers",
    points: [
      "Comprehensive, well-organised model answers.",
      "Introduction, analytical body and meaningful conclusion.",
      "Appropriate use of constitutional provisions, committees, reports, data and government sources.",
    ],
  },
  {
    n: "03",
    title: "Value Addition",
    points: [
      "Unique and relevant examples for individual questions.",
      "Case studies, contemporary developments and lesser-known examples.",
      "Thinkers, constitutional references, landmark judgments and institutional perspectives wherever relevant.",
      "Practical ways to make answers more analytical and distinctive.",
    ],
  },
  {
    n: "04",
    title: "Writer's Desk",
    points: [
      "A dedicated space for original articles and analytical writings.",
      "Contributions covering governance, polity, economy, society, international relations, environment and other UPSC-relevant themes.",
      "Selected articles from the OPINEO INDIA Writer's Desk will also be featured here.",
    ],
  },
];

function UpscCornerPage() {
  return (
    <div>
      <section className="wrap pt-10 pb-14 md:pt-16 md:pb-20">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-md bg-ink shadow-lift">
          <img
            src={logo.url}
            alt="OPINEO UPSC CORNER"
            width={1920}
            height={800}
            fetchPriority="high"
            className="block h-auto w-full select-none"
            draggable={false}
          />
        </div>
      </section>

      <section className="border-t">
        <div className="wrap py-14 text-center md:py-20">
          <span className="mx-auto mb-6 block h-0.5 w-10 bg-gold" aria-hidden />
          <h1 className="mx-auto max-w-2xl text-3xl leading-tight md:text-5xl">
            A Space for Analytical Learning and Answer Writing
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground md:text-xl">
            OPINEO UPSC CORNER is an initiative dedicated to strengthening UPSC CSE Mains preparation through daily
            Previous Year Questions, structured model answers, analytical value addition, and original perspectives.
            Our focus is not merely on writing answers, but on developing the depth, clarity, examples and analytical
            thinking expected from a civil servant.
          </p>
        </div>
      </section>

      <section className="border-t">
        <div className="wrap py-14 md:py-20">
          <h2 className="label-caps mb-10 text-center text-muted-foreground">Our Academic Approach</h2>
          <div className="grid gap-px overflow-hidden rounded-md border bg-border md:grid-cols-2">
            {APPROACH.map((a) => (
              <article key={a.n} className="bg-card p-7 md:p-10">
                <div className="font-serif text-sm text-gold">{a.n}</div>
                <h3 className="mt-2 text-2xl">{a.title}</h3>
                <ul className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {a.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-gold" aria-hidden />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t">
        <div className="wrap py-24 text-center md:py-36">
          <div className="mx-auto mb-8 flex items-center justify-center gap-4" aria-hidden>
            <span className="h-px w-12 bg-gold" />
            <span className="size-1.5 rotate-45 bg-gold" />
            <span className="h-px w-12 bg-gold" />
          </div>
          <p className="font-serif text-6xl font-bold leading-none tracking-tight sm:text-7xl md:text-9xl">
            COMING SOON<span className="text-gold">...</span>
          </p>
          <p className="mx-auto mt-8 max-w-md text-muted-foreground">
            The platform is currently under development and will be launching soon.
          </p>
        </div>
      </section>
    </div>
  );
}
