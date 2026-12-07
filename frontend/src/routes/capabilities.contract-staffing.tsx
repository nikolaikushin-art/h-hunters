import { KitMark } from "@/components/site/editorial-kit";
import { ThinPromoSplit, CareerStoryBand } from "@/components/site/institutional-panels";
import { OpeningSequence } from "@/components/site/opening-kit";

import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Breadcrumbs, ButtonLink, CheckList } from "@/components/site/ui";
import { studio } from "@/lib/studio";
import { photos } from "@/lib/photos";
import { ExecutivePass } from "@/components/site/executive";
import { AskRegister } from "@/components/site/publication";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/contract-staffing")({
  component: ContractStaffing,
  head: () => ({
    meta: [
      { title: "Contract & Temp Staffing UAE | Payroll, Visa, WPS | H-Hunters" },
      {
        name: "description",
        content:
          "Contract and temporary staffing with full UAE sponsorship: worker lifecycle, payroll and WPS mechanics, cost model and compliance checklist against MOHRE rules.",
      },
      { property: "og:title", content: "Contract & Temporary Staffing | H-Hunters" },
      {
        property: "og:description",
        content: "Employer-of-record and contract staffing with visa sponsorship, WPS payroll and gratuity carried by us.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.warehouseOps },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.warehouseOps },
    ],
    links: [
      { rel: "canonical", href: "https://www.h-hunters.ae/capabilities/contract-staffing" },
    ],
  }),
});

const comparison = [
  { row: "Who holds the employment visa", perm: "Your company", cont: "H-Hunters (or EOR entity)" },
  { row: "WPS payroll registration", perm: "Your company's establishment card", cont: "Carried on our licence" },
  { row: "End-of-service gratuity liability", perm: "Accrued on your balance sheet", cont: "Accrued and settled by us" },
  { row: "Notice / termination process", perm: "Your HR team manages exit", cont: "We manage exit and demobilisation" },
  { row: "Typical commitment", perm: "Open-ended", cont: "1–24 months, renewable" },
  { row: "Best suited to", perm: "Core, ongoing headcount", cont: "Projects, peaks, cover, market testing" },
];

const lifecycle = [
  { stage: "Scope", day: "Day 0", detail: "Role, site, duration and working pattern confirmed against the compliance framework it must sit inside." },
  { stage: "Offer & contract", day: "Day 1–3", detail: "Compliant fixed-term contract issued in Arabic and English per MOHRE format." },
  { stage: "Visa processing", day: "Day 3–15", detail: "Entry permit, status change or transfer, medical fitness test and Emirates ID application." },
  { stage: "Medical & Emirates ID", day: "Day 10–20", detail: "Medical fitness test (communicable disease screening) then biometrics for the Emirates ID card." },
  { stage: "Labour card & mobilisation", day: "Day 15–25", detail: "MOHRE labour card issued; contractor mobilised to site under our sponsorship." },
  { stage: "Active assignment", day: "Ongoing", detail: "Monthly WPS salary transfer, timesheet approval, leave tracking and insurance renewal." },
  { stage: "Extension or conversion", day: "Month 3+", detail: "Renewal, extension, or a pre-agreed conversion to your direct permanent payroll." },
  { stage: "Demobilisation", day: "End of term", detail: "Gratuity calculation and settlement, visa cancellation, exit clearance within statutory timelines." },
];

const costModel = [
  { line: "Base salary", note: "As agreed with the contractor" },
  { line: "Visa & Emirates ID processing", note: "One-time, amortised across the contract term" },
  { line: "Medical insurance", note: "Statutory minimum or enhanced, per client specification" },
  { line: "End-of-service gratuity accrual", note: "21 days' basic salary per year (first 5 years), 30 days thereafter" },
  { line: "WPS administration & payroll run", note: "Monthly, included in the management fee" },
  { line: "Management fee", note: "A fixed mark-up on cost, agreed before mobilisation" },
];

