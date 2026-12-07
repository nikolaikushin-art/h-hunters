import { KitMark } from "@/components/site/editorial-kit";
import { ImpactStatCards, ThinPromoSplit } from "@/components/site/institutional-panels";

import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink, CheckList } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { ExecutivePass } from "@/components/site/executive";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/end-of-service-benefits")({
  component: EndOfServiceBenefits,
  head: () => ({
    meta: [
      { title: "End-of-Service Benefits (Gratuity) UAE | H-Hunters" },
      {
        name: "description",
        content:
          "UAE gratuity calculation under Federal Decree-Law 33/2021: worked examples, unpaid leave and resignation treatment, final settlement checklist and DEWS.",
      },
      { property: "og:title", content: "End-of-Service Benefits (Gratuity) | H-Hunters" },
      {
        property: "og:description",
        content: "Worked gratuity calculations, resignation treatment and final settlement checklist under UAE's 2022 Labour Law.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.hrPaperwork },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.hrPaperwork },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/end-of-service-benefits" }],
  }),
});

const worked = [
  { years: "2 years", basic: "AED 10,000", entitlement: "21 days per year", calc: "10,000 / 30 × 21 × 2", result: "AED 14,000" },
  { years: "5 years", basic: "AED 10,000", entitlement: "21 days per year (years 1–5)", calc: "10,000 / 30 × 21 × 5", result: "AED 35,000" },
  { years: "8 years", basic: "AED 10,000", entitlement: "21 days (yrs 1–5) + 30 days (yrs 6–8)", calc: "(10,000/30×21×5) + (10,000/30×30×3)", result: "AED 65,000" },
  { years: "12 years", basic: "AED 15,000", entitlement: "21 days (yrs 1–5) + 30 days (yrs 6–12)", calc: "(15,000/30×21×5) + (15,000/30×30×7)", result: "AED 157,500, capped check applied" },
];

const settlementChecklist = [
  "Final gratuity calculation reconciled against last drawn basic salary",
  "Outstanding annual leave days paid out at the daily rate",
  "Unpaid loans, advances or company property deductions applied",
  "Notice period pay or shortfall settled per the employment contract",
  "Visa cancellation and labour card cancellation processed",
  "End-of-service savings scheme (e.g. DEWS) contribution reconciled and closed",
  "Full and final settlement letter issued within 14 days of contract end, per Federal Decree-Law 33/2021",
];

