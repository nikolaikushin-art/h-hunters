import { KitMark } from "@/components/site/editorial-kit";
import { TaggedInsightRow, WorkAreaCards } from "@/components/site/institutional-panels";
import { OpeningSequence } from "@/components/site/opening-kit";

import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Breadcrumbs, ButtonLink } from "@/components/site/ui";
import { studio } from "@/lib/studio";
import { ExecutivePass } from "@/components/site/executive";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/visa-pro-services")({
  component: VisaProServices,
  head: () => ({
    meta: [
      { title: "Visa & PRO Services UAE | H-Hunters" },
      {
        name: "description",
        content:
          "UAE employment visa lifecycle, document checklists, mainland vs free zone vs DIFC/ADGM comparison, indicative timelines and PRO retainer options.",
      },
      { property: "og:title", content: "Visa & PRO Services | H-Hunters" },
      {
        property: "og:description",
        content: "Entry permit to Emirates ID: the visa lifecycle, documentation and government fee ranges for UAE employment visas.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: studio.visaHall },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: studio.visaHall },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/visa-pro-services" }],
  }),
});

const lifecycle = [
  { n: "01", title: "Entry permit", body: "Employer applies for an entry permit against the employee's offer and quota allocation before travel or status change." },
  { n: "02", title: "Change of status / entry", body: "Employee enters the UAE on the permit, or changes status if already resident on a visit or other visa." },
  { n: "03", title: "Medical fitness test", body: "Mandatory medical screening (including communicable disease testing) at an approved centre." },
  { n: "04", title: "Emirates ID application", body: "Biometrics captured and Emirates ID application lodged with the Federal Authority for Identity and Citizenship." },
  { n: "05", title: "Visa stamping", body: "Residence visa stamped in the passport, finalising the employee's legal residency tied to the sponsoring employer." },
  { n: "06", title: "Labour contract registration", body: "MOHRE or free-zone labour contract registered, activating WPS eligibility and work permit status." },
];

const docsByCategory = [
  { category: "Standard employee (mainland)", docs: "Passport copy, photo, offer letter, educational certificate (attested for some roles), entry permit" },
  { category: "Free zone employee", docs: "Passport copy, photo, offer letter, free zone establishment card reference, entry permit" },
  { category: "Executive / investor visa", docs: "Passport copy, photo, attested degree, board resolution or MOA extract, bank reference (some categories)" },
  { category: "Dependent (spouse/child)", docs: "Passport copy, marriage/birth certificate (attested), sponsor's salary certificate, tenancy contract" },
];

const comparison = [
  { row: "Sponsoring entity", mainland: "MOHRE-licensed mainland company", freezone: "Free zone authority (e.g. JAFZA, DMCC)", difc: "DIFC/ADGM registrar (common law jurisdictions)" },
  { row: "Governing employment law", mainland: "UAE Federal Labour Law (Decree-Law 33/2021)", freezone: "UAE Federal Labour Law, free-zone regulations layered on top", difc: "DIFC Employment Law No. 2 of 2019 / ADGM Employment Regulations" },
  { row: "Work location restriction", mainland: "Anywhere in the UAE", freezone: "Primarily within the free zone unless dual-licensed", difc: "Primarily within the financial free zone" },
  { row: "Typical visa quota basis", mainland: "Office/warehouse space (EJARI) and activity", freezone: "Facility package tier (flexi-desk, office size)", difc: "Office lease within the centre" },
];

const timelines = [
  { stage: "Entry permit issuance", days: "2–5 working days" },
  { stage: "Medical test result", days: "1–3 working days" },
  { stage: "Emirates ID biometrics to card ready", days: "5–10 working days" },
  { stage: "Visa stamping", days: "2–5 working days" },
  { stage: "End-to-end (new hire, offshore)", days: "3–5 weeks, indicative" },
];

