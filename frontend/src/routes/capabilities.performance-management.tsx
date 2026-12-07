import { PortraitCardGrid, IndustryTalkForm } from "@/components/site/institutional-panels";

import { createFileRoute, Link } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { ExecutivePass } from "@/components/site/executive";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/performance-management")({
  head: () => ({
    meta: [
      { title: "Performance Management Systems | H-Hunters" },
      {
        name: "description",
        content:
          "Objective setting, calibration, ratings and pay linkage — performance cycle design, manager conversation guides and HRIS integration for UAE organisations.",
      },
      { property: "og:title", content: "Performance Management Systems | H-Hunters" },
      { property: "og:description", content: "A cycle managers use, because it takes less time than avoiding it." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.reviewMeeting },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.reviewMeeting },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/performance-management" }],
  }),
  component: Page,
});

const cycle = [
  { m: "Jan", step: "Objective setting" },
  { m: "Mar", step: "Check-in 1" },
  { m: "Jun", step: "Mid-year review" },
  { m: "Sep", step: "Check-in 2" },
  { m: "Nov", step: "Calibration" },
  { m: "Dec", step: "Annual review & pay linkage" },
];

const ratings = [
  { rating: "5 — Exceptional", def: "Consistently exceeds all objectives; top 5–10% of calibrated population", payLink: "Top of increase band + discretionary bonus multiplier" },
  { rating: "4 — Strong", def: "Exceeds most objectives with consistent evidence", payLink: "Above-median increase" },
  { rating: "3 — Solid", def: "Meets all objectives; the expected, healthy result for most", payLink: "Median increase" },
  { rating: "2 — Developing", def: "Meets some objectives; specific gaps identified with a plan", payLink: "Below-median increase, development plan mandatory" },
  { rating: "1 — Unsatisfactory", def: "Misses most objectives; formal improvement process required", payLink: "No increase, formal PIP" },
];

const failureModes = [
  { failure: "Objectives written once and never revisited", remedy: "Quarterly check-ins mandatory in the HRIS before the cycle can close" },
  { failure: "Ratings inflate because no one calibrates them", remedy: "Cross-functional calibration panel reviews distribution before ratings are released" },
  { failure: "Annual review contains surprises", remedy: "Two check-ins scheduled between goal-setting and annual review by default" },
  { failure: "Managers avoid the conversation entirely", remedy: "Structured conversation guide issued with sentence starters and a 20-minute format" },
  { failure: "Pay and rating are decided in the same meeting as feedback", remedy: "Rating and pay conversations separated by at least five working days" },
];

