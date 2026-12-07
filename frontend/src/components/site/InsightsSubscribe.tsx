import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { makeCtx, hash } from "@/lib/page-copy";

/**
 * Site-wide insights subscription band.
 * Email + privacy consent + subscribe — institutional, dark field.
 */
export function InsightsSubscribe() {
  const path = useRouterState({ select: (st) => st.location.pathname });
  const x = makeCtx(path, "");
  const pickV = (a: string[], salt: string) => (x.home ? (a[0] as string) : (a.slice(1)[hash(salt + x.path) % (a.length - 1)] as string)).split("{label}").join(x.label);
  const eyebrow = pickV(["Stay ahead", "Stay ahead on {label}", "{label} briefings", "Keep {label} in view"], "e");
  const heading = pickV(["Subscribe to H-Hunters insights", "Subscribe to the {label} briefing", "Get {label} insights in your inbox", "Follow {label} with H-Hunters", "{label}: monthly insights from H-Hunters"], "h");
  const blurb = pickV(["A monthly look at talent markets, appointments and operating models across the GCC — proprietary briefings for leaders who need more than headlines.", "A monthly note on {label}: markets, appointments and operating models across the GCC, written for leaders who need more than headlines.", "Short, dated briefings on {label} from our consultants, sent monthly and never shared.", "What changed in {label} this month, and what it means for your next decision."], "b");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email.trim()) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!consent) {
      setError("Please confirm you have read the privacy notice.");
      return;
    }
    setSent(true);
  }

  return (
    <section className="surface-ink border-t border-white/10" data-testid="insights-subscribe">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-20">
        <p className="eyebrow-invert justify-center">{eyebrow}</p>
        <h2 className="mt-5 font-display text-3xl leading-[1.1] text-ink-foreground sm:text-4xl">
          {heading}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-ink-muted">
          {blurb}
        </p>

        {sent ? (
          <p
            className="mt-10 text-sm uppercase tracking-[0.18em] text-burgundy-bright"
            data-testid="insights-subscribe-done"
          >
            Noted. Expect the next dispatch when the market moves.
          </p>
        ) : (
          <form
            className="mx-auto mt-10 max-w-xl text-left"
            onSubmit={onSubmit}
            noValidate
            data-testid="insights-subscribe-form"
          >
            <label className="block">
              <span className="sr-only">Your email address</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Email address"
                data-testid="insights-subscribe-input"
                className="h-12 w-full border border-white/25 bg-white px-4 text-sm text-ink outline-none placeholder:text-ink/45 focus:border-burgundy-bright"
              />
            </label>

            <label className="mt-4 flex items-start gap-3 text-left">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 border border-white/40 accent-burgundy"
                aria-label="Privacy notice"
              />
              <span className="text-[13px] leading-relaxed text-ink-muted">
                *I have read and understand the{" "}
                <Link to="/about" className="underline underline-offset-2 hover:text-white">
                  privacy notice
                </Link>
                .
              </span>
            </label>

            {error ? (
              <p className="mt-3 text-[13px] text-burgundy-bright" role="alert">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              aria-label="Subscribe"
              data-testid="insights-subscribe-submit"
              className="mt-6 inline-flex h-12 w-full items-center justify-center bg-burgundy px-6 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy-foreground transition-colors hover:bg-burgundy-bright sm:w-auto"
            >
              Subscribe
            </button>
          </form>
        )}

        <p className="mt-8 text-[0.62rem] uppercase tracking-[0.22em] text-ink-muted/70">
          Dubai · London · GCC · No spam
        </p>
      </div>
    </section>
  );
}
