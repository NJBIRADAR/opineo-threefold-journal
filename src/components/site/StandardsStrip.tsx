import { Link } from "@tanstack/react-router";

export const CLAIM_TYPES = [
  { term: "Fact", detail: "Verifiable information with a source and date." },
  { term: "Analysis", detail: "Interpretation supported by stated evidence and logic." },
  { term: "Assessment", detail: "Our reasoned conclusion." },
  { term: "Forecast", detail: "A forward-looking judgement with assumptions and uncertainty." },
  { term: "Recommendation", detail: "A proposed course of action — not the only possible one." },
];

export function StandardsStrip() {
  return (
    <section className="border-y py-10 md:py-12">
      <div className="grid gap-8 md:grid-cols-[0.9fr_2fr] md:gap-12">
        <div>
          <p className="eyebrow">How we work</p>
          <h2 className="mt-3 font-serif text-[1.75rem] leading-tight md:text-3xl">
            Every piece says what kind of claim it is making.
          </h2>
          <Link to="/editorial-standards" className="mt-4 inline-block text-sm font-bold text-pillar-text hover:underline">
            Read our editorial standards →
          </Link>
        </div>
        <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {CLAIM_TYPES.map((c, i) => (
            <div key={c.term} className="border-t pt-3">
              <dt className="flex items-baseline gap-2 font-serif text-lg">
                <span className="text-xs text-muted-foreground tabular-nums">0{i + 1}</span>
                {c.term}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