function Page() {
  return (
    <Layout>
      <PageHero
        eyebrow="Leadership & L&D — Systems"
        title="A cycle managers use, because it takes less time than avoiding it."
        intro="Fewer objectives, written in plain language, reviewed often enough that the annual review contains no surprises for anyone."
        image={photos.reviewMeeting}
        imageAlt="Manager and colleague in a structured performance conversation"
        breadcrumbs={[{ label: "Capabilities", to: "/consultancy" }, { label: "Performance Management" }]}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <p className="eyebrow-gold">The Performance Cycle</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Six fixed points on the calendar.</h2>
        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-border sm:block" aria-hidden />
          <div className="grid gap-8 sm:grid-cols-6">
            {cycle.map((c) => (
              <div key={c.m} className="relative flex flex-col items-center text-center">
                <span className="relative z-10 flex h-4 w-4 shrink-0 rounded-full border border-foreground bg-background" />
                <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.14em]">{c.m}</p>
                <p className="mt-2 text-xs text-muted-foreground">{c.step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.performance-management.tsx:0" variant={0}>
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
          <p className="eyebrow-gold">Calibration</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">A five-point rating scale, defined once.</h2>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-foreground">
                  <th className="py-3 pr-4 font-display text-base font-bold">Rating</th>
                  <th className="py-3 pr-4 font-display text-base font-bold">Definition</th>
                  <th className="py-3 font-display text-base font-bold">Pay linkage</th>
                </tr>
              </thead>
              <tbody>
                {ratings.map((r) => (
                  <tr key={r.rating} className="border-b border-border">
                    <td className="py-4 pr-4 font-medium">{r.rating}</td>
                    <td className="py-4 pr-4 text-muted-foreground">{r.def}</td>
                    <td className="py-4 text-muted-foreground">{r.payLink}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-28" seed="capabilities.performance-management.tsx:1" variant={1}>
        <p className="eyebrow-gold">Goal Cascade</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">From company plan to individual objective.</h2>
        <div className="mt-12 flex flex-col items-stretch gap-4 sm:flex-row">
          {[
            { l: "Company plan", d: "3–5 commercial priorities set by the board" },
            { l: "Function plan", d: "Each executive translates priorities into 3 functional goals" },
            { l: "Team plan", d: "Managers set 3 team objectives tied to the function plan" },
            { l: "Individual objective", d: "3–5 objectives per person, written in plain, measurable language" },
          ].map((s, i, arr) => (
            <div key={s.l} className="flex flex-1 items-center gap-3">
              <div className="flex-1 border border-border p-5 rounded-[1.25rem]">
                <p className="font-display font-bold">{s.l}</p>
                <p className="mt-2 text-xs text-muted-foreground">{s.d}</p>
              </div>
              {i < arr.length - 1 && <span className="hidden text-muted-foreground sm:block">→</span>}
            </div>
          ))}
        </div>
      </PlatedSection>

      <section className="surface-ink-gradient">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="eyebrow-invert">Manager Conversation Guides</p>
          <h2 className="mt-4 text-3xl font-bold text-ink-foreground sm:text-4xl">A 20-minute format, issued as a script.</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              "Open (2 min) — state the purpose, remove ambiguity about the rating already in mind",
              "Self-assessment (5 min) — the individual talks first, against each objective",
              "Manager view (8 min) — evidence-based feedback per objective, no surprises",
              "Forward plan (5 min) — one to three specific actions before the next check-in",
            ].map((s, i) => (
              <li key={s} className="flex gap-4 border border-ink-muted/25 p-5 rounded-[1.25rem]">
                <span className="font-display text-lg font-bold text-gold">{i + 1}</span>
                <span className="text-sm text-ink-muted">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PlatedSection className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28" seed="capabilities.performance-management.tsx:2" variant={2}>
        <p className="eyebrow-gold">Common Failure Modes</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">What goes wrong, and the fix.</h2>
        <div className="mt-12 grid gap-0 border border-border sm:grid-cols-2">
          <div className="border-b border-border p-6 sm:border-b-0 sm:border-r">
            <p className="eyebrow-gold">Failure mode</p>
          </div>
          <div className="p-6">
            <p className="eyebrow-gold">Remedy</p>
          </div>
          {failureModes.map((f) => (
            <div key={f.failure} className="contents">
              <div className="border-b border-t border-border p-6 text-sm text-muted-foreground sm:border-r">{f.failure}</div>
              <div className="border-b border-t border-border p-6 text-sm text-muted-foreground">{f.remedy}</div>
            </div>
          ))}
        </div>
      </PlatedSection>

      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.performance-management.tsx:3" variant={3}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <p className="eyebrow-gold">HRIS &amp; Reporting Integration</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">The cycle lives where your data already lives.</h2>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            We configure the cycle inside your existing HRIS — objective templates, check-in
            reminders, calibration workspaces and rating-distribution reports — rather than
            introducing a parallel tool your managers will abandon by month three.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 text-sm text-muted-foreground">
            <li className="border-l-2 border-gold-deep pl-4">Automated reminders at each of the six cycle checkpoints</li>
            <li className="border-l-2 border-gold-deep pl-4">Rating-distribution dashboard visible to calibration panel only</li>
            <li className="border-l-2 border-gold-deep pl-4">Objective library mapped to job levels from organisational design work</li>
            <li className="border-l-2 border-gold-deep pl-4">Export feed to payroll for pay-linkage processing</li>
          </ul>
        </div>
      </PlatedSection>
      <ExecutivePass id="performance-management" includeModel={false} />

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.performance-management.tsx:4" variant={4}>
        <div className="flex flex-col items-start justify-between gap-8 border border-foreground p-10 sm:flex-row sm:items-center rounded-[1.25rem]">
          <div>
            <p className="eyebrow-gold">Related capabilities</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link to="/capabilities/leadership-development" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Leadership Development</Link>
              <Link to="/capabilities/executive-coaching" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Executive Coaching</Link>
              <Link to="/capabilities/succession-planning" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Succession Planning</Link>
            </div>
          </div>
          <ButtonLink to="/contact">Redesign our review cycle</ButtonLink>
        </div>
      </PlatedSection>    <PortraitCardGrid items={[{ category: "Practice", title: "Executive search", image: "/images/photos/exec-team-meeting.jpg", alt: "Search", href: { label: "Open", to: "/capabilities/executive-search" } }, { category: "Practice", title: "HR advisory", image: "/images/photos/strategy-session.jpg", alt: "HR", href: { label: "Open", to: "/hr-solutions" } }, { category: "Practice", title: "Real estate", image: "/images/photos/re-team-sofa.jpg", alt: "RE", href: { label: "Open", to: "/real-estate" } }]} />
<IndustryTalkForm title="Discuss Performance Management" />
    </Layout>
  );
}
