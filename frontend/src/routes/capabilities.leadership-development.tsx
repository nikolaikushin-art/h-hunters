import { KitMark } from "@/components/site/editorial-kit";
import { MediaTitleGrid, TalentCommunityBand } from "@/components/site/institutional-panels";
import { OpeningSequence } from "@/components/site/opening-kit";

import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { studio } from "@/lib/studio";
import { ExecutivePass } from "@/components/site/executive";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/leadership-development")({
  head: () => ({
    meta: [
      { title: "Leadership Development Programmes | H-Hunters" },
      {
        name: "description",
        content:
          "Modular leadership programmes across supervisor, manager, director and executive tiers — nine-month cohorts, 360 feedback, action learning and measured business impact.",
      },
      { property: "og:title", content: "Leadership Development Programmes | H-Hunters" },
      {
        property: "og:description",
        content: "Build the managers your strategy assumes you already have — cohort-based leadership development for UAE organisations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: studio.leadForum },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: studio.leadForum },
    ],
    links: [
      { rel: "canonical", href: "https://www.h-hunters.ae/capabilities/leadership-development" },
    ],
  }),
  component: Page,
});

const tiers = [
  { level: "Executive", width: "w-[30%]", detail: "Strategic thinking, commercial literacy, board communication", hours: "48 hrs / 5 modules" },
  { level: "Director", width: "w-[48%]", detail: "Cross-functional influence, portfolio prioritisation, change leadership", hours: "60 hrs / 6 modules" },
  { level: "Manager", width: "w-[68%]", detail: "Performance conversations, delegation, managing through others", hours: "54 hrs / 6 modules" },
  { level: "Supervisor", width: "w-[92%]", detail: "One-to-ones, feedback, documentation, the shift from doing to enabling", hours: "36 hrs / 5 modules" },
];

const cohortRail = [
  { month: "M0", title: "Behaviour definition", body: "Half-day session with sponsors fixing the observable behaviours the business needs at this level." },
  { month: "M1", title: "Baseline 360", body: "Multi-rater feedback and self-assessment scored against the defined behaviours." },
  { month: "M2–M3", title: "Modules 1–3", body: "Facilitated sessions with practice assignments between each." },
  { month: "M4–M6", title: "Action learning", body: "Cohort teams solve a live business problem, coached fortnightly." },
  { month: "M7", title: "Modules 4–6", body: "Advanced modules addressing gaps surfaced by the baseline 360." },
  { month: "M8", title: "Executive presentation", body: "Cohort presents action-learning outcomes to the sponsoring executive." },
  { month: "M9", title: "Exit 360 & sustainment", body: "Progress measured, sustainment plan handed to line managers." },
];

const modules = [
  { name: "Delegation & Accountability", tier: "Supervisor", outcome: "Delegates a full task, not just an instruction, within two weeks of module." },
  { name: "Feedback That Lands", tier: "Supervisor", outcome: "Holds a documented feedback conversation within 48 hours of an incident." },
  { name: "The Performance Conversation", tier: "Manager", outcome: "Runs a structured mid-year and annual review without HR present." },
  { name: "Prioritisation Under Pressure", tier: "Manager", outcome: "Reprioritises a live workload using a shared framework in front of the team." },
  { name: "Cross-Functional Influence", tier: "Director", outcome: "Secures sign-off from a peer function without escalating to the executive." },
  { name: "Strategic Narrative", tier: "Executive", outcome: "Presents a business case the board can approve without a follow-up meeting." },
];

const faculty = [
  { name: "Facilitator panel — operations", credential: "Former COO, GCC logistics group", focus: "Supervisor & manager tiers" },
  { name: "Facilitator panel — commercial", credential: "Ex-CFO, listed retail group", focus: "Director tier, commercial literacy" },
  { name: "Facilitator panel — organisational psych.", credential: "Chartered occupational psychologist", focus: "360 design, Hogan-based profiling" },
  { name: "Facilitator panel — executive", credential: "Former regional CEO, hospitality", focus: "Executive tier, board narrative" },
];

