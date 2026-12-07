import { KitMark } from "@/components/site/editorial-kit";
import { PortraitCardGrid, TalentCommunityBand } from "@/components/site/institutional-panels";

import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { ArchStatement, QuotePanel } from "@/components/site/firm-chrome";
import {
  ContentsRail,
  SplitFeature,
  VerticalTimeline,
} from "@/components/site/frameworks";
import { sourcingCategories, geographicRegions } from "@/lib/recruitment";
import { ExecutivePass } from "@/components/site/executive";
import { HumanSlot } from "@/components/site/human";
import { AskRegister } from "@/components/site/publication";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/executive-search")({
  component: ExecutiveSearch,
  head: () => ({
    meta: [
      { title: "Executive Search | Retained C-Suite Mandates | H-Hunters" },
      {
        name: "description",
        content:
          "Confidential, retained executive search for board and C-suite mandates across the UAE and GCC — market mapping, assessment scorecards and a twelve-month guarantee.",
      },
      { property: "og:title", content: "Executive Search | H-Hunters" },
      {
        property: "og:description",
        content:
          "Retained search run by a single named partner: full market mapping, confidential approach, scorecarded assessment.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.recInterviewLight },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.recInterviewLight },
    ],
    links: [
      { rel: "canonical", href: "https://www.h-hunters.ae/capabilities/executive-search" },
    ],
  }),
});

const mandateSteps = [
  { code: "M-01", title: "Board briefing", detail: "Confidential session with the appointing committee to fix remit, reporting line, success measures and the three deal-breakers.", owner: "Managing Partner" },
  { code: "M-02", title: "Success profile", detail: "A written specification the board signs off before a single approach is made — cultural fit criteria included, not implied.", owner: "Lead Consultant" },
  { code: "M-03", title: "Market map", detail: "Every credible leader across the defined market named, sourced and rated on movement likelihood.", owner: "Research Team" },
  { code: "M-04", title: "Confidential approach", detail: "Direct outreach by the lead consultant. No advertised role, no researcher script, no name shared without consent.", owner: "Lead Consultant" },
  { code: "M-05", title: "Scorecarded assessment", detail: "Structured interviews and psychometrics scored against the agreed criteria — see the scorecard below.", owner: "Assessment Panel" },
  { code: "M-06", title: "Off-list referencing", detail: "References taken from people not supplied by the candidate, plus qualification and reputational checks.", owner: "Due Diligence" },
  { code: "M-07", title: "Offer & onboarding", detail: "Negotiation, resignation support and a structured first-hundred-days plan handed to the new appointee.", owner: "Managing Partner" },
];

const scorecard = [
  { criterion: "Strategic capability", weight: "25%", method: "Case-based interview, board-level scenario" },
  { criterion: "Track record of delivery", weight: "20%", method: "Verified outcomes, off-list references" },
  { criterion: "Stakeholder management", weight: "20%", method: "360-style referencing, panel interview" },
  { criterion: "Cultural and governance fit", weight: "15%", method: "Structured values interview" },
  { criterion: "Commercial acumen", weight: "10%", method: "Financial literacy assessment" },
  { criterion: "Regional/GCC market fluency", weight: "10%", method: "Market-specific interview module" },
];

const marketSegments = [
  { sector: "Financial Services & Family Office", roles: "CEO, CFO, CIO, Head of Investments", depth: 92 },
  { sector: "Real Estate & Development", roles: "Managing Director, Development Director", depth: 88 },
  { sector: "Hospitality Groups", roles: "COO, Regional VP Operations, GM", depth: 85 },
  { sector: "Retail & Consumer", roles: "CEO, Commercial Director", depth: 74 },
  { sector: "Technology & Digital", roles: "CTO, CPO, VP Engineering", depth: 69 },
  { sector: "Industrial & Logistics", roles: "CEO, Supply Chain Director", depth: 71 },
];

