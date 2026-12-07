import { WorkAreaCards, ThinPromoSplit } from "@/components/site/institutional-panels";

import { createFileRoute, Link } from "@tanstack/react-router";
import { TwoPaths } from "@/components/site/editorials";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink, CheckList } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { studio } from "@/lib/studio";
import {
  WaveSection,
  ArchStatement,
  QuotePanel,
} from "@/components/site/firm-chrome";
import {
  DisciplineGrid,
  SplitFeature,
} from "@/components/site/frameworks";
import { ExecutivePass } from "@/components/site/executive";
import {
  InsightIndex,
  RelatedLedger,
  TwoColEditorial,
} from "@/components/site/editorial";
import {
  ValueFlow,
  SeatTable,
  DarkFolio,
  FeaturedInsightsBanner,
} from "@/components/site/institution";
import { HowWeWorkBand } from "@/components/site/sector-magazine";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/management-consultancy")({
  component: ManagementConsultancy,
  head: () => ({
    meta: [
      { title: "Management Consultancy Dubai | Strategy & Ops" },
      {
        name: "description",
        content:
          "Partner-led management consultancy for UAE and GCC businesses: diagnostic scorecards, operating-model redesign, governance cadence and sector benchmarking.",
      },
      { property: "og:title", content: "Management Consultancy | H-Hunters" },
      {
        property: "og:description",
        content:
          "Diagnostic-led strategy and operating-model consultancy delivered by partner-grade consultants across the UAE and GCC.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.execBoardroomSenior },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.execBoardroomSenior },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/management-consultancy" }],
  }),
});

const scorecard = [
  { area: "Strategic clarity", score: 62, note: "Three-year plan exists but is not cascaded below C-suite" },
  { area: "Operating model", score: 48, note: "Decision rights unclear across two or more functions" },
  { area: "Cost discipline", score: 55, note: "No standing cost baseline reviewed quarterly" },
  { area: "Governance cadence", score: 40, note: "Board pack produced ad hoc, not on a fixed calendar" },
  { area: "Leadership bench", score: 58, note: "Fewer than two ready successors per critical role" },
];

const phases = [
  { week: "Weeks 1–4", title: "Diagnostic", body: "Document review, 15–25 stakeholder interviews, financial and structural baseline, scorecard delivered to the board." },
  { week: "Weeks 5–12", title: "Blueprint design", body: "Target operating model, org chart, KPI architecture and cost register drafted and stress-tested with function heads." },
  { week: "Weeks 13–24", title: "Implementation", body: "Phased rollout with named internal owners; consultants embed one to two days a week rather than running the programme themselves." },
  { week: "Weeks 25–52", title: "Governance handover", body: "Monthly governance cadence installed, reporting templates in use unsupervised, 12-month review scheduled." },
];

const governance = [
  { cadence: "Weekly", forum: "Delivery stand-up", owner: "Programme sponsor + lead consultant", output: "Risk log, blockers, decisions needed" },
  { cadence: "Monthly", forum: "Steering committee", owner: "CEO / MD + partner", output: "KPI pack, budget-to-actual, milestone status" },
  { cadence: "Quarterly", forum: "Board review", owner: "Board / owners", output: "Strategic plan progress, cost baseline movement" },
  { cadence: "Annually", forum: "Strategy refresh", owner: "Board + leadership team", output: "Revised three-year plan and resourcing" },
];

const sectors = [
  { sector: "Real estate & property management", note: "Portfolio structure, brokerage productivity, PM operating model" },
  { sector: "Hospitality & F&B groups", note: "Multi-outlet governance, cost-of-goods discipline, GM scorecards" },
  { sector: "Family businesses & holding groups", note: "Governance separation between family and executive management" },
  { sector: "Professional & financial services", note: "Fee-earner productivity, partner economics, service-line structure" },
  { sector: "Trading & distribution", note: "Warehouse-to-sales operating model, margin leakage review" },
];