const instruments = [
  { title: "Baseline & exit 360", body: "Structured multi-rater feedback against defined behaviours, run at entry and again at month nine." },
  { title: "Line-manager checkpoints", body: "Three coaching checkpoints per participant, held by their own manager and briefed in advance." },
  { title: "Business-impact review", body: "Escalation rates, attrition in participants' teams and action-learning outcomes reviewed with the sponsor." },
];

function Page() {
  return (
    <Layout>
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-[100rem] gap-10 px-5 md:px-8 lg:px-10 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow-gold">Leadership &amp; L&amp;D — Programme Architecture</p>
            <h1 className="mt-5 max-w-xl text-4xl font-bold leading-[1.05] sm:text-6xl">
              Build the managers your strategy assumes you already have.
            </h1>
            <span className="rule-gold mt-7" aria-hidden />
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              A nine-month, modular leadership architecture running from first-time supervisor
              through to executive tier — sequenced against defined behaviours, not generic
              competency lists.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink to="/contact">Request a behaviour-definition session</ButtonLink>
              <ButtonLink to="/training-programs" variant="outline">Visit our Training Programs</ButtonLink>
            </div>
          </div>
          <div className="relative min-h-[280px] overflow-hidden">
            <img loading="lazy" decoding="async" src={studio.leadForum} alt="Leaders in a working development session" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </section>
      <OpeningSequence />


      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-28" seed="capabilities.leadership-development.tsx:0" variant={0}>
        <p className="eyebrow-gold">Leadership Tiers</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Four tiers, one architecture.</h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Each tier has its own curriculum but shares a common measurement spine: baseline 360,
          practice between modules, and an exit assessment against the same instrument.
        </p>
        <div className="mt-14 space-y-3">
          {tiers.map((t) => (
            <div key={t.level} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
              <div className={`${t.width} border border-foreground bg-secondary px-5 py-4 rounded-[1.25rem]`}>
                <p className="font-display text-lg font-bold">{t.level}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t.detail}</p>
              </div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{t.hours}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Widening bars represent cohort size, not seniority — supervisor cohorts run 14–18 participants; executive cohorts run 8–10.
        </p>
      </PlatedSection>

      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.leadership-development.tsx:1" variant={1}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="eyebrow-gold">Cohort Journey</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">A nine-month rail, not a training week.</h2>
          <div className="mt-14 space-y-0">
            {cohortRail.map((r, i) => (
              <div key={r.month} className="flex gap-6 border-l border-border pl-6">
                <div className="relative -ml-[29px] flex w-14 shrink-0 flex-col items-center">
                  <span className="flex h-14 w-14 items-center justify-center border border-foreground bg-background font-display text-sm font-bold rounded-full">
                    {r.month}
                  </span>
                  {i < cohortRail.length - 1 && <span className="h-10 w-px bg-border" aria-hidden />}
                </div>
                <div className="pb-10">
                  <h3 className="font-display text-xl font-bold">{r.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{r.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28" seed="capabilities.leadership-development.tsx:2" variant={2}>
        <p className="eyebrow-gold">Module Catalogue</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Six sample modules and their measured outcome.</h2>
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-foreground">
                <th className="py-3 pr-4 font-display text-base font-bold">Module</th>
                <th className="py-3 pr-4 font-display text-base font-bold">Tier</th>
                <th className="py-3 font-display text-base font-bold">Observable learning outcome</th>
              </tr>
            </thead>
            <tbody>
              {modules.map((m) => (
                <tr key={m.name} className="border-b border-border">
                  <td className="py-4 pr-4 font-medium">{m.name}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{m.tier}</td>
                  <td className="py-4 text-muted-foreground">{m.outcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PlatedSection>

      <PlatedSection className="surface-ink-gradient" seed="capabilities.leadership-development.tsx:3" variant={3}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="eyebrow-invert">Faculty Panel</p>
          <h2 className="mt-4 text-3xl font-bold text-ink-foreground sm:text-4xl">Facilitators with operating scars, not just slides.</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {faculty.map((f) => (
              <div key={f.name} className="border border-ink-muted/25 p-6 rounded-[1.25rem]">
                <GraduationCap className="h-6 w-6 text-gold" />
                <p className="mt-4 font-display text-lg font-bold text-ink-foreground">{f.name}</p>
                <p className="mt-2 text-sm text-ink-muted">{f.credential}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-ink-muted">{f.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-28" seed="capabilities.leadership-development.tsx:4" variant={4}>
        <p className="eyebrow-gold">Measurement Framework</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Three instruments, applied consistently.</h2>
        <ol className="mt-12">
          {instruments.map((x, i) => (
            <li
              key={x.title}
              className="grid gap-4 border-t border-border py-7 last:border-b sm:grid-cols-[4.5rem_18rem_1fr] sm:items-baseline"
            >
              <span className="font-display text-xl text-burgundy"><KitMark /></span>
              <h3 className="font-sans text-base font-semibold">{x.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{x.body}</p>
            </li>
          ))}
        </ol>
      </PlatedSection>

      <PlatedSection className="border-t border-border bg-secondary" seed="capabilities.leadership-development.tsx:5" variant={5}>
        <div className="mx-auto max-w-5xl px-5 py-20 sm:py-24">
          <p className="eyebrow-gold">Frequently Asked</p>
          <div className="mt-8 divide-y divide-border border-t border-border">
            {[
              { q: "Do you deliver in Arabic?", a: "Yes — bilingual delivery is available across the core programme, including facilitation and materials." },
              { q: "Can this run for a single team?", a: "Yes, though mixed cohorts of 12–16 across functions produce stronger peer-learning outcomes." },
              { q: "How is this different from a training course?", a: "It runs across nine months rather than a single event, with defined behaviours, 360 measurement and line-manager accountability built in from the start." },
            ].map((f) => (
              <div key={f.q} className="py-6">
                <p className="font-display text-lg font-bold">{f.q}</p>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>
      <ExecutivePass id="leadership-development" />

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.leadership-development.tsx:6" variant={6}>
        <div className="flex flex-col items-start justify-between gap-8 border border-foreground p-10 sm:flex-row sm:items-center rounded-[1.25rem]">
          <div>
            <p className="eyebrow-gold">Related capabilities</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link to="/capabilities/succession-planning" className="inline-flex items-center gap-1 underline decoration-border underline-offset-4 hover:decoration-foreground">Succession Planning</Link>
              <Link to="/capabilities/executive-coaching" className="inline-flex items-center gap-1 underline decoration-border underline-offset-4 hover:decoration-foreground">Executive Coaching</Link>
              <Link to="/capabilities/corporate-training" className="inline-flex items-center gap-1 underline decoration-border underline-offset-4 hover:decoration-foreground">Corporate Training</Link>
            </div>
          </div>
          <ButtonLink to="/employers">Talk to our L&amp;D team</ButtonLink>
        </div>
      </PlatedSection>    <MediaTitleGrid eyebrow="Related" title="From the firm" items={[{ category: "Search", title: "Executive search", image: "/images/photos/exec-team-meeting.jpg", alt: "S", href: { label: "Open", to: "/capabilities/executive-search" } }, { category: "HR", title: "HR solutions", image: "/images/photos/strategy-session.jpg", alt: "H", href: { label: "Open", to: "/hr-solutions" } }, { category: "Sectors", title: "Sectors", image: "/images/photos/civic-building.jpg", alt: "Sec", href: { label: "Open", to: "/sectors" } }]} />
<TalentCommunityBand />
    </Layout>
  );
}
