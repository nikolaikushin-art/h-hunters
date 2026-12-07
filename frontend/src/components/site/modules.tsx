import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export function Eyebrow({ children }: { children: string }) {
  return <p className="eyebrow">{children}</p>;
}

const ENGAGEMENT_MODELS = [
  {
    n: "01",
    name: "Retained mandate",
    how: "Exclusive, senior-led search or project with a fixed timeline, written scorecard and weekly reporting.",
    fee: "Retained fee, agreed in writing",
    pace: "Fixed timeline, weekly reporting",
    suits: "Leadership and hard-to-fill roles",
  },
  {
    n: "02",
    name: "Contingent and volume",
    how: "Rapid sourcing against agreed profiles. Pay on successful placement, with replacement cover.",
    fee: "Fee on successful placement",
    pace: "Profiles shared as they are verified",
    suits: "Scaling teams and recurring hiring",
  },
  {
    n: "03",
    name: "Embedded partnership",
    how: "A dedicated team inside your HR function for RPO, onboarding, payroll and compliance.",
    fee: "Scoped programme, agreed in writing",
    pace: "Continuous, reviewed on a set cadence",
    suits: "Ongoing programmes and multi-site groups",
  },
] as const;

/**
 * Engagement matrix. A ledger, not three identical cards: one row per model, four columns
 * (how it runs / fee basis / pace / suits). Pass `highlight` + `subject` to mark the model that
 * normally fits the page, so the section reads differently on every capability.
 */
export function EngagementModels({
  title = "How organisations engage us",
  highlight,
  subject,
}: {
  title?: string;
  highlight?: 0 | 1 | 2;
  subject?: string;
}) {
  return (
    <section className="border-t border-border bg-secondary/60">
      <div className="mx-auto max-w-[100rem] px-5 py-16 sm:py-24 md:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Engagement models</Eyebrow>
            <h2 className="mt-3 max-w-3xl text-3xl sm:text-5xl">{title}</h2>
          </div>
          <p className="text-sm leading-7 text-muted-foreground lg:col-span-5">
            {subject
              ? `Three ways to commission the work. The highlighted model is the one most ${subject} mandates are structured on; the others remain available.`
              : "Three ways to commission the work, each scoped and priced in writing before anything starts."}
          </p>
        </div>

        <div className="mt-12 hidden grid-cols-[3.5rem_1.1fr_1.5fr_1fr_1fr_1.1fr] gap-x-6 border-b border-foreground/30 pb-3 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground lg:grid">
          <span />
          <span>Model</span>
          <span>How it runs</span>
          <span>Fee basis</span>
          <span>Pace</span>
          <span>Best for</span>
        </div>
        <ol>
          {ENGAGEMENT_MODELS.map((m, i) => {
            const on = highlight === i;
            return (
              <li
                key={m.n}
                className={`relative grid gap-x-6 gap-y-3 border-b border-border py-8 lg:grid-cols-[3.5rem_1.1fr_1.5fr_1fr_1fr_1.1fr] lg:items-baseline ${
                  on ? "bg-card pl-5 lg:pl-6" : ""
                }`}
              >
                {on && <span className="absolute inset-y-0 left-0 w-[3px] bg-burgundy" aria-hidden />}
                <span className="font-display text-sm text-burgundy">{m.n}</span>
                <div>
                  <h3 className="font-display text-2xl">{m.name}</h3>
                  {on && (
                    <p className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-burgundy">
                      Typical for {subject ?? "this mandate"}
                    </p>
                  )}
                </div>
                <p className="text-sm leading-7 text-muted-foreground">{m.how}</p>
                <p className="text-sm leading-7">
                  <span className="mr-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground lg:hidden">Fee</span>
                  {m.fee}
                </p>
                <p className="text-sm leading-7">
                  <span className="mr-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground lg:hidden">Pace</span>
                  {m.pace}
                </p>
                <p className="text-sm leading-7 text-foreground/80">
                  <span className="mr-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground lg:hidden">Best for</span>
                  {m.suits}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

const defaultFaqs = [
  { q: "How quickly will I receive a response?", a: "A named consultant replies within one business day, Dubai time." },
  { q: "Do you work across the GCC, UK and Europe?", a: "Yes. We operate from Dubai and London and place talent across the UAE, GCC, UK, Europe and wider international markets." },
  { q: "How are fees structured?", a: "Retained, contingent and embedded models are available. Fees are scoped to the mandate and agreed in writing before work starts." },
  { q: "Is my information kept confidential?", a: "Yes. Candidate and client details are shared only with consent and handled under strict confidentiality." },
  { q: "Can you support visas, PRO and payroll after placement?", a: "Yes. Visa and PRO services, WPS payroll and onboarding support are available as part of our HR solutions." },
];

export function FaqSection({ faqs = defaultFaqs, title = "Frequently asked questions" }: { faqs?: { q: string; a: string }[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="border-t border-border">
      <div className="mx-auto grid max-w-[100rem] gap-10 px-5 md:px-8 lg:px-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-3 text-3xl sm:text-5xl">{title}</h2>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("hh:open-contact"))}
            className="mt-6 rounded-full bg-burgundy px-6 py-3 text-sm font-medium text-burgundy-foreground hover:bg-burgundy-light"
          >
            Ask a question
          </button>
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {faqs.map((f, i) => (
            <li key={f.q}>
              <button
                type="button"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-medium"
              >
                {f.q}
                {open === i ? <Minus className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}
              </button>
              {open === i && <p className="pb-6 pr-10 text-muted-foreground">{f.a}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
