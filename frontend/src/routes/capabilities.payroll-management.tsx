import { TopicChipGrid, BrandNarrativeCta } from "@/components/site/institutional-panels";

import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink, CheckList } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { ExecutivePass } from "@/components/site/executive";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/payroll-management")({
  component: PayrollManagement,
  head: () => ({
    meta: [
      { title: "Payroll Management UAE | H-Hunters" },
      {
        name: "description",
        content:
          "Monthly payroll operating calendar, controls, payslip anatomy and service tiers for UAE payroll management, run in step with WPS reporting.",
      },
      { property: "og:title", content: "Payroll Management UAE | H-Hunters" },
      {
        property: "og:description",
        content: "Cut-off to payslip: the payroll operating calendar, controls and segregation of duties we run for UAE employers.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.financeDesk2 },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.financeDesk2 },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/payroll-management" }],
  }),
});

const calendar = [
  { day: "D-5", stage: "Cut-off", detail: "New joiners, leavers, salary changes and bank detail updates locked for the cycle." },
  { day: "D-4", stage: "Variable inputs", detail: "Overtime, on-call allowances, commission, expense claims and unpaid-leave deductions collected from line managers." },
  { day: "D-3", stage: "Validation", detail: "Gross-to-net calculated; exceptions (negative net pay, duplicate bank IBANs, missing Emirates ID) flagged for review." },
  { day: "D-2", stage: "Approval", detail: "Payroll register signed off by a second approver independent of the preparer, per our segregation-of-duties model." },
  { day: "D-1", stage: "SIF generation", detail: "Salary Information File built to Central Bank / MOHRE specification and transmitted via the employer's WPS agent bank." },
  { day: "D0", stage: "Disbursement", detail: "Funds released to the agent bank; WPS confirmation file reconciled against the payroll register line by line." },
  { day: "D+1", stage: "Payslips", detail: "Digital payslips issued to each employee with a full breakdown of earnings, deductions and year-to-date totals." },
  { day: "D+2", stage: "Reporting", detail: "Cost-centre journal, GL upload file and management payroll summary delivered to finance." },
];

const controls = [
  { duty: "Data entry (new joiners, changes)", role: "Payroll Officer", check: "Source document required for every change" },
  { duty: "Calculation & exception review", role: "Payroll Team Lead", check: "Four-eyes review of all exceptions over AED 500" },
  { duty: "Register approval", role: "HR Manager / Finance Controller", check: "Cannot be the preparer of the same cycle" },
  { duty: "SIF transmission", role: "Payroll Team Lead", check: "Bank confirmation matched to register total" },
  { duty: "Bank mandate changes", role: "Finance Controller only", check: "Dual authorisation, verbal callback to employee" },
  { duty: "Payslip issuance", role: "System-generated", check: "No manual edits post-approval" },
];

const tiers = [
  { name: "Managed Payroll — Essential", headcount: "Up to 50", scope: "Monthly run, WPS filing, payslips, statutory reporting", sla: "5 business-day cycle" },
  { name: "Managed Payroll — Standard", headcount: "51–250", scope: "Essential plus multi-entity consolidation, GL integration, leave & EOS accruals", sla: "4 business-day cycle" },
  { name: "Managed Payroll — Enterprise", headcount: "250+", scope: "Standard plus dedicated payroll lead, custom approval workflow, board reporting pack", sla: "3 business-day cycle, dedicated escalation line" },
];

