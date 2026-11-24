import { Check } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { signupSchema } from "@/lib/newsletter";
import { PILLAR_LIST, type PillarKey } from "@/lib/pillars";
import { cn } from "@/lib/utils";

import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "./nav";

type Status = { kind: "idle" } | { kind: "error"; message: string } | { kind: "pending" } | { kind: "notice" };

export function NewsletterForm({
  initialInterest,
  compact = false,
  tone = "light",
}: {
  initialInterest?: PillarKey | undefined;
  compact?: boolean;
  tone?: "light" | "ink";
}) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [interests, setInterests] = useState<PillarKey[]>(initialInterest ? [initialInterest] : []);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function toggle(key: PillarKey) {
    setInterests((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]));
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = signupSchema.safeParse({ email, interests, consent });
    if (!parsed.success) {
      setStatus({ kind: "error", message: parsed.error.issues[0]?.message ?? "Please check the form." });
      return;
    }
    // Sign-ups are not stored yet — tell the visitor honestly instead of faking success.
    setStatus({ kind: "notice" });
  }

  const ink = tone === "ink";

  if (status.kind === "notice") {
    return (
      <div
        role="status"
        className={cn("rounded-md border p-5 text-sm leading-relaxed", ink ? "border-ink-border text-ink-muted" : "bg-card text-muted-foreground")}
      >
        <p className={cn("font-serif text-lg", ink ? "text-ink-foreground" : "text-foreground")}>
          Thank you for your interest.
        </p>
        <p className="mt-1">
          Newsletter sign-ups are opening soon, and we haven’t stored your email. Meanwhile, follow{" "}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="font-bold underline">
            {INSTAGRAM_HANDLE}
          </a>{" "}
          for new analysis.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          aria-invalid={status.kind === "error"}
          className={cn(
            "h-11 w-full rounded-md border px-4 sm:flex-1 text-sm outline-none transition-colors focus:border-foreground/50",
            ink ? "border-ink-border bg-transparent text-ink-foreground placeholder:text-ink-muted" : "bg-card text-foreground",
          )}
        />
        <Button type="submit" variant={ink ? "pillar" : "ink"} size="lg" disabled={status.kind === "pending"}>
          Subscribe
        </Button>
      </div>

      {!compact && (
        <fieldset>
          <legend className={cn("mb-2 text-xs", ink ? "text-ink-muted" : "text-muted-foreground")}>
            I’m most interested in (optional):
          </legend>
          <div className="flex flex-wrap gap-2">
            {PILLAR_LIST.map((p) => {
              const on = interests.includes(p.key);
              return (
                <button
                  key={p.key}
                  type="button"
                  data-pillar={p.key}
                  aria-pressed={on}
                  onClick={() => toggle(p.key)}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs transition-colors",
                    on ? "border-pillar bg-pillar text-pillar-foreground" : "border-border bg-card text-foreground hover:border-pillar",
                  )}
                >
                  {on && <Check className="size-3.5" aria-hidden />}
                  {p.name}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <label className={cn("flex items-start gap-2.5 text-xs leading-relaxed", ink ? "text-ink-muted" : "text-muted-foreground")}>
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 size-4 shrink-0 accent-[var(--ink)]"
        />
        I agree to receive occasional emails from OPINEO INDIA with new analysis and research. I can unsubscribe at any
        time.
      </label>

      {status.kind === "error" && (
        <p role="alert" className="text-xs font-bold text-destructive">
          {status.message}
        </p>
      )}
    </form>
  );
}
