import { KitMark } from "@/components/site/editorial-kit";
import { CareerStoryBand, MetricStrip } from "@/components/site/institutional-panels";
import { OpeningSequence } from "@/components/site/opening-kit";

import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, CalendarClock } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { studio } from "@/lib/studio";
import { ExecutivePass } from "@/components/site/executive";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/succession-planning")({
  head: () => ({
    meta: [
      { title: "Succession Planning & Bench Strength | H-Hunters" },
      {
        name: "description",
        content:
          "Critical-role registers, 9-box calibration, bench-strength data and readiness horizons for boards and family businesses across the UAE.",
      },
      { property: "og:title", content: "Succession Planning & Bench Strength | H-Hunters" },
      { property: "og:description", content: "Know who follows every critical role before you need to — governed talent review for GCC organisations." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: studio.recBoardroom },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: studio.recBoardroom },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/succession-planning" }],
  }),
  component: Page,
});

const grid = [
  ["Under-performer", "Inconsistent", "Solid performer"],
  ["Enigma", "Growth prospect", "High performer"],
  ["Risk", "Future potential", "Star / top talent"],
];

const registry = [
  { role: "Chief Financial Officer", risk: "Single point of failure", successors: 1, horizon: "1–2 yrs" },
  { role: "Head of Operations (UAE)", risk: "Regulatory licence holder", successors: 0, horizon: "3+ yrs" },
  { role: "Country General Manager", risk: "Client relationship concentration", successors: 2, horizon: "Ready now" },
  { role: "Head of IT Infrastructure", risk: "Sole system knowledge", successors: 1, horizon: "1–2 yrs" },
  { role: "Group HR Director", risk: "Institutional knowledge, ER cases", successors: 1, horizon: "Ready now" },
];

const benchStrength = [
  { fn: "Finance", pct: 72 },
  { fn: "Operations", pct: 48 },
  { fn: "Commercial", pct: 61 },
  { fn: "Technology", pct: 35 },
  { fn: "HR", pct: 80 },
];

const governance = [
  { qtr: "Q1", event: "Annual critical-role register refresh with executive sign-off" },
  { qtr: "Q2", event: "Talent review board — calibration session, 9-box placement" },
  { qtr: "Q3", event: "Development-plan progress check against readiness horizons" },
  { qtr: "Q4", event: "Emergency-cover rehearsal and handover-pack audit" },
];

