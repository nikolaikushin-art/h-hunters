import { KitMark } from "@/components/site/editorial-kit";
import { FeatureSplitRows, ReadyToTalk } from "@/components/site/institutional-panels";
import { OpeningSequence } from "@/components/site/opening-kit";

import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Breadcrumbs, ButtonLink } from "@/components/site/ui";
import { studio } from "@/lib/studio";
import { ExecutivePass } from "@/components/site/executive";
import { AskRegister } from "@/components/site/publication";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/organisational-design")({
  component: OrganisationalDesign,
  head: () => ({
    meta: [
      { title: "Organisational Design | Structure & Span | H-Hunters" },
      {
        name: "description",
        content:
          "Structure reviews, span-of-control analysis, job levelling and restructure delivery aligned to UAE Labour Law for growing GCC businesses.",
      },
      { property: "og:title", content: "Organisational Design | H-Hunters" },
      {
        property: "og:description",
        content: "Structure that matches the work, not the org chart you inherited — mapped, levelled and delivered across mainland and free-zone entities.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: studio.orgFloor },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: studio.orgFloor },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/organisational-design" }],
  }),
});

const before = [
  { role: "Regional Director", reports: 1, note: "One direct report — a layer that exists to manage a person, not a function" },
  { role: "Operations Manager", reports: 19, note: "Nineteen direct reports across three sites" },
  { role: "Team Lead (x4)", reports: 3, note: "Overlapping mandates, no clear decision boundary between leads" },
];

const after = [
  { role: "Regional Director", reports: 4, note: "Four functional heads reporting directly, layer removed" },
  { role: "Operations Manager", reports: 7, note: "Split into two operations manager roles, span rebalanced to target" },
  { role: "Team Lead (x4)", reports: 6, note: "Mandates redrawn against site, not historical accident" },
];

const spanTable = [
  { family: "Executive / C-suite", target: "1:5", note: "Fewer, higher-stakes decisions per report" },
  { family: "Senior management", target: "1:6", note: "Balances coaching load with decision throughput" },
  { family: "Line management (operational)", target: "1:8–1:10", note: "Appropriate for standardised, supervised work" },
  { family: "Line management (specialist)", target: "1:5–1:7", note: "Lower span where technical coaching is frequent" },
  { family: "Individual contributor teams", target: "1:12+", note: "Self-directed teams with clear SOPs" },
];

