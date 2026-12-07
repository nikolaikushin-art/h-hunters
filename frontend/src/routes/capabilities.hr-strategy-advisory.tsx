import { PhotoBleedBand, IndustryTalkForm, ImpactStatCards, MetricStrip, PortraitCardGrid } from "@/components/site/institutional-panels";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { ExecutivePass } from "@/components/site/executive";
import {
  CapabilityMatrix,
  ArchStatement,
  NumberedFramework,
} from "@/components/site/firm-chrome";
import { DarkFindings, FolioMosaic, PracticeIndex } from "@/components/site/institution";
import {
  DossierPlate,
  OutcomeSpine,
  AskRegister,
  SignalStrip,
  HorizonRibbon,
} from "@/components/site/publication";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/hr-strategy-advisory")({
  component: HrStrategyAdvisory,
  head: () => ({
    meta: [
      { title: "HR Strategy & Advisory | UAE & GCC | H-Hunters" },
      {
        name: "description",
        content:
          "Board-level HR strategy, operating model design, MOHRE-aligned policy architecture and HR maturity assessment for businesses scaling across the UAE and GCC.",
      },
      { property: "og:title", content: "HR Strategy & Advisory | H-Hunters" },
      {
        property: "og:description",
        content:
          "A people plan your board can fund and measure — diagnostics, operating model design and advisory retainers across the UAE, DIFC, ADGM and wider GCC.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.strategySession },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.strategySession },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/hr-strategy-advisory" }],
  }),
});