function EndOfServiceBenefits() {
  return (
    <Layout>
      <PageHero
        eyebrow="Calculation & Compliance — Gratuity"
        title="End-of-service gratuity, calculated the way MOHRE expects it on a labour dispute file."
        intro="Gratuity for private-sector employees is governed by Federal Decree-Law No. 33 of 2021 and its executive regulations. We calculate, reconcile and pay end-of-service benefits as part of every offboarding we run, and audit historical gratuity accruals for employers preparing for a sale, audit or restructure."
        image={photos.hrPaperwork}
        imageAlt="End-of-service settlement paperwork under review"
        breadcrumbs={[{ label: "Capabilities", to: "/consultancy" }, { label: "End-of-Service Benefits" }]}
      />

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="eyebrow-gold">The rule</p>
          <ol className="mt-12">
            {[
              { title: "21 days", body: "Basic salary per year of service, for each of the first five years of continuous employment." },
              { title: "30 days", body: "Basic salary per year of service for each year beyond the fifth year of continuous employment." },
              { title: "2 years' pay", body: "The overall cap: total gratuity may not exceed two years' worth of the employee's final basic salary." },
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
          <p className="mt-6 max-w-3xl text-xs text-muted-foreground">
            Gratuity is calculated on basic salary only, excluding allowances, commission and bonuses, and requires a
            minimum of one full year of continuous service to accrue. These figures are indicative of the statutory
            formula and are not a substitute for a legal or MOHRE reading of your specific contract.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <p className="eyebrow-gold">Worked examples</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">Sample gratuity calculations</h2>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-foreground text-left text-xs uppercase tracking-[0.14em]">
                <th className="py-3 pr-4">Service length</th>
                <th className="py-3 pr-4">Final basic salary</th>
                <th className="py-3 pr-4">Entitlement basis</th>
                <th className="py-3 pr-4">Calculation</th>
                <th className="py-3">Indicative result</th>
              </tr>
            </thead>
            <tbody>
              {worked.map((w) => (
                <tr key={w.years} className="border-b border-border">
                  <td className="py-4 pr-4 font-medium">{w.years}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{w.basic}/month</td>
                  <td className="py-4 pr-4 text-muted-foreground">{w.entitlement}</td>
                  <td className="py-4 pr-4 font-mono text-xs text-muted-foreground">{w.calc}</td>
                  <td className="py-4 font-semibold text-gold-deep">{w.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Illustrative figures only, calculated against the statutory formula in isolation; actual entitlement depends on contract terms, cap application and any deductions permitted by law.</p>
      </section>

      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.end-of-service-benefits.tsx:0" variant={0}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow-gold">Resignation & unpaid leave</p>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">How termination reason affects the number</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Under the 2022 law, the distinction between "limited" and "unlimited" contracts was largely
                superseded by a single fixed-term contract model capped at three years and renewable. Gratuity now
                applies consistently on resignation or termination once one year of service is completed, subject to
                the accrual scale above.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Periods of unpaid leave are excluded from the continuous-service calculation used to compute
                gratuity — the service period is effectively extended by the unpaid days for calculation purposes,
                and gratuity does not accrue against days not actively worked or on paid leave.
              </p>
            </div>
            <div>
              <p className="eyebrow-gold">DEWS & savings schemes</p>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Where an employer runs an alternative scheme</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Some employers, particularly in DIFC, participate in structured end-of-service savings schemes such
                as DEWS (DIFC Employee Workplace Savings), which replace the traditional gratuity accrual with
                monthly employer (and optional employee) contributions invested on the employee's behalf.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Where a scheme is in place we reconcile monthly contribution statements against payroll, confirm
                vesting and process a scheme exit alongside the final settlement rather than a lump-sum gratuity
                calculation.
              </p>
            </div>
          </div>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-5xl px-5 py-20 sm:py-24" seed="capabilities.end-of-service-benefits.tsx:1" variant={1}>
        <p className="eyebrow-gold">Offboarding</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">Final settlement checklist</h2>
        <div className="mt-8">
          <CheckList items={settlementChecklist} />
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          This is an operational checklist, not legal guidance — always confirm settlement terms against the specific
          employment contract and current MOHRE/free-zone rules, or seek independent legal counsel for contested cases.
        </p>
      </PlatedSection>
      <ExecutivePass id="end-of-service-benefits" />

      <PlatedSection className="surface-ink-gradient" seed="capabilities.end-of-service-benefits.tsx:2" variant={2}>
        <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:py-20">
          <h2 className="text-2xl font-bold text-ink-foreground sm:text-3xl">Need a gratuity liability audited across your whole workforce?</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-muted">We reconcile historical accruals against actual contracts before a sale, audit or system migration.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/contact" invert>Request a gratuity audit</ButtonLink>
            <ButtonLink to="/capabilities/payroll-management" variant="outline" invert>Payroll Management</ButtonLink>
          </div>
          <p className="mt-8 text-sm">
            <Link to="/capabilities/labour-law-compliance" className="underline decoration-ink-muted/40 underline-offset-4 hover:decoration-gold">See also: Labour Law Compliance →</Link>
          </p>
        </div>
      </PlatedSection>    <ImpactStatCards items={[{ value: "48h", label: "Response", image: "/images/photos/strategy-session.jpg", alt: "R" }, { value: "12mo", label: "Guarantee", image: "/images/photos/exec-team-meeting.jpg", alt: "G" }, { value: "1", label: "Named lead", image: "/images/photos/workshop-wall.jpg", alt: "L" }]} />
<ThinPromoSplit kicker="Practice" title="End Of Service Benefits" body="Institutional process with named accountability." href={{ label: "Contact", to: "/contact" }} image="/images/photos/strategy-session.jpg" imageAlt="End Of Service Benefits" />
    </Layout>
  );
}