function OrganisationalDesign() {
  return (
    <Layout>
      {/* Split hero */}
      <section className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-16 sm:py-24 lg:px-16">
          <Breadcrumbs items={[{ label: "Capabilities", to: "/consultancy" }, { label: "Organisational Design" }]} />
          <p className="eyebrow-gold mt-8">HR Solutions · Structure</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.05] sm:text-5xl">
            Structure that matches the work, not the org chart you inherited.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Structure reviews, span-of-control analysis, role architecture, job levelling and restructure delivery
            for growing GCC businesses — legally sequenced for UAE and free-zone consultation requirements.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink to="/contact">Request a structure diagnostic</ButtonLink>
          </div>
        </div>
        <div className="relative min-h-[320px]">
          <img loading="lazy" decoding="async"
            src={studio.orgFloor}
            alt="Team gathered around a wall of process diagrams"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </section>
      <OpeningSequence />


      {/* Intro stat strip */}
      <PlatedSection className="border-y border-border" seed="capabilities.organisational-design.tsx:0" variant={0}>
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-10 sm:grid-cols-4">
          {[
            { v: "9", l: "Job levels in default architecture" },
            { v: "1:7", l: "Typical target span of control" },
            { v: "30%", l: "Duplicate activity commonly found" },
            { v: "0", l: "Structures copied from a template" },
          ].map((s) => (
            <div key={s.l}>
              <p className="font-display text-3xl font-bold">{s.v}</p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </PlatedSection>

      {/* Before/after org diagram comparison */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-16 sm:py-24" seed="capabilities.organisational-design.tsx:1" variant={1}>
        <p className="eyebrow-gold">Diagram</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
          Before and after: a regional operations restructure.
        </h2>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
          A composite, anonymised illustration from a recent GCC logistics restructure. The chart shrank by one
          layer; nothing else about headcount changed on day one.
        </p>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="border border-border p-6 rounded-[1.25rem]">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Before</p>
            <div className="mt-4 space-y-4">
              {before.map((b) => (
                <div key={b.role} className="border-l-2 border-border pl-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{b.role}</span>
                    <span className="text-sm text-muted-foreground">{b.reports} reports</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{b.note}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-border bg-secondary p-6 rounded-[1.25rem]">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">After</p>
            <div className="mt-4 space-y-4">
              {after.map((a) => (
                <div key={a.role} className="border-l-2 border-foreground pl-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{a.role}</span>
                    <span className="text-sm text-muted-foreground">{a.reports} reports</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{a.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PlatedSection>

      {/* Span of control table */}
      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.organisational-design.tsx:2" variant={2}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <p className="eyebrow-gold">Reference</p>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Span-of-control targets by role family</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  <th className="py-3 pr-4 font-medium">Role family</th>
                  <th className="py-3 pr-4 font-medium">Target span</th>
                  <th className="py-3 font-medium">Rationale</th>
                </tr>
              </thead>
              <tbody>
                {spanTable.map((s) => (
                  <tr key={s.family} className="border-b border-border">
                    <td className="py-4 pr-4 font-semibold">{s.family}</td>
                    <td className="py-4 pr-4 text-muted-foreground">{s.target}</td>
                    <td className="py-4 text-muted-foreground">{s.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PlatedSection>

      {/* What we deliver — icon triad */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-16 sm:py-24" seed="capabilities.organisational-design.tsx:3" variant={3}>
        <p className="eyebrow-gold">Scope</p>
        <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">What organisational design covers</h2>
        <ol className="mt-12">
          {[
            { title: "Structure diagnostic", body: "Layer count, span of control, duplicated activity and decision bottlenecks mapped against your current chart." },
            { title: "Role architecture & levelling", body: "A consistent job family, level and title framework supporting defensible pay benchmarking." },
            { title: "Accountability mapping", body: "RACI at the decision level, so escalation stops being a matter of who is loudest." },
          ].map((x, i) => (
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

      {/* Process rail */}
      <PlatedSection className="border-y border-border" seed="capabilities.organisational-design.tsx:4" variant={4}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <p className="eyebrow-gold">Process</p>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">How a restructure is delivered</h2>
          <div className="mt-10 grid gap-0 sm:grid-cols-4">
            {[
              { step: "01", title: "Map the work", body: "Activity analysis across teams to establish what is actually done, by whom." },
              { step: "02", title: "Test the structure", body: "Spans, layers and decision rights measured against the workflow." },
              { step: "03", title: "Model options", body: "Two or three structural options with cost, risk and capability set side by side." },
              { step: "04", title: "Deliver the change", body: "Consultation, manager scripts and legal sequencing under UAE and free-zone rules." },
            ].map((p, idx) => (
              <div key={p.step} className={`p-6 ${idx > 0 ? "border-t sm:border-t-0 sm:border-l" : ""} border-border`}>
                <span className="font-display text-3xl font-bold text-muted-foreground">{p.step}</span>
                <h3 className="mt-3 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      {/* Legal sequencing note */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <img decoding="async"
            src={studio.recLeadership}
            alt="Colleagues talking while walking through an office corridor"
            loading="lazy"
            className="h-80 w-full object-cover"
          />
          <div>
            <p className="eyebrow-gold">Compliance</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Restructures fail on communication, not logic.
            </h2>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li>— Mainland restructures sequenced against MOHRE notice and contract-variation rules</li>
              <li>— Free-zone role changes checked against the authority's own labour-card and quota mechanics (JAFZA, DMCC, DAFZA)</li>
              <li>— End-of-service gratuity recalculated for every affected employee before any announcement</li>
              <li>— DIFC/ADGM entities handled under their own employment regulations, not the mainland template</li>
              <li>— Redeployment offered ahead of redundancy wherever a genuine alternative role exists</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.organisational-design.tsx:5" variant={5}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <p className="eyebrow-gold">Outcomes</p>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">What changes</h2>
          <div className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {[
              "Fewer layers between decision and delivery",
              "Titles and levels that mean the same thing everywhere",
              "Duplicated activity removed rather than redistributed",
              "A defensible basis for pay benchmarking",
              "Restructures delivered without regrettable attrition",
            ].map((o) => (
              <p key={o} className="text-sm text-muted-foreground">— {o}</p>
            ))}
          </div>
        </div>
      </PlatedSection>

      <AskRegister
        title="Questions the structure review usually surfaces."
        items={[
          { q: "Will this mean redundancies?", a: "Sometimes, but not always. Many reviews end in redeployment, re-levelling and rebalanced spans rather than headcount reduction." },
          { q: "How do you handle consultation legally?", a: "We sequence the process against UAE and free-zone requirements and prepare documentation before anything is announced." },
          { q: "Can you level roles for pay benchmarking?", a: "Yes — job levelling is usually the foundation of any credible remuneration review." },
        ]}
      />

      {/* Closing — dark quote and link band */}
      <ExecutivePass id="organisational-design" />

      <PlatedSection className="surface-ink-gradient" seed="capabilities.organisational-design.tsx:6" variant={6}>
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:py-24">
          <p className="font-display text-2xl leading-snug text-ink-foreground sm:text-3xl">
            "The chart shrank by two layers and the arguing stopped almost immediately."
          </p>
          <p className="mt-4 text-sm text-ink-muted">Chief Operating Officer, GCC logistics business</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/contact" invert>Redraw the structure</ButtonLink>
            <Link to="/capabilities/hr-strategy-advisory" className="inline-flex items-center gap-2 text-sm text-ink-foreground hover:text-gold">
              HR Strategy & Advisory
            </Link>
            <Link to="/capabilities/workforce-planning" className="inline-flex items-center gap-2 text-sm text-ink-foreground hover:text-gold">
              Workforce Planning
            </Link>
          </div>
        </div>
      </PlatedSection>    <FeatureSplitRows eyebrow="Organisational Design" title="How we engage" items={[{ category: "01", title: "Brief", body: "Scope before approach.", image: "/images/photos/strategy-session.jpg", alt: "Brief", href: { label: "Contact", to: "/contact" } }, { category: "02", title: "Evidence", body: "Shortlist the room can fund.", image: "/images/photos/exec-team-meeting.jpg", alt: "Evidence", href: { label: "Contact", to: "/contact" } }, { category: "03", title: "Handover", body: "Support that sticks.", image: "/images/photos/workshop-wall.jpg", alt: "Handover", href: { label: "Contact", to: "/contact" } }]} />
<ReadyToTalk />
    </Layout>
  );
}