function HrStrategyAdvisory() {
  return (
    <Layout>
      <PageHero
        eyebrow="HR Solutions · Advisory"
        title="A people plan your board can actually fund and measure."
        intro="Board-level HR strategy, operating-model design and advisory retainers for businesses scaling mainland, free-zone and multi-entity structures across the UAE and wider GCC."
        image={photos.strategySession}
        imageAlt="A board-level HR advisory session with a client leadership team"
        breadcrumbs={[{ label: "Capabilities", to: "/consultancy" }, { label: "HR Strategy & Advisory" }]}
      />

      

      

      <DarkFindings
        kicker="The diagnostic"
        title="Four weeks of evidence, not a strategy offsite."
        items={[
          { title: "Cost-of-people analysis", body: "Fully loaded cost per role family, benchmarked against current GCC market data rather than last year's budget." },
          { title: "Span & structure pull", body: "Manager-to-report ratios and layer count extracted directly from the org chart — where accountability blurs and where it duplicates." },
          { title: "Attrition by cause", body: "Leaver interviews and exit data coded by root cause, so the board sees why people go, not a single blended percentage." },
          { title: "Confidential executive read", body: "A cross-section of leaders and line managers interviewed under confidentiality, then triangulated against the hard data." },
        ]}
      />

      <CapabilityMatrix
        eyebrow="Maturity model"
        title="Nine domains, scored one to four — where you sit, and where you need to sit."
        items={[
          { label: "Workforce data & reporting", body: "Headcount reconciled monthly but not yet linked to cost centres." },
          { label: "Policy & compliance architecture", body: "MOHRE-aligned handbook in place, with gaps across free-zone variants." },
          { label: "Organisation design discipline", body: "Structure grown ad hoc against hiring need rather than designed." },
          { label: "Reward & benchmarking", body: "Salary bands exist but are not refreshed against the live GCC market." },
          { label: "Performance management", body: "Annual review only, with no calibration across managers." },
          { label: "Employee relations process", body: "Documented, but under-used by the line managers who need it most." },
          { label: "Emiratisation & Nafis strategy", body: "Quota tracked reactively, with no pipeline plan behind it." },
          { label: "HR technology & systems", body: "Payroll and WPS compliant, but no unified HRIS beneath them." },
          { label: "Leadership & succession", body: "No named successors for the top twenty roles in the business." },
        ]}
      />

      <PracticeIndex
        kicker="Regulatory scope"
        title="Strategy that survives an audit and a tribunal."
        headers={["Regime", "What it governs"]}
        rows={[
          { practice: "UAE Labour Law (Decree-Law No. 33 of 2021)", why: "Mainland contracts, notice, end-of-service gratuity and termination grounds." },
          { practice: "WPS (Wage Protection System)", why: "Salary-file submission cadence and non-compliance exposure by entity." },
          { practice: "DIFC Employment Law", why: "DIFC-specific leave, DEWS gratuity and termination provisions for financial free-zone entities." },
          { practice: "ADGM Employment Regulations", why: "A separate regime from DIFC — reviewed distinctly for group structures holding both." },
          { practice: "Free-zone authority rules", why: "JAFZA, DMCC, DAFZA and others each carry their own visa quota and labour-card mechanics." },
          { practice: "Emiratisation (Nafis) targets", why: "2% annual Emirati headcount increase for mainland firms with 50+ staff, MOHRE-monitored." },
        ]}
      />

      

      <HorizonRibbon
        kicker="Engagement models"
        title="Diagnostic, design, or a named adviser on retainer."
        steps={[
          { tag: "Fixed fee · 4–6 weeks", title: "Diagnostic", body: "Baseline data extract, maturity scoring, a ranked gap list and a board presentation." },
          { tag: "Fixed fee · 6–10 weeks", title: "Design", body: "Target operating model, policy architecture and a sequenced roadmap with owners and budget lines." },
          { tag: "Retainer · 12 months", title: "Advisory retainer", body: "A named senior adviser, quarterly reviews and ad-hoc board and ExCo support for sensitive decisions." },
        ]}
      />

      <OutcomeSpine
        kicker="What you receive"
        title="Deliverables your team keeps using — not a filed-away deck."
        body="Every engagement ends with instruments the organisation can run without us in the room."
        items={[
          "People strategy on a page, linking commercial goals to headcount and cost",
          "HR operating model with sized business-partnering, shared-services and CoE roles",
          "Consolidated policy handbook aligned to UAE Labour Law and free-zone variants",
          "Scored maturity baseline with an effort-versus-impact roadmap",
          "Board and ExCo briefing pack for restructures and remuneration debates",
          "Eight core people metrics defined once, then reported monthly",
        ]}
        image={photos.womenCollaborating}
        alt="HR leaders reviewing a people plan together"
      />

      <FolioMosaic
        kicker="Where this applies"
        title="Sectors professionalising their people function."
        plates={[
          { image: photos.teamTable, alt: "A professional-services leadership team", caption: "Professional services · after founder-led growth" },
          { image: photos.clientMeeting, alt: "A retail and hospitality operator in review", caption: "Retail & hospitality · scaling across emirates" },
          { image: photos.mentoring, alt: "A manager coaching a colleague", caption: "Contracting & logistics · mainland and free-zone" },
          { image: photos.handshake, alt: "An investor-backed business preparing for diligence", caption: "Investor-backed · preparing for diligence" },
        ]}
      />

      <NumberedFramework
        invert
        eyebrow="Governance cadence"
        title="The rhythm that keeps the plan honest after sign-off."
        steps={[
          { title: "Monthly", body: "A named-adviser check-in on live decisions and emerging people risk." },
          { title: "Quarterly", body: "A formal review against the roadmap, with the metrics refreshed." },
          { title: "Annually", body: "A full re-diagnostic and a refresh of the three-horizon plan." },
        ]}
      />

      <AskRegister
        invert
        title="Questions the diagnostic usually surfaces."
        items={[
          { q: "Do you replace our HR team?", a: "No. We build the plan and the capability so your team runs it. Where a gap is structural, we help you recruit into it." },
          { q: "Can you work across multiple GCC entities?", a: "Yes. Multi-entity, multi-jurisdiction structures across the UAE, KSA and Qatar are standard for us." },
          { q: "How does DIFC or ADGM change the approach?", a: "Both carry separate employment regimes and gratuity mechanics (DEWS in DIFC) — policy architecture is drafted per entity, not copied across the group." },
        ]}
      />

      <ExecutivePass id="hr-strategy-advisory" />

      <PlatedSection className="surface-ink-gradient" seed="capabilities.hr-strategy-advisory.tsx:0" variant={0}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="eyebrow-invert">Start here</p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-ink-foreground sm:text-4xl">
                Start with the diagnostic, not the deck.
              </h2>
              <p className="mt-6 max-w-md text-ink-muted">
                Four weeks of evidence will tell you more about your people risk than any strategy offsite.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink to="/contact" invert>Request a diagnostic</ButtonLink>
                <ButtonLink to="/employers" variant="outline" invert>Hire talent</ButtonLink>
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-ink-muted">Related capabilities</p>
              <ul className="mt-4 divide-y divide-ink-muted/20 border-t border-ink-muted/20">
                {[
                  { to: "/capabilities/organisational-design", label: "Organisational Design" },
                  { to: "/capabilities/workforce-planning", label: "Workforce Planning" },
                  { to: "/capabilities/hr-outsourcing", label: "HR Outsourcing" },
                ].map((r) => (
                  <li key={r.to}>
                    <Link to={r.to} className="flex items-center justify-between py-4 text-ink-foreground hover:text-gold">
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </PlatedSection>
    <PhotoBleedBand eyebrow="Next" title="Hr Strategy Advisory" body="Named accountability. A considered response." primary={{ label: "Contact", to: "/contact" }} image="/images/photos/civic-building.jpg" imageAlt="Hr Strategy Advisory" />
<IndustryTalkForm title="Discuss Hr Strategy Advisory" />
    </Layout>
  );
}
