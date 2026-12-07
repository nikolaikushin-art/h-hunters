import { KitMark } from "@/components/site/editorial-kit";
import { ThinPromoSplit, TopicChipGrid, BrandNarrativeCta, FeatureSplitRows, PortraitCardGrid, StatementBlock } from "@/components/site/institutional-panels";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { ArchStatement } from "@/components/site/firm-chrome";
import { ExecutivePass } from "@/components/site/executive";
import { AskRegister } from "@/components/site/publication";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/permanent-recruitment")({
  component: PermanentRecruitment,
  head: () => ({
    meta: [
      { title: "Permanent Recruitment | Shortlists in a Fortnight | H-Hunters" },
      {
        name: "description",
        content:
          "Mid-to-senior permanent hiring across the UAE — pipeline funnel metrics, time-to-hire ledger, sector fee matrix and a 90-day placement guarantee.",
      },
      { property: "og:title", content: "Permanent Recruitment | H-Hunters" },
      {
        property: "og:description",
        content: "Guarantee-backed permanent hiring with published pipeline conversion figures and time-to-hire data.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.interviewDesk },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.interviewDesk },
    ],
    links: [
      { rel: "canonical", href: "https://www.h-hunters.ae/capabilities/permanent-recruitment" },
    ],
  }),
});

const funnel = [
  { stage: "Sourced & screened", count: 140, note: "Direct approach, referral network, active database" },
  { stage: "Consultant interview", count: 54, note: "Structured competency interview, scored" },
  { stage: "Client shortlist", count: 12, note: "Verified, referenced, written assessment attached" },
  { stage: "Client interviews", count: 7, note: "Coordinated across one to three rounds" },
  { stage: "Offer stage", count: 2, note: "Offer structuring and counter-offer management" },
  { stage: "Placement", count: 1, note: "Accepted, onboarded, guarantee period begins" },
];
const maxCount = funnel[0]!.count;

const ledger = [
  { role: "HR Manager, corporate", tth: "9 days" },
  { role: "Finance Manager", tth: "12 days" },
  { role: "Restaurant General Manager", tth: "14 days" },
  { role: "Property Consultant, real estate", tth: "7 days" },
  { role: "Software Engineer, mid-level", tth: "18 days" },
  { role: "Marketing Director", tth: "22 days" },
];

const sectorMatrix = [
  { sector: "Corporate & Finance", seniority: "Manager – Director", fee: "15–20% of annual salary", guarantee: "90 days" },
  { sector: "Luxury Hospitality", seniority: "Supervisor – GM", fee: "12–18% of annual salary", guarantee: "90 days" },
  { sector: "Real Estate", seniority: "Consultant – MD", fee: "15–22% of annual salary", guarantee: "60 days" },
  { sector: "Technology", seniority: "Engineer – VP", fee: "18–22% of annual salary", guarantee: "90 days" },
  { sector: "Private Household", seniority: "Staff – Estate Manager", fee: "One month's salary", guarantee: "90 days" },
];

const tabs = [
  { id: "calibrate", label: "01 Calibrate", body: "A working session that converts a job title into a testable success profile and a realistic salary position against live UAE market data before a single CV moves." },
  { id: "source", label: "02 Source", body: "Direct approach, referral activation and our regional database — never a job-board repost. Sourcing volume is tracked against the funnel published below." },
  { id: "shortlist", label: "03 Shortlist", body: "Three to five verified candidates, each with a written scorecard against your agreed criteria and employment/qualification checks already completed." },
  { id: "land", label: "04 Land", body: "Interview coordination, offer structuring, counter-offer management and check-ins at thirty, sixty and ninety days post-start." },
];

