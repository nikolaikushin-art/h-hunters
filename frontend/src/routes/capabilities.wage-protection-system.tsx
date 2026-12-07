import { FeatureSplitRows, TalentCommunityBand } from "@/components/site/institutional-panels";

import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { ArchStatement } from "@/components/site/firm-chrome";
import { HopFlow, OpenTable, ControlSpine, PrincipleStack } from "@/components/site/briefing";
import { ExecutivePass } from "@/components/site/executive";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/wage-protection-system")({
  component: WageProtectionSystem,
  head: () => ({
    meta: [
      { title: "Wage Protection System (WPS) UAE | H-Hunters" },
      {
        name: "description",
        content:
          "How the UAE Wage Protection System works: MOHRE/Central Bank flow, SIF file fields, penalty escalation by delay, exemptions and remediation.",
      },
      { property: "og:title", content: "Wage Protection System (WPS) | H-Hunters" },
      {
        property: "og:description",
        content: "The regulatory mechanics of WPS — flow, file specification, penalties and how we remediate a non-compliant employer file.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.documentsDesk },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.documentsDesk },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/wage-protection-system" }],
  }),
});

const sifFields = [
  { field: "Employer MOL / establishment ID", note: "Unique MOHRE registration number for the entity" },
  { field: "Employee labour card number", note: "Must match the active work permit record" },
  { field: "Bank routing / IBAN", note: "Employee's UAE bank, exchange house or agent-issued wage account" },
  { field: "Salary type code", note: "Distinguishes basic, variable and end-of-service payments" },
  { field: "Payment amount and currency", note: "AED; fractional amounts rounded per bank specification" },
  { field: "Pay period start/end", note: "Must align to the employer's registered pay cycle" },
];

const penaltyRows = [
  { delay: "1–15 days late", small: "Warning notice, no fine", large: "Warning notice, no fine" },
  { delay: "16–30 days late", small: "Work permit suspension risk", large: "Work permit suspension risk + compliance flag" },
  { delay: "31–60 days late", small: "New work permits blocked", large: "New work permits blocked, fines may apply" },
  { delay: "60+ days late", small: "Referral to Judicial Department, fines per employee", large: "Referral to Judicial Department, fines per employee, potential downgrade of MOHRE compliance category" },
];