function VisaProServices() {
  return (
    <Layout>
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-[100rem] gap-10 px-5 md:px-8 lg:px-10 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <Breadcrumbs items={[{ label: "Capabilities", to: "/consultancy" }, { label: "Visa & PRO Services" }]} />
            <p className="eyebrow-gold mt-8">Government Relations — Immigration</p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.05] sm:text-6xl">
              Visa and PRO services, mapped stage by stage from entry permit to Emirates ID.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              We run the employment visa lifecycle for mainland, free zone and financial free zone employers,
              managing government touchpoints, document assembly and renewal cycles so HR teams aren't tracking
              typing centre queues manually.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink to="/contact">Request a PRO scoping call</ButtonLink>
              <ButtonLink to="/employers" variant="outline">For employers</ButtonLink>
            </div>
          </div>
          <div className="overflow-hidden">
            <img decoding="async" src={studio.visaHall} alt="Traveller moving through an airport terminal" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>
      <OpeningSequence />


      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.visa-pro-services.tsx:0" variant={0}>
        <p className="eyebrow-gold">Process</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">The visa lifecycle, in six stages</h2>
        <div className="relative mt-14 hidden sm:block">
          <div className="absolute left-0 right-0 top-6 h-px bg-border" aria-hidden />
          <div className="grid grid-cols-6 gap-4">
            {lifecycle.map((s) => (
              <div key={s.n} className="relative pt-0">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-foreground bg-background font-display text-sm font-bold">{s.n}</div>
                <p className="mt-4 text-sm font-semibold">{s.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 space-y-6 sm:hidden">
          {lifecycle.map((s) => (
            <div key={s.n} className="flex gap-4 border-t border-border pt-6 first:border-t-0 first:pt-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground font-display text-sm font-bold">{s.n}</div>
              <div>
                <p className="text-sm font-semibold">{s.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </PlatedSection>

      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.visa-pro-services.tsx:1" variant={1}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <p className="eyebrow-gold">Documentation</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">Checklist by category</h2>
          <ol className="mt-12">
            {docsByCategory.map((d, i) => (
              <li
                key={d.category}
                className="grid gap-4 border-t border-border py-7 last:border-b sm:grid-cols-[4.5rem_18rem_1fr] sm:items-baseline"
              >
                <span className="font-display text-xl text-burgundy"><KitMark /></span>
                <h3 className="font-sans text-base font-semibold">{d.category}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{d.docs}</p>
              </li>
            ))}
          </ol>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.visa-pro-services.tsx:2" variant={2}>
        <p className="eyebrow-gold">Jurisdiction comparison</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">Mainland vs free zone vs DIFC/ADGM</h2>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-foreground text-left text-xs uppercase tracking-[0.14em]">
                <th className="py-3 pr-4"> </th>
                <th className="py-3 pr-4">Mainland</th>
                <th className="py-3 pr-4">Free zone</th>
                <th className="py-3">DIFC / ADGM</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((c) => (
                <tr key={c.row} className="border-b border-border">
                  <td className="py-4 pr-4 font-medium">{c.row}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{c.mainland}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{c.freezone}</td>
                  <td className="py-4 text-muted-foreground">{c.difc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PlatedSection>

      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.visa-pro-services.tsx:3" variant={3}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow-gold">Timelines</p>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Indicative processing windows</h2>
              <dl className="mt-6 divide-y divide-border border-y border-border">
                {timelines.map((t) => (
                  <div key={t.stage} className="flex items-center justify-between py-4">
                    <dt className="text-sm">{t.stage}</dt>
                    <dd className="font-display text-sm font-semibold text-gold-deep">{t.days}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-muted-foreground">
                Timelines and government fees vary by emirate, free zone authority and nationality, and change
                periodically with government policy. Treat these as planning indications, not guarantees — we confirm
                current fees and turnaround at the point of engagement.
              </p>
            </div>
            <div>
              <p className="eyebrow-gold">Renewals & cancellations</p>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">The other half of the visa lifecycle</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Residence visas typically run for one, two or three years depending on category and sponsor type. We
                track expiry dates against a renewal calendar starting 90 days out, and manage cancellations —
                including final settlement coordination and labour card cancellation — so an employee's exit doesn't
                leave an open visa liability against the company.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                See <Link to="/capabilities/end-of-service-benefits" className="underline decoration-border underline-offset-4 hover:decoration-foreground">End-of-Service Benefits</Link> for the financial settlement that runs alongside a cancellation.
              </p>
            </div>
          </div>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-24" seed="capabilities.visa-pro-services.tsx:4" variant={4}>
        <p className="eyebrow-gold">Engagement</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">PRO retainer options</h2>
        <ol className="mt-12">
          {[
            { title: "Transactional", body: "Pay-per-transaction for one-off visa, renewal or cancellation cases. Suited to occasional or low-volume hiring." },
            { title: "Retainer", body: "Fixed monthly fee covering a defined transaction volume, a named PRO contact and a renewal-tracking dashboard." },
            { title: "Embedded", body: "On-site or dedicated PRO resource for high-volume employers managing continuous mobilisation." },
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
      <ExecutivePass id="visa-pro-services" />

      <PlatedSection className="surface-ink-gradient" seed="capabilities.visa-pro-services.tsx:5" variant={5}>
        <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:py-20">
          <h2 className="text-2xl font-bold text-ink-foreground sm:text-3xl">Tell us your headcount and hiring pace — we'll recommend a retainer tier.</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/contact" invert>Speak to our PRO team</ButtonLink>
            <ButtonLink to="/capabilities/labour-law-compliance" variant="outline" invert>Labour Law Compliance</ButtonLink>
          </div>
        </div>
      </PlatedSection>    <TaggedInsightRow title="Briefings" items={[{ tag: "Talent", title: "How boards read a shortlist", excerpt: "Scorecards that survive.", image: "/images/photos/strategy-session.jpg", alt: "T", href: { label: "Open", to: "/services" } }, { tag: "Process", title: "Systems that outlast projects", excerpt: "Design after handover.", image: "/images/photos/workshop-wall.jpg", alt: "P", href: { label: "Open", to: "/hr-solutions" } }, { tag: "Markets", title: "GCC appointments", excerpt: "Roles that moved a P&L.", image: "/images/photos/civic-building.jpg", alt: "M", href: { label: "Open", to: "/sectors" } }]} />
<WorkAreaCards items={[{ label: "Search", href: { label: "Search", to: "/capabilities/executive-search" } }, { label: "HR", href: { label: "HR", to: "/hr-solutions" } }, { label: "Real estate", href: { label: "RE", to: "/real-estate" } }, { label: "Domestic", href: { label: "Domestic", to: "/domestic-staffing" } }]} />
    </Layout>
  );
}