function PermanentRecruitment() {
  const [activeTab, setActiveTab] = useState(tabs[0]!.id);
  const active = tabs.find((t) => t.id === activeTab)!;

  return (
    <Layout>
      <PageHero
        eyebrow="Talent Acquisition — Pipeline & Metrics"
        title="Permanent hiring, measured stage by stage."
        intro="Mid-level to senior permanent recruitment across corporate, hospitality, real estate and technical functions in the UAE — with the pipeline conversion figures published, not promised."
        image={photos.interviewDesk}
        imageAlt="Structured interview for a permanent hire"
        breadcrumbs={[{ label: "Capabilities", to: "/services" }, { label: "Permanent Recruitment" }]}
      />
      <PlatedSection className="border-b border-border" seed="capabilities.permanent-recruitment.tsx:0" variant={0}>
        <div className="mx-auto max-w-6xl px-5 py-10">
          <div className="border-l-2 border-gold-deep pl-6">
            <p className="font-display text-6xl font-bold leading-none">10<span className="text-2xl">d</span></p>
            <p className="mt-2 text-xs uppercase tracking-[0.22em] text-muted-foreground">Average days to first shortlist</p>
          </div>
        </div>
      </PlatedSection>

      {/* Stage-by-stage pipeline funnel diagram */}
      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.permanent-recruitment.tsx:1" variant={1}>
        <div className="mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow-gold">Pipeline</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">
            One vacancy, from first source to accepted offer.
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            Median conversion figures drawn from completed UAE permanent mandates over the
            trailing twelve months. Bar width is proportional to candidates remaining at
            each stage.
          </p>
          <div className="mt-14 space-y-4">
            {funnel.map((f) => (
              <div key={f.stage} className="grid items-center gap-3 sm:grid-cols-[200px_1fr_60px]">
                <p className="text-sm font-semibold">{f.stage}</p>
                <div className="relative h-9 w-full bg-border">
                  <div
                    className="flex h-9 items-center bg-foreground pl-3 text-xs text-background"
                    style={{ width: `${Math.max((f.count / maxCount) * 100, 6)}%` }}
                  >
                    <span className="hidden sm:inline">{f.note}</span>
                  </div>
                </div>
                <span className="text-right font-display text-xl font-bold">{f.count}</span>
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      {/* Interactive tabs: the process */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-24" seed="capabilities.permanent-recruitment.tsx:2" variant={2}>
        <p className="eyebrow-gold">How it operates</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">Four stages, one accountable consultant.</h2>
        <div className="mt-10 flex flex-wrap gap-2 border-b border-border">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-5 py-3 text-sm font-medium tracking-wide transition-colors ${
                activeTab === t.id
                  ? "border-b-2 border-foreground text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="mt-8 max-w-2xl">
          <p className="text-lg leading-relaxed text-muted-foreground">{active.body}</p>
        </div>
      </PlatedSection>

      {/* Time-to-hire ledger */}
      <PlatedSection className="border-y border-border" seed="capabilities.permanent-recruitment.tsx:3" variant={3}>
        <div className="mx-auto max-w-5xl px-5 py-24">
          <p className="eyebrow-gold">Time-to-hire ledger</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Recent placements, start to finish.</h2>
          <div className="mt-10 divide-y divide-border font-display">
            {ledger.map((l) => (
              <div key={l.role} className="flex items-center justify-between py-4 text-lg">
                <span>{l.role}</span>
                <span className="font-bold text-gold-deep">{l.tth}</span>
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      {/* Sector-by-sector fee/seniority matrix */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-24" seed="capabilities.permanent-recruitment.tsx:4" variant={4}>
        <p className="eyebrow-gold">Commercial terms</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">Fee and guarantee by sector.</h2>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <th className="py-3 pr-4">Sector</th>
                <th className="py-3 pr-4">Seniority band</th>
                <th className="py-3 pr-4">Fee structure</th>
                <th className="py-3">Guarantee</th>
              </tr>
            </thead>
            <tbody>
              {sectorMatrix.map((row) => (
                <tr key={row.sector} className="border-b border-border">
                  <td className="py-4 pr-4 font-semibold">{row.sector}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{row.seniority}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{row.fee}</td>
                  <td className="py-4 text-muted-foreground">{row.guarantee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Volume and exclusive mandates reduce the standard rate; see <Link to="/capabilities/volume-hiring" className="underline hover:text-foreground">Volume &amp; Project Hiring</Link>.
        </p>
      </PlatedSection>

      {/* Candidate-experience commitments */}
      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.permanent-recruitment.tsx:5" variant={5}>
        <div className="mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow-gold">Candidate experience</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">What every candidate we submit can expect.</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Honest briefing", b: "Salary band, reporting line and the hard parts of the role, before the first interview." },
              { t: "Feedback within 48h", b: "Every interview outcome communicated within two working days, positive or not." },
              { t: "No CV forwarded blind", b: "Every candidate is interviewed by a consultant before being presented to a client." },
              { t: "Post-placement check-in", b: "Contact at thirty, sixty and ninety days after start to catch problems early." },
            ].map((c) => (
              <div key={c.t}>
                <h3 className="font-display text-lg font-bold">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      <AskRegister
        invert
        title="Before you send us a role."
        items={[
          { q: "What are your fees?", a: "A percentage of first-year salary, staged and agreed in writing before we begin. See the sector matrix above for current bands." },
          { q: "Do you offer exclusivity discounts?", a: "Yes. Exclusive mandates receive priority resourcing and a reduced percentage." },
          { q: "What does the guarantee cover?", a: "A free replacement search if the placement leaves or is terminated within the guarantee period stated for that sector." },
          { q: "Can you work against a WPS-registered payroll from day one?", a: "Yes — offer letters and contracts are checked against MOHRE and WPS requirements before signature." },
        ]}
      />

      {/* Next-steps timeline footer */}
      <ArchStatement
        image={photos.interviewHandshake}
        alt="Consultant and candidate in a structured interview"
        eyebrow="Permanent Recruitment · In practice"
        title="The shortlist is where judgement earns its fee."
        body="Anyone can forward a CV. We present a tight shortlist of people assessed against the brief — with written evaluations, not impressions."
      />
      <ExecutivePass id="permanent-recruitment" />

      <section className="surface-ink-gradient">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <p className="eyebrow-invert">Next steps</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Send the role you have been struggling to fill.</h2>
          <ol className="mt-12">
            {[
              "Share the brief and budget via the contact form.",
              "We calibrate the role within 48 hours and confirm market reality.",
              "First shortlist typically lands within ten working days.",
            ].map((body, i) => (
              <li
                key={body}
                className="grid gap-4 border-t border-ink-muted/25 py-7 last:border-b sm:grid-cols-[4.5rem_1fr] sm:items-baseline"
              >
                <span className="font-display text-xl text-gold"><KitMark /></span>
                <p className="font-sans text-base font-semibold text-ink-foreground">{body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink to="/contact" invert>Send us a role</ButtonLink>
            <ButtonLink to="/capabilities/executive-search" variant="outline" invert>Explore Executive Search</ButtonLink>
            <ButtonLink to="/capabilities/contract-staffing" variant="outline" invert>Explore Contract Staffing</ButtonLink>
          </div>
        </div>
      </section>    <ThinPromoSplit kicker="Practice" title="Permanent Recruitment" body="Institutional process." href={{ label: "Contact", to: "/contact" }} image="/images/photos/strategy-session.jpg" imageAlt="Permanent Recruitment" />
<TopicChipGrid eyebrow="Explore" title="Related" items={[{ label: "Search", href: { label: "Search", to: "/capabilities/executive-search" } }, { label: "HR", href: { label: "HR", to: "/hr-solutions" } }, { label: "RE", href: { label: "RE", to: "/real-estate" } }, { label: "Sectors", href: { label: "Sectors", to: "/sectors" } }]} />
    </Layout>
  );
}
