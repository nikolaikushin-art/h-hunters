import { KitMark } from "@/components/site/editorial-kit";
import { StatementBlock, SideBySideThumbs } from "@/components/site/institutional-panels";

import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { studio } from "@/lib/studio";
import { photos } from "@/lib/photos";
import { ArchStatement } from "@/components/site/firm-chrome";
import { ExecutivePass } from "@/components/site/executive";
import { InkClose } from "@/components/site/institution";
import { AskRegister } from "@/components/site/publication";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/labour-law-compliance")({
  component: LabourLawCompliance,
  head: () => ({
    meta: [
      { title: "Labour Law Compliance UAE | H-Hunters" },
      {
        name: "description",
        content:
          "UAE labour law compliance governance: domains matrix, annual compliance calendar, audit methodology, Emiratisation targets and FAQ.",
      },
      { property: "og:title", content: "Labour Law Compliance | H-Hunters" },
      {
        property: "og:description",
        content: "A governance framework for UAE labour law compliance — audit methodology, calendar and Emiratisation targets.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: studio.legalLibrary },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: studio.legalLibrary },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/labour-law-compliance" }],
  }),
});

const domains = [
  { domain: "Contracts & onboarding", risk: "Medium", owner: "HR / PRO" },
  { domain: "WPS & wage payment", risk: "High", owner: "Payroll" },
  { domain: "Working hours & overtime", risk: "Medium", owner: "Line management" },
  { domain: "Leave entitlements", risk: "Low", owner: "HR" },
  { domain: "End-of-service settlement", risk: "High", owner: "Payroll / HR" },
  { domain: "Emiratisation quotas (Nafis)", risk: "High", owner: "HR leadership" },
  { domain: "Health & safety", risk: "Medium", owner: "Operations" },
  { domain: "Non-discrimination & grievance", risk: "Medium", owner: "HR / Legal" },
];

const calendar = [
  { month: "Jan", item: "Annual leave balance reconciliation" },
  { month: "Feb", item: "Emiratisation quota tracking review" },
  { month: "Mar", item: "Contract renewal audit (fixed-term expiries)" },
  { month: "Apr", item: "WPS submission compliance report" },
  { month: "May", item: "Handbook and policy refresh" },
  { month: "Jun", item: "Mid-year Nafis target check-in" },
  { month: "Jul", item: "Working hours / overtime spot audit" },
  { month: "Aug", item: "End-of-service accrual reconciliation" },
  { month: "Sep", item: "Health & safety inspection readiness review" },
  { month: "Oct", item: "Grievance and disciplinary case log review" },
  { month: "Nov", item: "Annual Emiratisation quota submission" },
  { month: "Dec", item: "Full compliance calendar reset and board report" },
];

const severity = [
  { level: "Critical", desc: "Statutory breach with fine or licence risk (e.g. WPS non-payment, missing labour contracts)", action: "Remediate within 5 business days, executive notification" },
  { level: "High", desc: "Material policy gap (e.g. no documented grievance process)", action: "Remediate within 30 days" },
  { level: "Medium", desc: "Inconsistent application of an existing policy", action: "Remediate within one quarter" },
  { level: "Low", desc: "Documentation or record-keeping gap with no immediate exposure", action: "Track and close at next review" },
];

const faqs = [
  { q: "Does this replace legal advice?", a: "No. We provide operational HR compliance support; contested disputes, litigation and formal legal opinions should go to qualified UAE legal counsel." },
  { q: "How often should a compliance audit run?", a: "We recommend a full audit annually, with a light-touch quarterly review of the high-risk domains (WPS, contracts, Emiratisation)." },
  { q: "What is the current Emiratisation requirement?", a: "Private-sector companies with 50+ skilled employees are required to meet annual Emirati employment growth targets under the Nafis programme; targets and thresholds are periodically revised by MOHRE and should be checked against the current ministerial decision." },
  { q: "What happens if we miss an Emiratisation target?", a: "Financial contributions are levied per unfilled Emirati role under the current framework, calculated monthly against the shortfall; this is separate from and additional to WPS-related penalties." },
  { q: "Can you prepare us for a MOHRE inspection?", a: "Yes — our inspection-readiness review checks contracts, WPS records, leave files and posted policies against what an inspector typically requests on-site." },
];