function WageProtectionSystem() {
  return (
    <Layout>
      <PageHero
        eyebrow="Regulatory Explainer"
        title="The Wage Protection System, explained the way MOHRE actually enforces it."
        intro="WPS is the UAE's electronic salary transfer mechanism, jointly overseen by the Ministry of Human Resources and Emiratisation (MOHRE) and the Central Bank. It exists to give the regulator visibility of every registered employee's salary payment — and non-compliance carries escalating, automated consequences."
        image={photos.documentsDesk}
        imageAlt="Salary files prepared for Wage Protection System submission"
        breadcrumbs={[{ label: "Capabilities", to: "/consultancy" }, { label: "Wage Protection System" }]}
      />

      <PrincipleStack
        eyebrow="WPS principles"
        title="How we talk about wage protection"
        items={[
          { title: "Timing is the deliverable", body: "A salary paid three days late is not a payroll inconvenience. It is a regulatory event with an automatic clock." },
          { title: "The file is the act", body: "The SIF is not a report you send to a bank. It is the legal instrument that proves wages moved." },
          { title: "Exceptions are incidents", body: "A rejected line is an employee-relations and compliance event, not a shrug from the agent bank." },
        ]}
      />

      <ControlSpine
        eyebrow="WPS as a control"
        title="The SIF is not a file. It is a legal act."
        items={[
          { title: "Register integrity", body: "Payroll names reconciled to the establishment card, exceptions included.", tag: "Reconciliation before SIF" },
          { title: "Bank path", body: "Cut-off times, agent bank contacts and a runbook for rejected lines.", tag: "Written runbook" },
          { title: "Confirmation", body: "Each acknowledgement matched to its payroll line before pay day closes.", tag: "Exception list closed" },
          { title: "Employee proof", body: "Payslip and WPS record agree; any gap is logged as an employee-relations case.", tag: "Sample check" },
        ]}
      />

      <OpenTable
        eyebrow="File specification"
        title="SIF fields we validate before submission"
        body="The Salary Information File is a fixed-format text file. A single mismatched field — commonly labour card number or IBAN — rejects the entire batch, not just the affected employee."
        columns={["SIF field", "Validation note"]}
        rows={sifFields.map((f) => [f.field, f.note])}
      />

      <OpenTable
        banner
        tag="Escalation"
        eyebrow="Escalation"
        title="Penalty escalation by delay"
        body="Consequences scale automatically with the number of days a salary run is late, and are applied without a manual review step once thresholds are crossed. Figures below are indicative of the general enforcement pattern and should be confirmed against your establishment's current MOHRE classification."
        columns={["Delay window", "SME / smaller establishment", "Larger establishment"]}
        rows={penaltyRows.map((r) => [r.delay, r.small, r.large])}
      />

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.wage-protection-system.tsx:0" variant={0}>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow-gold">Exemptions</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Who WPS does not currently cover</h2>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li className="border-l-2 border-gold-deep pl-4">Certain free-zone entities operating under their own approved salary transfer arrangements.</li>
              <li className="border-l-2 border-gold-deep pl-4">Business owners and partners who do not draw a registered salary.</li>
              <li className="border-l-2 border-gold-deep pl-4">Domestic workers registered under the separate domestic labour framework, where a different transfer route may apply.</li>
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">Exemption status should always be confirmed directly with MOHRE or your free-zone authority; this is not a substitute for legal advice.</p>
          </div>
          <div className="border border-border bg-card p-8 rounded-[1.25rem]">
            <p className="eyebrow-gold">Remediation service</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">If you're already flagged</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              We run a fixed-scope remediation: reconcile the last six SIF submissions against bank confirmations,
              identify the rejected or mismatched records, correct the underlying payroll data, and manage the
              MOHRE communication needed to lift a suspension.
            </p>
            <div className="mt-6">
              <ButtonLink to="/contact">Request remediation support</ButtonLink>
            </div>
          </div>
        </div>
      </PlatedSection>

      
      <ExecutivePass id="wage-protection-system" />

      <PlatedSection className="surface-ink-gradient" seed="capabilities.wage-protection-system.tsx:1" variant={1}>
        <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:py-20">
          <p className="eyebrow-invert">Related capabilities</p>
          <h2 className="mt-3 text-2xl font-bold text-ink-foreground sm:text-3xl">WPS compliance sits on top of a payroll process that has to be right first.</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/capabilities/payroll-management" className="border border-ink-muted/50 px-5 py-3 text-ink-foreground hover:border-gold hover:text-gold rounded-full">Payroll Management</Link>
            <Link to="/capabilities/labour-law-compliance" className="border border-ink-muted/50 px-5 py-3 text-ink-foreground hover:border-gold hover:text-gold rounded-full">Labour Law Compliance</Link>
            <Link to="/contact" className="border border-ink-foreground bg-ink-foreground px-5 py-3 text-ink hover:bg-transparent hover:text-ink-foreground rounded-full">Talk to us</Link>
          </div>
        </div>
      </PlatedSection>    <FeatureSplitRows eyebrow="Wage Protection System" title="How we engage" items={[{ category: "01", title: "Brief", body: "Scope before approach.", image: "/images/photos/strategy-session.jpg", alt: "Brief", href: { label: "Contact", to: "/contact" } }, { category: "02", title: "Evidence", body: "Shortlist the room can fund.", image: "/images/photos/exec-team-meeting.jpg", alt: "Evidence", href: { label: "Contact", to: "/contact" } }, { category: "03", title: "Handover", body: "Support that sticks.", image: "/images/photos/workshop-wall.jpg", alt: "Handover", href: { label: "Contact", to: "/contact" } }]} />
<TalentCommunityBand />
    </Layout>
  );
}