function Page() {
  return (
    <Layout>
      <section className="surface-ink relative overflow-hidden">
        <img loading="lazy" decoding="async" src={studio.recBoardroom} alt="Board reviewing named successors around the table" className="absolute inset-0 h-full w-full object-cover" />
        <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
          <p className="eyebrow-invert">Leadership &amp; L&amp;D — Risk &amp; Readiness</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.05] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.55)] sm:text-6xl">
            Know who follows every critical role — before you need to.
          </h1>
          <span className="rule-gold mt-7" aria-hidden />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="border border-ink-muted/30 p-5 rounded-[1.25rem]">
              <p className="font-display text-3xl font-bold">6mo</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ink-muted">Talent review cadence</p>
            </div>
            <div className="border border-ink-muted/30 p-5 rounded-[1.25rem]">
              <p className="font-display text-3xl font-bold">2</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ink-muted">Ready successors targeted per role</p>
            </div>
            <div className="border border-ink-muted/30 p-5 rounded-[1.25rem]">
              <p className="font-display text-3xl font-bold">3</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ink-muted">Readiness horizons tracked</p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink to="/contact" invert>Request a critical-role mapping session</ButtonLink>
          </div>
        </div>
      </section>
      <OpeningSequence />


      <section className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <p className="eyebrow-gold">Calibration Instrument</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">The 9-box, rendered honestly.</h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Every name placed on this grid is defended with evidence — performance data over two
          cycles and potential indicators from structured assessment, not manager impression alone.
        </p>
        <div className="mt-12 grid grid-cols-3 gap-1 border border-foreground sm:max-w-3xl">
          {grid.map((row, ri) =>
            row.map((cell, ci) => (
              <div
                key={`${ri}-${ci}`}
                className={`flex aspect-square flex-col justify-between p-4 text-xs sm:p-5 ${
                  ri === 2 && ci === 2 ? "bg-foreground text-background" : "bg-secondary"
                } rounded-[1.25rem] overflow-hidden`}
              >
                <span className="uppercase tracking-[0.14em] opacity-70">
                  {ri === 0 ? "Low potential" : ri === 1 ? "Moderate potential" : "High potential"}
                </span>
                <span className="font-display text-sm font-bold sm:text-base">{cell}</span>
              </div>
            )),
          )}
        </div>
        <div className="mt-4 flex gap-8 text-xs uppercase tracking-[0.18em] text-muted-foreground sm:max-w-3xl">
          <span>← Low performance</span>
          <span className="ml-auto">High performance →</span>
        </div>
      </section>

      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.succession-planning.tsx:0" variant={0}>
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
          <p className="eyebrow-gold">Critical-Role Register</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Ranked by consequence of vacancy, not seniority.</h2>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-foreground">
                  <th className="py-3 pr-4 font-display text-base font-bold">Role</th>
                  <th className="py-3 pr-4 font-display text-base font-bold">Nature of risk</th>
                  <th className="py-3 pr-4 font-display text-base font-bold">Named successors</th>
                  <th className="py-3 font-display text-base font-bold">Readiness horizon</th>
                </tr>
              </thead>
              <tbody>
                {registry.map((r) => (
                  <tr key={r.role} className="border-b border-border">
                    <td className="py-4 pr-4 font-medium">{r.role}</td>
                    <td className="py-4 pr-4 text-muted-foreground">{r.risk}</td>
                    <td className="py-4 pr-4">
                      {r.successors === 0 ? (
                        <span className="inline-flex items-center gap-1 text-destructive"><AlertTriangle className="h-3.5 w-3.5" /> None identified</span>
                      ) : (
                        r.successors
                      )}
                    </td>
                    <td className="py-4 text-muted-foreground">{r.horizon}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-28" seed="capabilities.succession-planning.tsx:1" variant={1}>
        <p className="eyebrow-gold">Bench Strength</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Successor depth by function.</h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Bench strength measures the percentage of critical roles in a function with at least one
          successor rated "ready now" or "ready in 1–2 years".
        </p>
        <div className="mt-12 space-y-5">
          {benchStrength.map((b) => (
            <div key={b.fn}>
              <div className="flex justify-between text-sm">
                <span className="font-medium">{b.fn}</span>
                <span className="text-muted-foreground">{b.pct}%</span>
              </div>
              <div className="mt-2 h-3 w-full bg-secondary">
                <div className="h-3 bg-foreground" style={{ width: `${b.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </PlatedSection>

      <PlatedSection className="surface-ink-gradient" seed="capabilities.succession-planning.tsx:2" variant={2}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="eyebrow-invert">Readiness Horizons</p>
          <h2 className="mt-4 text-3xl font-bold text-ink-foreground sm:text-4xl">Three horizons, one honest label each.</h2>
          <ol className="mt-12">
            {[
              { title: "Ready now", body: "Could assume the role within 30 days with a structured handover." },
              { title: "Ready in 1–2 years", body: "Specific, funded development actions required before appointment." },
              { title: "Ready in 3+ years", body: "Emerging potential — tracked but not yet a credible internal option." },
            ].map((x, i) => (
              <li
                key={x.title}
                className="grid gap-4 border-t border-ink-muted/25 py-7 last:border-b sm:grid-cols-[4.5rem_18rem_1fr] sm:items-baseline"
              >
                <span className="font-display text-xl text-gold"><KitMark /></span>
                <h3 className="font-sans text-base font-semibold text-ink-foreground">{x.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{x.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-28" seed="capabilities.succession-planning.tsx:3" variant={3}>
        <p className="eyebrow-gold">Governance Calendar</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">The talent review board meets on a fixed rhythm.</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-4">
          {governance.map((g) => (
            <div key={g.qtr} className="border border-border p-6 rounded-[1.25rem]">
              <CalendarClock className="h-5 w-5 text-gold-deep" />
              <p className="mt-4 font-display text-xl font-bold">{g.qtr}</p>
              <p className="mt-2 text-sm text-muted-foreground">{g.event}</p>
            </div>
          ))}
        </div>
      </PlatedSection>

      <PlatedSection className="border-t border-border bg-secondary" seed="capabilities.succession-planning.tsx:4" variant={4}>
        <div className="mx-auto max-w-5xl px-5 py-20 sm:py-24">
          <blockquote className="border-l-2 border-gold-deep pl-6">
            <p className="font-display text-2xl font-medium leading-snug sm:text-3xl">
              "When our finance director resigned we had a successor briefed within a week. Two years earlier that would have been a crisis."
            </p>
            <cite className="mt-4 block text-sm not-italic text-muted-foreground">Chief Executive, distribution group</cite>
          </blockquote>
        </div>
      </PlatedSection>
      <ExecutivePass id="succession-planning" />

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.succession-planning.tsx:5" variant={5}>
        <div className="flex flex-col items-start justify-between gap-8 border border-foreground p-10 sm:flex-row sm:items-center rounded-[1.25rem]">
          <div>
            <p className="eyebrow-gold">Related capabilities</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link to="/capabilities/leadership-development" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Leadership Development</Link>
              <Link to="/capabilities/executive-coaching" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Executive Coaching</Link>
              <Link to="/employers" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Hire talent</Link>
            </div>
          </div>
          <ButtonLink to="/contact">Book a succession mapping session</ButtonLink>
        </div>
      </PlatedSection>    <CareerStoryBand title="Succession Planning" />
<MetricStrip eyebrow="Evidence" title="Succession Planning" items={[{ value: "1", label: "Named lead" }, { value: "48h", label: "Response" }, { value: "12mo", label: "Guarantee" }, { value: "GCC", label: "Coverage" }]} />
    </Layout>
  );
}