function LabourLawCompliance() {
  return (
    <Layout>
      <PageHero
        eyebrow="Governance — Compliance"
        title="Labour law compliance run as a governed programme, not a once-a-year checklist."
        intro="We structure UAE HR compliance across eight risk domains, an annual calendar and a documented audit methodology — so exposure to MOHRE penalties, WPS suspension and Emiratisation shortfalls is tracked continuously rather than discovered during an inspection."
        image={studio.legalLibrary}
        imageAlt="Labour-law references used in a compliance programme"
        breadcrumbs={[{ label: "Capabilities", to: "/consultancy" }, { label: "Labour Law Compliance" }]}
      />

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.labour-law-compliance.tsx:0" variant={0}>
        <p className="eyebrow-gold">Domains matrix</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">Eight compliance domains, ranked by risk</h2>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-foreground text-left text-xs uppercase tracking-[0.14em]">
                <th className="py-3 pr-4">Domain</th>
                <th className="py-3 pr-4">Risk level</th>
                <th className="py-3">Primary owner</th>
              </tr>
            </thead>
            <tbody>
              {domains.map((d) => (
                <tr key={d.domain} className="border-b border-border">
                  <td className="py-4 pr-4 font-medium">{d.domain}</td>
                  <td className="py-4 pr-4">
                    <span className={`text-xs font-semibold uppercase tracking-[0.1em] ${d.risk === "High" ? "text-gold-deep" : "text-muted-foreground"}`}>{d.risk}</span>
                  </td>
                  <td className="py-4 text-muted-foreground">{d.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PlatedSection>

      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.labour-law-compliance.tsx:1" variant={1}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <p className="eyebrow-gold">Annual calendar</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">A compliance activity every month</h2>
          <ol className="mt-12">
            {calendar.map((c, i) => (
              <li
                key={c.month}
                className="grid gap-4 border-t border-border py-7 last:border-b sm:grid-cols-[4.5rem_18rem_1fr] sm:items-baseline"
              >
                <span className="font-display text-xl text-burgundy"><KitMark /></span>
                <h3 className="font-sans text-base font-semibold">{c.month}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.item}</p>
              </li>
            ))}
          </ol>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.labour-law-compliance.tsx:2" variant={2}>
        <p className="eyebrow-gold">Methodology</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">Audit findings, ranked by severity</h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Every audit finding is logged against a severity tier with a fixed remediation window and a named
          escalation route, so findings don't sit unresolved in a report nobody reopens.
        </p>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {severity.map((s, i) => (
            <li key={s.level} className="border-t-4 border-burgundy bg-secondary p-6 rounded-[1.25rem]">
              <span className="font-display text-4xl leading-none text-burgundy/30"><KitMark /></span>
              <h3 className="mt-4 font-display text-xl">{s.level}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <p className="mt-5 border-t border-border pt-4 text-sm leading-relaxed">
                <span className="mb-1 block font-label text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Required action
                </span>
                {s.action}
              </p>
            </li>
          ))}
        </ol>
      </PlatedSection>

      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.labour-law-compliance.tsx:3" variant={3}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow-gold">Policy library</p>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Handbook and policy set we maintain</h2>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li>— Employee handbook aligned to UAE Federal Labour Law</li>
                <li>— Code of conduct and disciplinary procedure</li>
                <li>— Anti-harassment and grievance policy</li>
                <li>— Leave and attendance policy</li>
                <li>— Health, safety and incident reporting policy</li>
                <li>— Data protection and employee privacy notice</li>
              </ul>
            </div>
            <div>
              <p className="eyebrow-gold">Inspection readiness</p>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">What a MOHRE inspector typically requests</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Signed employment contracts for every active employee, evidence of WPS payment for the last three
                cycles, a posted copy of internal work regulations, leave records and any active grievance or
                disciplinary case files. Our readiness review checks each of these before an inspection date is set.
              </p>
            </div>
          </div>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.labour-law-compliance.tsx:4" variant={4}>
        <p className="eyebrow-gold">Emiratisation</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">Nafis targets and shortfall exposure</h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Private-sector establishments meeting the size threshold set by MOHRE are required to grow their Emirati
          workforce annually under the Nafis programme. Falling short of the target triggers a monthly financial
          contribution calculated per unfilled role, in addition to any impact on the company's compliance
          classification. Thresholds, target percentages and contribution amounts are set and periodically revised
          by ministerial decision — we track your current obligation against the latest published rate rather than a
          fixed figure.
        </p>
      </PlatedSection>

      <AskRegister
        title="Questions we are asked most."
        items={faqs}
      />
      <p className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 pb-10 text-xs text-muted-foreground">
        General guidance only, current as of publication; UAE labour regulations are amended periodically and
        this page does not constitute legal advice. Confirm current requirements with MOHRE or qualified counsel.
      </p>

      <ArchStatement
        image={photos.contractSigning}
        alt="Employment contracts and compliance documentation"
        eyebrow="Labour Law · In practice"
        title="Compliance is far cheaper than correction."
        body="Contracts, end-of-service, working hours and disciplinary process handled correctly the first time — before they become a dispute."
      />
      <ExecutivePass id="labour-law-compliance" />

      <InkClose
        title="Request a scoped compliance audit against these eight domains."
        body="Contracts, end-of-service, working hours and disciplinary process — checked before they become a dispute."
        primary={{ label: "Request an audit", to: "/contact" }}
        secondary={{ label: "Wage Protection System", to: "/capabilities/wage-protection-system" }}
      />
    <StatementBlock statement="Labour Law Compliance." body="Named accountability and durable process." primary={{ label: "Contact", to: "/contact" }} />
<SideBySideThumbs items={[{ title: "Employers", body: "Retained mandates", image: "/images/photos/strategy-session.jpg", alt: "E", href: { label: "Employers", to: "/employers" } }, { title: "Candidates", body: "Confidential paths", image: "/images/photos/exec-team-meeting.jpg", alt: "C", href: { label: "Job seekers", to: "/job-seekers" } }]} />
    </Layout>
  );
}