function ExecutiveSearch() {
  return (
    <Layout>
      <PageHero
        eyebrow="Talent Acquisition — Confidential Mandate"
        title="Executive search, run like a research programme."
        intro="Retained, exclusive mandates for board, C-suite and business-critical leadership appointments across the UAE and GCC. One partner. Full market coverage. Nothing advertised."
        image={photos.recInterviewLight}
        imageAlt="Consultant reviewing a leadership candidate file before the panel"
        breadcrumbs={[{ label: "Capabilities", to: "/services" }, { label: "Executive Search" }]}
      />
      <PlatedSection className="surface-ink border-b border-ink-muted/15" seed="capabilities.executive-search.tsx:0" variant={0}>
        <div className="mx-auto max-w-6xl px-5 py-12">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {[
              { v: "100%", l: "Of the relevant market mapped" },
              { v: "8–12wk", l: "Brief to signed offer" },
              { v: "4–6", l: "Finalists presented" },
              { v: "12mo", l: "Guarantee on every placement" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-4xl font-bold text-ink-foreground">{s.v}</dt>
                <dd className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-ink-muted">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PlatedSection>

      {/* Chapter index */}
      <ContentsRail
        items={[
          "Confidential mandate protocol",
          "Leadership landscape",
          "Market mapping",
          "Assessment scorecard",
          "The engagement relationship",
          "Guarantee",
        ]}
      />

      

      {/* Confidential mandate protocol */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-14 sm:py-16" seed="capabilities.executive-search.tsx:1" variant={1}>
        <p className="eyebrow-gold">Protocol</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">
          The confidential mandate protocol.
        </h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Many of our searches replace an incumbent still in post. Nothing about the mandate
          — the client name, the seat, or the fact a search is underway — is disclosed
          without written authorisation. Every stage below is logged and time-stamped.
        </p>
        <div className="mt-14 divide-y divide-border border-y border-border">
          {mandateSteps.map((m) => (
            <div key={m.code} className="grid gap-3 py-6 sm:grid-cols-[100px_1fr_180px] sm:items-start sm:gap-8">
              <span className="font-display text-sm font-bold text-gold-deep">{m.code}</span>
              <div>
                <h3 className="text-lg font-semibold">{m.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{m.detail}</p>
              </div>
              <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground sm:text-right">{m.owner}</span>
            </div>
          ))}
        </div>
      </PlatedSection>

      {/* Leadership landscape — architectural/executive imagery */}
      <SplitFeature
        eyebrow="Leadership landscape"
        title="We read the leadership market before we read a CV."
        body="Before a mandate opens we build a picture of the leadership landscape — who runs the comparable businesses, how their teams are structured, where succession is fragile and which leaders are genuinely open to a considered move. That intelligence is the difference between a shortlist of the available and a shortlist of the right."
        points={[
          "A named, rated view of every credible leader in the market",
          "Succession and stability signals across comparable organisations",
          "Compensation and mobility intelligence, gathered discreetly",
          "A confidential approach that never exposes the mandate",
        ]}
        image={photos.recInterviewPanel}
        imageAlt="Executive recruiter and appointing panel confirming a leadership appointment"
      />

      {/* Market-mapping visual */}
      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.executive-search.tsx:2" variant={2}>
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
          <p className="eyebrow-gold">Research methodology</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">
            We map the market before we approach anyone.
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            Depth of coverage by sector, based on completed mandates over the last three years.
            A bar below 60% means we tell you honestly that a mandate would need a longer
            research phase.
          </p>
          <div className="mt-12 space-y-5">
            {marketSegments.map((m) => (
              <div key={m.sector} className="grid items-center gap-2 sm:grid-cols-[220px_1fr_60px] sm:gap-6">
                <div>
                  <p className="text-sm font-semibold">{m.sector}</p>
                  <p className="text-xs text-muted-foreground">{m.roles}</p>
                </div>
                <div className="h-2.5 w-full bg-border">
                  <div className="h-2.5 bg-foreground" style={{ width: `${m.depth}%` }} aria-hidden />
                </div>
                <span className="text-right text-sm font-semibold">{m.depth}%</span>
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      {/* Assessment scorecard */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-14 sm:py-16" seed="capabilities.executive-search.tsx:3" variant={3}>
        <p className="eyebrow-gold">Governance</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">
          Every finalist is scored against the same criteria.
        </h2>
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <th className="py-3 pr-4">Criterion</th>
                <th className="py-3 pr-4">Weighting</th>
                <th className="py-3">Assessment method</th>
              </tr>
            </thead>
            <tbody>
              {scorecard.map((row) => (
                <tr key={row.criterion} className="border-b border-border">
                  <td className="py-4 pr-4 font-semibold">{row.criterion}</td>
                  <td className="py-4 pr-4 font-display text-lg font-bold text-gold-deep">{row.weight}</td>
                  <td className="py-4 text-muted-foreground">{row.method}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PlatedSection>



      {/* Why retained, not contingency — margin callout */}
      <section className="border-y border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:py-16 lg:grid-cols-[1fr_320px]">
          <div>
            <p className="eyebrow-gold">The retained case</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Contingency search cannot map a market.</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              A contingent recruiter is paid only on success, which rationally pushes towards
              speed and available candidates rather than the right one. Retained search buys
              research time — and research time is the entire value of the exercise. We take
              one client per mandate, in one function, so there is never a second firm
              marketing your seat to the same shortlist.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {[
                "The best leaders are employed, performing, and on no database",
                "Full coverage of a market takes dedicated weeks, not days",
                "Confidential replacement searches cannot be advertised",
                "Exclusivity means one process, one shortlist, no bidding war",
              ].map((i) => (
                <li key={i} className="border-l-2 border-gold-deep pl-4 text-muted-foreground">{i}</li>
              ))}
            </ul>
          </div>
          <aside className="border border-border bg-secondary p-8 rounded-[1.25rem]">
            <p className="font-display text-lg leading-snug">
              “They presented four people, three of whom we would have hired. We had never
              seen a shortlist like it.”
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Chairman, family-owned investment group
            </p>
          </aside>
        </div>
      </section>

      {/* Guarantee terms */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
        <p className="eyebrow-gold">Guarantee</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">Twelve months, in writing.</h2>
        <ol className="mt-12">
          {[
            { t: "Coverage", b: "If the appointed leader resigns or is exited for performance within twelve months, we repeat the mandate at no additional professional fee." },
            { t: "Exclusions", b: "The guarantee does not cover redundancy, restructuring, or a materially changed remit issued after appointment." },
            { t: "Renewal search", b: "A renewal search reuses the original market map and success profile, so it moves faster than the first mandate." },
          ].map((g, i) => (
            <li
              key={g.t}
              className="grid gap-4 border-t border-border py-7 last:border-b sm:grid-cols-[4.5rem_18rem_1fr] sm:items-baseline"
            >
              <span className="font-display text-xl text-burgundy"><KitMark /></span>
              <h3 className="font-sans text-base font-semibold">{g.t}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{g.b}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Full engagement lifecycle including the post-appointment relationship */}
      <VerticalTimeline
        eyebrow="The relationship"
        title="A search is the beginning, not the end, of the engagement."
        body="A leadership appointment either compounds or corrects over its first year. We stay involved through the moments that decide which."
        milestones={[
          { code: "01", title: "Board briefing & success profile", body: "Remit, reporting line, success measures and deal-breakers, agreed in writing before any approach." },
          { code: "02", title: "Market map & confidential approach", body: "The full market named and rated; direct, discreet outreach by the lead consultant." },
          { code: "03", title: "Assessment & shortlist", body: "Scorecarded interviews, psychometrics and off-list referencing distilled to four to six finalists." },
          { code: "04", title: "Offer & mobilisation", body: "Negotiation, resignation support, relocation and visa guidance through to a signed acceptance." },
          { code: "05", title: "First hundred days", body: "A structured onboarding plan handed to the appointee, with check-ins against it." },
          { code: "06", title: "Post-appointment review", body: "Twelve-month contact with both client and appointee, and a written guarantee behind the placement." },
        ]}
      />

      {/* Architectural statement */}
      <ArchStatement
        image={photos.recOfferSigning}
        alt="Leadership appointment being confirmed across the table"
        eyebrow="Executive Search · The cost of getting it wrong"
        title="One appointment can reset a decade — or cost one."
        body="Search rigour costs a fraction of a leadership mistake corrected two years too late."
      />

      <AskRegister
        invert
        kicker="Questions boards ask"
        title="Before you brief a search."
        items={[
          { q: "How long does a search take?", a: "Typically eight to twelve weeks from board briefing to signed offer, depending on market depth and committee diary availability." },
          { q: "Do you search outside the GCC?", a: "Yes — a large proportion of our mandates relocate leaders into the UAE from Europe, Asia and North America, including golden visa and family sponsorship guidance." },
          { q: "What if the mandate is confidential from our own board?", a: "We can run a restricted-circulation process with a single point of contact and no written materials circulated beyond that person." },
          { q: "How is the fee structured?", a: "A retainer in three instalments — on engagement, shortlist presentation and appointment — set as a percentage of first-year total compensation." },
        ]}
      />

      {/* Dark quote-and-link footer band */}
      <ExecutivePass id="executive-search" includeOpen={false} />

      <PlatedSection className="surface-ink-gradient" seed="capabilities.executive-search.tsx:4" variant={4}>
        <div className="mx-auto max-w-5xl px-5 py-14 sm:py-16 text-center">
          <p className="font-display text-2xl leading-snug sm:text-3xl">
            “One appointment can reset a decade — search rigour costs far less than a
            leadership mistake corrected two years later.”
          </p>
          <span className="rule-gold mx-auto mt-8" aria-hidden />
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/contact" invert>Brief a confidential search</ButtonLink>
            <ButtonLink to="/employers" variant="outline" invert>Talk to an employer consultant</ButtonLink>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs uppercase tracking-[0.18em] text-ink-muted">
            <Link to="/capabilities/permanent-recruitment" className="hover:text-gold">Permanent Recruitment</Link>
            <Link to="/capabilities/international-recruitment" className="hover:text-gold">International Recruitment</Link>
            <Link to="/capabilities/contract-staffing" className="hover:text-gold">Contract Staffing</Link>
            <Link to="/job-seekers" className="hover:text-gold">For candidates</Link>
          </div>
        </div>
      </PlatedSection>    <PortraitCardGrid items={[{ category: "Practice", title: "Executive search", image: "/images/photos/exec-team-meeting.jpg", alt: "Search", href: { label: "Open", to: "/capabilities/executive-search" } }, { category: "Practice", title: "HR advisory", image: "/images/photos/strategy-session.jpg", alt: "HR", href: { label: "Open", to: "/hr-solutions" } }, { category: "Practice", title: "Real estate", image: "/images/photos/re-team-sofa.jpg", alt: "RE", href: { label: "Open", to: "/real-estate" } }]} />
<TalentCommunityBand />
    </Layout>
  );
}