function PayrollManagement() {
  return (
    <Layout>
      <PageHero
        eyebrow="HR Solutions — Payroll Operations"
        title="Payroll management run to a fixed operating calendar, not a spreadsheet deadline."
        intro="We operate monthly payroll for UAE employers against a documented cycle: cut-off, variable inputs, validation, approval, WPS submission and payslip issuance — with segregation of duties built into every stage so no single person can create and approve the same payment."
        image={photos.financeDesk2}
        imageAlt="Payroll register prepared under dual-control review"
        breadcrumbs={[{ label: "Capabilities", to: "/consultancy" }, { label: "Payroll Management" }]}
      />
      <PlatedSection className="border-b border-border" seed="capabilities.payroll-management.tsx:0" variant={0}>
        <div className="mx-auto max-w-6xl px-5 py-12">
          <dl className="grid grid-cols-2 gap-6">
            <div>
              <dt className="font-display text-3xl font-bold">8</dt>
              <dd className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Stage payroll cycle</dd>
            </div>
            <div>
              <dt className="font-display text-3xl font-bold">3-5d</dt>
              <dd className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Cycle length by tier</dd>
            </div>
          </dl>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.payroll-management.tsx:1" variant={1}>
        <p className="eyebrow-gold">What we run</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">Monthly payroll operating calendar</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <div className="mt-12 space-y-0">
          {calendar.map((c, i) => (
            <div key={c.day} className="grid grid-cols-[5rem_1fr] gap-6 border-t border-border py-6 first:border-t-0 sm:grid-cols-[6rem_10rem_1fr]">
              <div className="font-display text-2xl font-bold text-gold-deep">{c.day}</div>
              <div className="hidden text-sm font-semibold uppercase tracking-[0.14em] sm:block">{c.stage}</div>
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.14em] sm:hidden">{c.stage}</div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </PlatedSection>

      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.payroll-management.tsx:2" variant={2}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <p className="eyebrow-gold">Governance</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">Controls & segregation of duties</h2>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            No individual holds both the ability to change payroll data and the authority to approve payment. Every
            control below maps to a specific stage of the calendar above.
          </p>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  <th className="py-3 pr-4">Duty</th>
                  <th className="py-3 pr-4">Responsible role</th>
                  <th className="py-3">Control</th>
                </tr>
              </thead>
              <tbody>
                {controls.map((c) => (
                  <tr key={c.duty} className="border-b border-border">
                    <td className="py-4 pr-4 font-medium">{c.duty}</td>
                    <td className="py-4 pr-4 text-muted-foreground">{c.role}</td>
                    <td className="py-4 text-muted-foreground">{c.check}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.payroll-management.tsx:3" variant={3}>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow-gold">Payslip anatomy</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Every line on the payslip is traceable to source</h2>
            <p className="mt-5 text-muted-foreground">
              Each payslip we issue itemises basic salary, housing and transport allowances, overtime, commission,
              statutory deductions and year-to-date totals — reconciled against the approved payroll register before
              release, so nothing appears on a payslip that was not signed off.
            </p>
            <div className="mt-6">
              <CheckList
                items={[
                  "Basic salary and fixed allowances (housing, transport)",
                  "Variable pay: overtime, commission, on-call, expense reimbursements",
                  "Deductions: unpaid leave, loan repayments, statutory items",
                  "Employer WPS reference and SIF batch ID for audit trail",
                  "Year-to-date gross, net and end-of-service accrual balance",
                ]}
              />
            </div>
          </div>
          <div className="border border-border bg-card p-8 rounded-[1.25rem]">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Sample payslip panel</p>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-border pb-2"><span>Basic salary</span><span className="font-medium">AED 12,000</span></div>
              <div className="flex justify-between border-b border-border pb-2"><span>Housing allowance</span><span className="font-medium">AED 4,000</span></div>
              <div className="flex justify-between border-b border-border pb-2"><span>Overtime (6.5 hrs)</span><span className="font-medium">AED 487</span></div>
              <div className="flex justify-between border-b border-border pb-2 text-muted-foreground"><span>Unpaid leave (1 day)</span><span>- AED 400</span></div>
              <div className="flex justify-between pt-1 font-semibold"><span>Net pay</span><span>AED 16,087</span></div>
            </div>
          </div>
        </div>
      </PlatedSection>

      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.payroll-management.tsx:4" variant={4}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="eyebrow-gold">Data security</p>
          <h2 className="mt-4 max-w-2xl text-2xl font-bold sm:text-3xl">Salary data is confidential by default</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Payroll data is held on access-controlled systems, restricted to named payroll and finance staff, with
            every SIF submission and bank mandate change logged against the individual who actioned it. We retain
            payroll records for the periods required under UAE law and provide audit extracts on request without
            exposing unrelated employee data.
          </p>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.payroll-management.tsx:5" variant={5}>
        <p className="eyebrow-gold">Engagement models</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">Service tiers by headcount</h2>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-foreground text-left text-xs uppercase tracking-[0.14em]">
                <th className="py-3 pr-4">Tier</th>
                <th className="py-3 pr-4">Headcount</th>
                <th className="py-3 pr-4">Scope</th>
                <th className="py-3">Cycle SLA</th>
              </tr>
            </thead>
            <tbody>
              {tiers.map((t) => (
                <tr key={t.name} className="border-b border-border">
                  <td className="py-4 pr-4 font-medium">{t.name}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{t.headcount}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{t.scope}</td>
                  <td className="py-4 text-muted-foreground">{t.sla}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Figures are indicative service parameters, confirmed per engagement; they do not constitute a binding quotation.
        </p>
      </PlatedSection>
      <ExecutivePass id="payroll-management" />

      <PlatedSection className="surface-ink-gradient" seed="capabilities.payroll-management.tsx:6" variant={6}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <p className="eyebrow-invert">Related capabilities</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/capabilities/wage-protection-system" className="text-ink-foreground underline decoration-ink-muted/40 underline-offset-4 hover:decoration-gold">Wage Protection System</Link></li>
                <li><Link to="/capabilities/end-of-service-benefits" className="text-ink-foreground underline decoration-ink-muted/40 underline-offset-4 hover:decoration-gold">End-of-Service Benefits</Link></li>
                <li><Link to="/capabilities/labour-law-compliance" className="text-ink-foreground underline decoration-ink-muted/40 underline-offset-4 hover:decoration-gold">Labour Law Compliance</Link></li>
              </ul>
            </div>
            <div className="sm:col-span-2">
              <p className="eyebrow-invert">Next step</p>
              <h2 className="mt-3 text-2xl font-bold text-ink-foreground sm:text-3xl">Send us your last payroll register — we'll show you the gaps in a call.</h2>
              <div className="mt-6 flex flex-wrap gap-4">
                <ButtonLink to="/contact" invert>Request a payroll review</ButtonLink>
                <ButtonLink to="/employers" variant="outline" invert>Talk to HR solutions</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </PlatedSection>    <TopicChipGrid eyebrow="Explore" title="Related" items={[{ label: "Search", href: { label: "Search", to: "/capabilities/executive-search" } }, { label: "HR", href: { label: "HR", to: "/hr-solutions" } }, { label: "Real estate", href: { label: "RE", to: "/real-estate" } }, { label: "Sectors", href: { label: "Sectors", to: "/sectors" } }]} />
<BrandNarrativeCta />
    </Layout>
  );
}
