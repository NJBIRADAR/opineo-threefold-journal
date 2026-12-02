import { Check } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";

import { Button } from "@/components/ui/button";
import { COUNTRY_CODES } from "@/lib/country-codes";
import { signupSchema } from "@/lib/newsletter";
import { subscribe } from "@/lib/subscribers.functions";
import { PILLAR_LIST, type PillarKey } from "@/lib/pillars";
import { cn } from "@/lib/utils";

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
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [countryIdx, setCountryIdx] = useState(0);
  const saveSubscription = useServerFn(subscribe);
  const [interests, setInterests] = useState<PillarKey[]>(initialInterest ? [initialInterest] : []);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function toggle(key: PillarKey) {
    setInterests((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status.kind === "pending") return;
    const parsed = signupSchema.safeParse({ fullName, mobileNumber: `${COUNTRY_CODES[countryIdx]!.code}${mobileNumber.replace(/^0+/, "")}`, email, interests, consent });
    if (!parsed.success) {
      setStatus({ kind: "error", message: parsed.error.issues[0]?.message ?? "Please check the form." });
      return;
    }
    setStatus({ kind: "pending" });
    try {
      const result = await saveSubscription({ data: parsed.data });
      setStatus(result.status === "duplicate"
        ? { kind: "error", message: "This email address is already subscribed. Contact OPINEO INDIA to update your details." }
        : { kind: "notice" });
    } catch {
      setStatus({ kind: "error", message: "Unable to save your subscription. Please try again." });
    }
  }

  const ink = tone === "ink";

  if (status.kind === "notice") {
    return (
      <div
        role="status"
        className={cn("rounded-md border p-5 text-sm leading-relaxed", ink ? "border-ink-border text-ink-muted" : "bg-card text-muted-foreground")}
      >
        <p className={cn("font-serif text-lg", ink ? "text-ink-foreground" : "text-foreground")}>
          You’re subscribed.
        </p>
        <p className="mt-1">
          Thank you. Your subscriber details have been saved securely.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4">
        <div className="grid gap-2">
          <label htmlFor={`${id}-name`} className="text-sm">Full Name</label>
          <input id={`${id}-name`} type="text" autoComplete="name" required maxLength={100} value={fullName}
            onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" disabled={status.kind === "pending"}
            className={cn("h-11 w-full rounded-md border px-4 text-sm outline-none focus:border-foreground/50", ink ? "border-ink-border bg-transparent text-ink-foreground placeholder:text-ink-muted" : "bg-card text-foreground")} />
        </div>
        <div className="grid gap-2">
          <label htmlFor={`${id}-mobile`} className="text-sm">Mobile Number</label>
          <div className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] gap-2">
            <select aria-label="Country code" value={countryIdx} onChange={(e) => setCountryIdx(Number(e.target.value))}
              disabled={status.kind === "pending"} className={cn(cn("h-11 w-full rounded-md border px-4 text-sm outline-none focus:border-foreground/50", ink ? "border-ink-border bg-transparent text-ink-foreground placeholder:text-ink-muted" : "bg-card text-foreground"), "px-2")}>
              {COUNTRY_CODES.map((c, i) => (
                <option key={c.country} value={i}>{c.code} {c.country}</option>
              ))}
            </select>
            <input id={`${id}-mobile`} type="tel" inputMode="tel" autoComplete="tel-national" required maxLength={20}
              value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} placeholder="Mobile number"
              disabled={status.kind === "pending"} className={cn("h-11 w-full rounded-md border px-4 text-sm outline-none focus:border-foreground/50", ink ? "border-ink-border bg-transparent text-ink-foreground placeholder:text-ink-muted" : "bg-card text-foreground")} />
          </div>
        </div>
        <label htmlFor={`${id}-email`} className="text-sm">Email Address</label>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          disabled={status.kind === "pending"}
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
          {status.kind === "pending" ? "Saving…" : "Subscribe"}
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