function ContractStaffing() {
  return (
    <Layout>
      {/* Full-bleed image hero */}
      <section className="relative h-[62vh] min-h-[440px] w-full overflow-hidden">
        <img loading="lazy" decoding="async" src={photos.warehouseOps} alt="Contract operations team working on an industrial site" className="absolute inset-0 h-full w-full object-cover" />
        <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
        <div className="relative flex h-full max-w-6xl flex-col justify-end px-5 pb-16 mx-auto">
          <Breadcrumbs items={[{ label: "Capabilities", to: "/services" }, { label: "Contract Staffing" }]} />
          <p className="eyebrow-invert mt-6">Talent Acquisition — Operational Model</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.05] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.55)] sm:text-6xl">
            Capacity when you need it, compliance while you have it.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-muted">
            Contract, temporary and employer-of-record staffing with sponsorship, WPS payroll
            and gratuity carried on our licence — invoiced to you as one consolidated rate.
          </p>
        </div>
      </section>
      <OpeningSequence />


      {/* Contract vs permanent comparison table */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-24" seed="capabilities.contract-staffing.tsx:0" variant={0}>
        <p className="eyebrow-gold">Model comparison</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">Contract staffing vs. direct permanent employment.</h2>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <th className="py-3 pr-4"> </th>
                <th className="py-3 pr-4">Direct permanent</th>
                <th className="py-3">Contract staffing (H-Hunters)</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.row} className="border-b border-border align-top">
                  <td className="py-4 pr-4 font-semibold">{row.row}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{row.perm}</td>
                  <td className="py-4 text-muted-foreground">{row.cont}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PlatedSection>

      {/* Worker lifecycle timeline */}
      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.contract-staffing.tsx:1" variant={1}>
        <div className="mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow-gold">Worker lifecycle</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">From scoping to demobilisation.</h2>
          <div className="mt-14 space-y-0">
            {lifecycle.map((l, i) => (
              <div key={l.stage} className="grid gap-2 border-l-2 border-border py-6 pl-8 relative sm:grid-cols-[140px_180px_1fr]">
                <span className="absolute -left-[7px] top-7 h-3 w-3 rounded-full bg-foreground" aria-hidden />
                <span className="font-display text-sm font-bold text-gold-deep"><KitMark /></span>
                <div>
                  <p className="font-semibold">{l.stage}</p>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{l.day}</p>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{l.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      {/* Payroll & visa sponsorship mechanics */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-24" seed="capabilities.contract-staffing.tsx:2" variant={2}>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow-gold">Mechanics</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Payroll and visa sponsorship, explained.</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Every contractor is employed under our MOHRE-registered establishment and paid
              through our Wage Protection System (WPS) account. Salaries are transferred
              through a bank, exchange house or financial institution approved by the UAE
              Central Bank, on the date specified in the contract, every month, without
              exception. Late or short transfers trigger MOHRE penalties, which is why WPS
              compliance is run centrally by our payroll team rather than left to the client.
            </p>
          </div>
          <div>
            <p className="eyebrow-gold">What we carry</p>
            <div className="mt-4">
              <CheckList
                items={[
                  "Employment visa, entry permit and status change processing",
                  "Medical fitness test and Emirates ID application",
                  "MOHRE labour card issuance and renewal",
                  "Monthly WPS salary transfer and payslip issuance",
                  "Statutory medical insurance and workers' compensation",
                  "End-of-service gratuity accrual and settlement",
                ]}
              />
            </div>
          </div>
        </div>
      </PlatedSection>

      {/* Cost model breakdown */}
      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.contract-staffing.tsx:3" variant={3}>
        <div className="mx-auto max-w-5xl px-5 py-24">
          <p className="eyebrow-gold">Cost model</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">What sits inside the fully-loaded rate.</h2>
          <div className="mt-10 divide-y divide-border">
            {costModel.map((c) => (
              <div key={c.line} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                <span className="font-semibold">{c.line}</span>
                <span className="text-sm text-muted-foreground">{c.note}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            We return a fully-loaded quote — salary, statutory cost and management fee shown
            as a single number — within two working days of receiving role details.
          </p>
        </div>
      </PlatedSection>

      {/* Compliance checklist */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-24" seed="capabilities.contract-staffing.tsx:4" variant={4}>
        <p className="eyebrow-gold">Compliance checklist</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">Every contractor mobilisation is verified against this list.</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {[
            "MOHRE work permit issued before start date",
            "Employment contract signed in Arabic and English",
            "Medical fitness test completed and cleared",
            "Emirates ID application submitted within 30 days of entry",
            "Labour card active for the full assignment duration",
            "WPS registration confirmed before first salary run",
            "Medical insurance policy active from day one",
            "Gratuity accrual calculated monthly, not estimated at exit",
          ].map((c) => (
            <div key={c} className="flex items-start gap-3 border border-border p-4 text-sm text-muted-foreground rounded-[1.25rem]">
              <span className="mt-0.5 font-display text-xs font-bold text-gold-deep">✓</span>
              {c}
            </div>
          ))}
        </div>
      </PlatedSection>

      <AskRegister
        invert
        title="Before you mobilise a contract team."
        items={[
          { q: "What is the minimum contract length?", a: "One month for temporary cover; project deployments typically run three to twenty-four months." },
          { q: "Can we convert a contractor to permanent?", a: "Yes — conversion fees and notice terms are agreed at the outset so there is no dispute at exit." },
          { q: "Do you cover Saudi Arabia and Qatar?", a: "Yes, through partner entities holding equivalent MOHRE-standard compliance." },
          { q: "Who is liable if WPS payment is late?", a: "We carry that liability. WPS transfers run on our registered establishment, not the client's." },
        ]}
      />

      {/* Inline enquiry / related services footer */}
      <ExecutivePass id="contract-staffing" />

      <PlatedSection className="mx-auto max-w-6xl px-5 py-24" seed="capabilities.contract-staffing.tsx:5" variant={5}>
        <div className="grid gap-10 border border-border p-10 lg:grid-cols-[1fr_auto] lg:items-center rounded-[1.25rem]">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Cover the peak without carrying it all year.</h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Tell us the roles, sites and dates. We return a fully-loaded, compliant rate
              within two working days.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Related: <Link to="/capabilities/volume-hiring" className="underline hover:text-foreground">Volume Hiring</Link> · <Link to="/capabilities/international-recruitment" className="underline hover:text-foreground">International Recruitment</Link>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <ButtonLink to="/contact">Request a quote</ButtonLink>
            <ButtonLink to="/employers" variant="outline">Speak to our team</ButtonLink>
          </div>
        </div>
      </PlatedSection>    <ThinPromoSplit kicker="Practice" title="Contract Staffing" body="Institutional process with named accountability." href={{ label: "Contact", to: "/contact" }} image="/images/photos/strategy-session.jpg" imageAlt="Contract Staffing" />
<CareerStoryBand title="Contract Staffing" />
    </Layout>
  );
}