const deliverables = [
  "Board-ready diagnostic scorecard with narrative findings",
  "Target operating model document with RACI by function",
  "Revised organisation chart with role mandates and spans of control",
  "KPI framework cascaded from board objective to individual scorecard",
  "Cost baseline and prioritised savings register with owners",
  "Governance calendar and reporting-pack templates",
  "12-month post-delivery review schedule",
];

function ScoreBar({ value }: { value: number }) {
  return (
    <div className="h-2 w-full bg-border">
      <div className="h-2 bg-foreground" style={{ width: `${value}%` }} />
    </div>
  );
}

function ManagementConsultancy() {
  return (
    <Layout>
      <PageHero
        eyebrow="Management Consultancy"
        title="Institutional-grade advice, delivered like a build programme."
        intro="We diagnose with a scored framework, design a target operating model with your function heads, and install a governance cadence that survives after we leave. Every mandate in the UAE is led by a partner, not handed to a graduate team."
        image={photos.mmExecB}
        imageAlt="Partner-led diagnostic with a client leadership team"
        breadcrumbs={[{ label: "Management Consultancy" }]}
        actions={
          <>
            <ButtonLink to="/contact" invert>Request a diagnostic scorecard</ButtonLink>
            <ButtonLink to="/consultancy" variant="outline" invert>All consultancy services</ButtonLink>
          </>
        }
      />
      <PlatedSection className="border-b border-border" seed="management-consultancy.tsx:0" variant={0}>
        <div className="mx-auto max-w-6xl px-5 py-12">
          <dl className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              { v: "4 wks", l: "Diagnostic window" },
              { v: "Partner", l: "Led on every mandate" },
              { v: "52 wks", l: "Full engagement arc" },
              { v: "GCC", l: "Regional coverage" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-3xl font-bold sm:text-4xl">{s.v}</dt>
                <dd className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PlatedSection>

      {/* Diagnostic scorecard */}
{/* Diagnostic scorecard */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="management-consultancy.tsx:1" variant={1}>
        <p className="eyebrow-gold">Diagnostic scorecard</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">A sample scorecard from a recent mandate.</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <p className="mt-6 max-w-2xl text-muted-foreground">
          Every diagnostic produces a scored baseline across five areas, out of 100. Illustrative
          scores below are drawn from an anonymised mid-market trading group in Dubai.
        </p>
        <div className="mt-12 space-y-6">
          {scorecard.map((s) => (
            <div key={s.area} className="grid gap-3 sm:grid-cols-[220px_1fr_60px] sm:items-center sm:gap-6">
              <span className="text-sm font-semibold">{s.area}</span>
              <ScoreBar value={s.score} />
              <span className="font-display text-lg font-bold text-right sm:text-left">{s.score}</span>
              <p className="text-xs text-muted-foreground sm:col-start-2 sm:col-span-2">{s.note}</p>
            </div>
          ))}
        </div>
      </PlatedSection>

      <TwoPaths
        eyebrow="Two ways to professionalise"
        title="Most management layers are assembled. Few are engineered."
        left={{
          caption: "The default path",
          label: "Assembled by accident",
          points: [
            "Roles created reactively as the business grows",
            "Policy written after the incident, not before",
            "Decisions concentrated in the founder's inbox",
            "A structure that cannot survive the next hire or exit",
          ],
        }}
        right={{
          caption: "The engineered path",
          label: "Designed on purpose",
          points: [
            "An operating model your board can fund and measure",
            "Policy architecture that scales with headcount",
            "Decision rights mapped to named, accountable owners",
            "A management layer that outlives any single leader",
          ],
        }}
      />

      <ValueFlow
        kicker="Engagement arc"
        title="Four phases across a 12-month arc."
        steps={phases.map((p) => ({ tag: p.week, title: p.title, body: p.body }))}
      />

      {/* Advisory practices — the breadth of the consultancy */}
      <DisciplineGrid
        eyebrow="Advisory practices"
        title="Where management consultancy actually engages."
        body="Sector-neutral discipline, applied across the practices that decide whether a strategy is executed or merely written."
        items={[
          { label: "People strategy", body: "Connecting the workforce plan to the commercial plan the board can fund." },
          { label: "Workforce planning", body: "Right roles, right numbers, right cost — sequenced against growth." },
          { label: "Organisational development", body: "Structure, capability and culture built around the work to be done." },
          { label: "Transformation & change", body: "Sequenced programmes that land, with owners, dates and adoption." },
          { label: "Leadership advisory", body: "Governance, decision rights and the leadership bench behind delivery." },
          { label: "Talent strategy", body: "How the organisation attracts, develops and retains critical talent." },
        ]}
      />

      <SeatTable
        kicker="Operating-model blueprint"
        title="How decision rights sit once the redesign is live."
        body="The blueprint names, for every recurring decision, who proposes, who approves and who is only informed — so the same call is not made twice in two rooms."
        rows={[
          { seat: "Governs", who: "Board / Owners", line: "Sets strategic plan, approves capital, reviews quarterly scorecard." },
          { seat: "Directs", who: "Executive committee", line: "Owns the operating model, cross-functional trade-offs, monthly steering cadence." },
          { seat: "Delivers", who: "Function heads", line: "Own department KPIs, weekly delivery stand-ups, cost-baseline movement." },
        ]}
      />

      {/* Cost baseline data bars */}
      <PlatedSection className="border-y border-border bg-secondary" seed="management-consultancy.tsx:2" variant={2}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <p className="eyebrow-gold">Cost baseline</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Where margin typically leaks.</h2>
          <span className="rule-gold mt-6" aria-hidden />
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {[
              { l: "Duplicated software licences", v: 18 },
              { l: "Manual reconciliation labour", v: 26 },
              { l: "Vendor rate drift vs. contract", v: 14 },
              { l: "Idle or under-used premises", v: 22 },
              { l: "Unbilled or delayed recoverables", v: 31 },
              { l: "Excess management layers", v: 9 },
            ].map((c) => (
              <div key={c.l}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium">{c.l}</span>
                  <span className="font-display text-xl font-bold">{c.v}%</span>
                </div>
                <div className="mt-2 h-2 w-full bg-border">
                  <div className="h-2 bg-foreground" style={{ width: `${c.v * 2.4}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-muted-foreground">Illustrative share of identified savings by category across recent GCC mandates.</p>
        </div>
      </PlatedSection>

      {/* Transformation lens — a positioning matrix */}

      {/* Strategy workshop imagery */}
      <SplitFeature
        eyebrow="How the work happens"
        title="The hard thinking is done with your team, not for them."
        body="We facilitate the trade-offs on the wall rather than emailing a deck. The people who own the numbers help build the model — which is why it survives after we leave."
        flip
        points={[
          "Working sessions with the leaders who own delivery",
          "Decisions documented, with a proposer, approver and owner",
          "One named partner in the room throughout the mandate",
          "Handover only once the cadence runs without us",
        ]}
        image={photos.strategyWhiteboard2}
        imageAlt="Consultants working through strategy on a glass board"
      />

      {/* Governance cadence table */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="management-consultancy.tsx:3" variant={3}>
        <p className="eyebrow-gold">Governance cadence</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">The reporting rhythm we install.</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-[0.16em] text-muted-foreground">
                <th className="py-3 pr-4">Cadence</th>
                <th className="py-3 pr-4">Forum</th>
                <th className="py-3 pr-4">Owner</th>
                <th className="py-3">Output</th>
              </tr>
            </thead>
            <tbody>
              {governance.map((g) => (
                <tr key={g.cadence} className="border-b border-border">
                  <td className="py-4 pr-4 font-semibold">{g.cadence}</td>
                  <td className="py-4 pr-4">{g.forum}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{g.owner}</td>
                  <td className="py-4 text-muted-foreground">{g.output}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PlatedSection>

      {/* Partner-led delivery model + image */}
      <section className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 sm:py-24 lg:grid-cols-2 lg:items-center">
          <img decoding="async"
            src={photos.twoFounders}
            alt="Partner-led consulting team reviewing findings with a client leadership team"
            loading="lazy"
            className="h-full max-h-[420px] w-full object-cover"
          />
          <div>
            <p className="eyebrow-gold">Delivery model</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Partner-led, not partner-branded.</h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 leading-relaxed text-muted-foreground">
              The partner who scopes the diagnostic sits in the room through implementation —
              typically one to two days per week — supported by two to three consultants who
              have held operating roles in the sector, not analysts fresh from a case-study
              deck. We do not resell hours; the engagement ends when the governance cadence
              runs without us.
            </p>
          </div>
        </div>
      </section>

{/* Sector experience matrix */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="management-consultancy.tsx:4" variant={4}>
        <p className="eyebrow-gold">Sector experience</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Where our consultants have run operations.</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <div className="mt-12 divide-y divide-border border-y border-border">
          {sectors.map((s) => (
            <div key={s.sector} className="grid gap-2 py-5 sm:grid-cols-[280px_1fr] sm:gap-8">
              <span className="font-semibold">{s.sector}</span>
              <span className="text-sm text-muted-foreground">{s.note}</span>
            </div>
          ))}
        </div>
      </PlatedSection>

      {/* Sample deliverables index */}
      <PlatedSection className="border-y border-border bg-secondary" seed="management-consultancy.tsx:5" variant={5}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="eyebrow-gold">Deliverables index</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">What lands in your inbox.</h2>
              <span className="rule-gold mt-6" aria-hidden />
              <p className="mt-6 text-sm text-muted-foreground">
                No open-ended retainers. Each mandate produces a fixed set of documents your
                management team keeps using long after we've left the building.
              </p>
            </div>
            <CheckList items={deliverables} />
          </div>
        </div>
      </PlatedSection>

{/* Bespoke closing: enquiry ledger, no shared CtaBand */}
<ExecutivePass id="management-consultancy" includeModel={false} covered={["process"]} />

      <section className="surface-ink-gradient">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="eyebrow-invert">Next steps</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-ink-foreground sm:text-4xl">
                Tell us the symptom. We'll scope the diagnostic that finds the cause.
              </h2>
              <span className="rule-gold mt-6" aria-hidden />
              <div className="mt-10 flex flex-wrap gap-4">
                <ButtonLink to="/contact" invert>Request a diagnostic scorecard</ButtonLink>
                <ButtonLink to="/employers" variant="outline" invert>Hire leadership talent</ButtonLink>
              </div>
            </div>
            <ul className="space-y-4 border-t border-ink-muted/25 pt-6 text-sm text-ink-muted">
              <li>
                <Link to="/capabilities/executive-search" className="text-ink-foreground hover:text-gold">
                  Executive search →
                </Link>{" "}
                for the leadership hires your new structure requires.
              </li>
              <li>
                <Link to="/brand-development" className="text-ink-foreground hover:text-gold">
                  Brand development →
                </Link>{" "}
                once positioning needs to reflect the new strategy.
              </li>
              <li>
                <Link to="/digital-transformation" className="text-ink-foreground hover:text-gold">
                  Digital transformation →
                </Link>{" "}
                to modernise the systems behind the redesigned operating model.
              </li>
            </ul>
          </div>
        </div>
      </section>          <FeaturedInsightsBanner />
    <WorkAreaCards items={[{ label: "Search", href: { label: "Search", to: "/capabilities/executive-search" } }, { label: "HR", href: { label: "HR", to: "/hr-solutions" } }, { label: "Real estate", href: { label: "RE", to: "/real-estate" } }, { label: "Domestic", href: { label: "Domestic", to: "/domestic-staffing" } }]} />
<ThinPromoSplit kicker="Practice" title="Management Consultancy" body="Institutional process with named accountability." href={{ label: "Contact", to: "/contact" }} image="/images/photos/strategy-session.jpg" imageAlt="Management Consultancy" />
    </Layout>
  );
}
