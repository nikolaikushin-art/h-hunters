import { StatementBlock, IndustryTalkForm, CareerStoryBand, ImpactStatCards, TalentCommunityBand, ThinPromoSplit } from "@/components/site/institutional-panels";
import { createFileRoute } from "@tanstack/react-router";
import { InsightIndex as PerspectiveGrid } from "@/components/site/editorials";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { ExecutivePass } from "@/components/site/executive";
import {
  InsightIndex,
  RelatedLedger,
  TwoColEditorial,
} from "@/components/site/editorial";
import {
  InkClose,
  FeaturedCollections,
  ClientImpact,
  RelatedExpertise,
  PracticeLibrary,
  NewsInsightsGrid,
} from "@/components/site/institution";
import { ContrastPair, MaturityLedger, HorizonRibbon } from "@/components/site/publication";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/digital-transformation")({
  component: DigitalTransformation,
  head: () => ({
    meta: [
      { title: "Digital Transformation Consultancy | UAE Systems" },
      {
        name: "description",
        content:
          "Current-vs-target architecture, capability heatmaps, HRIS/ERP/CRM selection and data migration roadmaps for businesses modernising operations across the UAE and GCC.",
      },
      { property: "og:title", content: "Digital Transformation | H-Hunters" },
      {
        property: "og:description",
        content:
          "Vendor-neutral system selection, migration staging and adoption planning delivered as one connected roadmap.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.dataCenter },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.dataCenter },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/digital-transformation" }],
  }),
});

function DigitalTransformation() {
  return (
    <Layout>
      <PageHero
        eyebrow="Digital Transformation"
        title="Fix the process. Then select the system that makes it fast."
        intro="We map current-state architecture against a target state, score every function on a capability heatmap, and run vendor-neutral selection for HRIS, ERP and CRM platforms — before a single demo is booked."
        image={photos.dataCenter}
        imageAlt="Team reviewing systems architecture before vendor selection"
        breadcrumbs={[{ label: "Digital Transformation" }]}
        actions={
          <>
            <ButtonLink to="/contact" invert>Book a process review</ButtonLink>
            <ButtonLink to="/people-hr-technology" variant="outline" invert>People, HR & Technology</ButtonLink>
          </>
        }
      />

      <ContrastPair
        left={{
          kicker: "Current state — typical",
          title: "Architecture as it usually is.",
          body: "The work exists. The systems do not agree with each other. Leadership rebuilds the picture by hand.",
          items: [
            "Spreadsheet payroll reconciled manually each month",
            "Leads tracked in shared inboxes, no pipeline visibility",
            "Approvals routed by email with no audit trail",
            "Reporting rebuilt by hand for every board meeting",
            "No single source of truth for headcount or cost",
          ],
        }}
        right={{
          kicker: "Target state",
          title: "After the transformation.",
          body: "One data model. Named owners. A Tuesday that no longer depends on a private spreadsheet.",
          items: [
            "WPS-compliant HRIS with automated leave and attendance",
            "CRM pipeline with routing, activity tracking and forecasting",
            "Approval workflow with e-signature and a full audit log",
            "Live dashboards refreshed automatically for leadership",
            "One data model feeding HR, finance and operations reporting",
          ],
        }}
      />

      <PerspectiveGrid
        eyebrow="Perspectives"
        title="What we are telling boards about the AI transition."
        items={[
          { image: photos.screensTeam, alt: "Data and systems", kind: "Report", date: "Feb 2026", title: "Agentic hiring still needs a market map", excerpt: "Tools change how work is done. They do not replace knowing who holds the role today and what would move them." },
          { image: photos.analytics, alt: "Analytics", kind: "Article", date: "Feb 2026", title: "The operating model is the real transformation", excerpt: "Most AI programmes stall on structure and decision rights, not technology. We fix the model first." },
          { image: photos.mmAdvB, alt: "Board", kind: "Interview", date: "Jan 2026", title: "How CFOs should brief a transformation", excerpt: "Outcomes, owners, cost and a date — not a slogan about culture or a licence count." },
          { image: photos.mmC2, alt: "Workshop", kind: "Article", date: "Jan 2026", title: "What the floor still does better than a model", excerpt: "The conversation a manager still has to run is the scarce, defensible asset. We staff for it." },
        ]}
      />

      <MaturityLedger
        kicker="Capability heatmap"
        title="Digital maturity, function by function."
        note="Ad hoc — manual and unowned. Partial — tools exist, the record does not. Systemised — reported, with a named owner."
        rows={[
          { area: "HR & payroll", level: "Systemised", reading: "Often the first function that already has a tool — rarely the first that has a single person record." },
          { area: "CRM & sales", level: "Partial", reading: "Pipeline exists in fragments. Forecasts are still assembled for the meeting." },
          { area: "Finance & reporting", level: "Partial", reading: "Numbers are produced. They are not yet a system anyone else can refresh." },
          { area: "Document workflow", level: "Ad hoc", reading: "Approvals live in inboxes. The audit trail is a forwarded thread." },
          { area: "Data & BI", level: "Ad hoc", reading: "A dashboard nobody will refresh is decoration. We start with the Tuesday report." },
          { area: "Customer support", level: "Systemised", reading: "Tickets exist. Whether they join the people and revenue record is the open question." },
        ]}
      />

      <HorizonRibbon
        kicker="Roadmap horizons"
        title="Now, next and later — not a five-year plan nobody reads."
        steps={[
          { tag: "Now", title: "0–3 months", body: "Process mapping, opportunity sizing, quick wins that need no new software." },
          { tag: "Next", title: "3–9 months", body: "System selection and implementation for the highest-scored process, with data migration." },
          { tag: "Later", title: "9–18 months", body: "Cross-system integration and a BI layer, reviewed against realised savings." },
        ]}
      />

      {/* HRIS/ERP/CRM selection criteria table */}
      <PlatedSection className="border-y border-border bg-secondary" seed="digital-transformation.tsx:0" variant={0}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="eyebrow-gold">Selection criteria</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">How we score HRIS, ERP and CRM shortlists.</h2>
          <span className="rule-gold mt-6" aria-hidden />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  <th className="py-3 pr-4">Criterion</th>
                  <th className="py-3 pr-4">HRIS</th>
                  <th className="py-3 pr-4">ERP</th>
                  <th className="py-3">CRM</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["WPS / local compliance", "Critical", "Important", "N/A"],
                  ["Arabic-language UI", "Critical", "Important", "Important"],
                  ["Integration API quality", "Important", "Critical", "Critical"],
                  ["Total cost of ownership 3yr", "Critical", "Critical", "Important"],
                  ["Vendor local support presence", "Important", "Critical", "Important"],
                ].map((r) => (
                  <tr key={r[0]} className="border-b border-border">
                    <td className="py-4 pr-4 font-semibold">{r[0]}</td>
                    <td className="py-4 pr-4 text-muted-foreground">{r[1]}</td>
                    <td className="py-4 pr-4 text-muted-foreground">{r[2]}</td>
                    <td className="py-4 text-muted-foreground">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PlatedSection>

      {/* Data migration & integration stages */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <p className="eyebrow-gold">Data migration & integration</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Five staged steps before go-live.</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <ol className="mt-12 space-y-8">
          {[
            ["01", "Data audit", "Field-by-field review of source system(s) for completeness, duplicates and format inconsistency."],
            ["02", "Cleansing", "Deduplication and standardisation rules agreed and applied before a single record moves."],
            ["03", "Mapping", "Source-to-target field mapping documented and signed off by the process owner."],
            ["04", "Test migration", "Full dry run into a sandbox environment, reconciled record-for-record against source."],
            ["05", "Cutover", "Go-live with a defined rollback window and parallel run for one payroll or billing cycle."],
          ].map(([n, t, b]) => (
            <li key={n} className="grid gap-2 sm:grid-cols-[50px_220px_1fr] sm:items-start">
              <span className="font-display text-lg font-bold text-gold-deep">{n}</span>
              <span className="font-semibold">{t}</span>
              <span className="text-sm text-muted-foreground">{b}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Change-adoption plan + image */}
      <section className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow-gold">Change & adoption</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">A system nobody uses is a cost, not an asset.</h2>
            <span className="rule-gold mt-6" aria-hidden />
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li>Champions nominated in each department before launch</li>
              <li>Role-based training delivered in the two weeks before go-live</li>
              <li>Adoption audit at 30, 60 and 90 days with usage data, not opinion</li>
              <li>Escalation path for workarounds discovered post-launch</li>
            </ul>
          </div>
          <img decoding="async"
            src={photos.mmExecF}
            alt="Leaders reviewing adoption of the new operating system"
            loading="lazy"
            className="h-full max-h-[420px] w-full object-cover"
          />
        </div>
      </section>

      {/* Risk register */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-16 sm:py-20" seed="digital-transformation.tsx:1" variant={1}>
        <p className="eyebrow-gold">Risk register</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">What we track through delivery.</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-[0.16em] text-muted-foreground">
                <th className="py-3 pr-4">Risk</th>
                <th className="py-3 pr-4">Likelihood</th>
                <th className="py-3">Mitigation</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Data migration errors at cutover", "Medium", "Full test migration reconciled before go-live"],
                ["Vendor scope creep on implementation", "High", "Fixed statement of work with change-request gate"],
                ["Low adoption post-launch", "High", "Named champions and a 90-day audit built into the plan"],
                ["Integration failure between systems", "Medium", "API compatibility confirmed at selection stage"],
              ].map((r) => (
                <tr key={r[0]} className="border-b border-border">
                  <td className="py-4 pr-4 font-semibold">{r[0]}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{r[1]}</td>
                  <td className="py-4 text-muted-foreground">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PlatedSection>

      {/* ROI model */}
      <PlatedSection className="surface-ink-gradient" seed="digital-transformation.tsx:2" variant={2}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="eyebrow-invert">ROI model</p>
          <h2 className="mt-4 text-3xl font-bold text-ink-foreground sm:text-4xl">How the business case is built.</h2>
          <span className="rule-gold mt-6" aria-hidden />
          <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-ink-muted/25 pt-8 sm:grid-cols-4">
            {[
              { v: "6", l: "Programme stages" },
              { v: "0", l: "Vendor commissions taken" },
              { v: "90 d", l: "Adoption audit window" },
              { v: "3 yr", l: "Total cost of ownership modelled" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-3xl font-bold text-ink-foreground sm:text-4xl">{s.v}</dt>
                <dd className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-ink-muted">{s.l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-2xl text-sm text-ink-muted">
            Every recommendation is presented with hours saved, error rate reduction and
            licence cost against the current-state baseline — so the board approves a number,
            not a feeling.
          </p>
        </div>
      </PlatedSection>

      {/* Bespoke closing: next-steps timeline */}
      <TwoColEditorial
        kicker="Our perspective"
        title="Software that does not change a Tuesday is decoration."
        left="We specify the workflow first — then choose the system that can carry it. Tools follow the desk, not the other way around. A current-versus-target architecture without owners is a slide."
        right="Implementation is the product. The same platform succeeds or fails on field design, training, and whether managers inspect it on Monday."
        caption="Digital transformation · Method"
      />
      <FeaturedCollections
        kicker="Digital · Featured workstreams"
        title="Tools support the conversation a manager leads — operating models decide who compounds the advantage."
        items={[
          {
            tag: "Architecture",
            title: "Current-to-target architecture",
            body: "A written map of systems, owners and decision rights before any demo is booked.",
            image: photos.strategyTwoWhiteboard,
            alt: "Workshop",
            href: { label: "Architecture", to: "/digital-transformation" },
            tone: "dark",
          },
          {
            tag: "Talent",
            title: "Digital & technology leadership",
            body: "CTOs, product leaders and transformation sponsors assessed on delivery, not vocabulary.",
            image: photos.recPanelInterview,
            alt: "Search",
            href: { label: "Executive Search", to: "/capabilities/executive-search" },
            tone: "burgundy",
          },
          {
            tag: "People systems",
            title: "HR & technology operating models",
            body: "Performance, learning and workforce planning that managers actually run.",
            image: photos.strategySession,
            alt: "Strategy",
            href: { label: "HR Technology", to: "/people-hr-technology" },
            tone: "dark",
          },
          {
            tag: "Implementation",
            title: "Adoption that survives Monday",
            body: "Field design, training and inspection routines — the difference between a platform and decoration.",
            image: photos.workshopWall,
            alt: "Workshop wall",
            href: { label: "Discuss", to: "/contact" },
            tone: "dark",
          },
        ]}
      />

      <ClientImpact
        kicker="Client impact"
        title="How a regional group stopped buying tools and started changing Tuesdays"
        body="A multi-entity operator engaged H-Hunters to map process and ownership before any platform selection — cutting failed implementations and aligning the next hire to the actual work."
        href={{ label: "Book a process review", to: "/contact" }}
        image={photos.strategyTwoWhiteboard}
        imageAlt="Strategy workshop"
        sideImage={photos.workshopWall}
        sideAlt="Workshop"
      />

      <NewsInsightsGrid
        kicker="Digital perspectives"
        intro="Evidence on where AI, systems and operating models meet — and where the human advantage still decides outcomes."
        items={[
          {
            tag: "Operating model",
            date: "Briefing",
            title: "Software that does not change a Tuesday is decoration",
            image: photos.strategySession,
            alt: "Session",
            href: { label: "Read", to: "/digital-transformation" },
          },
          {
            tag: "Talent",
            date: "Practice note",
            title: "How to brief an executive search for a transformation sponsor",
            image: photos.recPanelInterview,
            alt: "Search",
            href: { label: "Search", to: "/capabilities/executive-search" },
          },
          {
            tag: "AI",
            date: "Perspective",
            title: "Strategy matters more than tools when the model is wrong",
            image: photos.workshopWall,
            alt: "Workshop",
            href: { label: "Discuss", to: "/contact" },
          },
          {
            tag: "People systems",
            date: "Capability",
            title: "HR technology that managers inspect on Monday",
            image: photos.mmC4 ?? photos.strategySession,
            alt: "People systems",
            href: { label: "HR Tech", to: "/people-hr-technology" },
          },
        ]}
      />

      <RelatedExpertise
        kicker="Related expertise"
        items={[
          {
            kind: "Capability",
            title: "HR Strategy & Advisory",
            image: photos.strategySession,
            alt: "HR Strategy",
            href: { label: "HR Strategy", to: "/capabilities/hr-strategy-advisory" },
          },
          {
            kind: "Capability",
            title: "Organisational Design",
            image: photos.strategyTwoWhiteboard,
            alt: "Org design",
            href: { label: "Org design", to: "/capabilities/organisational-design" },
          },
          {
            kind: "Practice",
            title: "Recruitment for digital roles",
            image: photos.recHiringPanel,
            alt: "Recruitment",
            href: { label: "Services", to: "/services" },
          },
        ]}
      />

      <ExecutivePass id="digital-transformation" />

      <InkClose
        title="A two-week process review starts the roadmap."
        body="We map current-state architecture against a target state before a single demo is booked."
        primary={{ label: "Book a process review", to: "/contact" }}
        secondary={{ label: "People, HR & Technology", to: "/people-hr-technology" }}
      />
    <StatementBlock statement="Digital Transformation." body="Named accountability." primary={{ label: "Contact", to: "/contact" }} />
<IndustryTalkForm title="Discuss Digital Transformation" />
    </Layout>
  );
}
