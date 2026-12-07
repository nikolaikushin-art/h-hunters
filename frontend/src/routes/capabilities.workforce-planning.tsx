import { PromoSplitBand, TopicChipGrid } from "@/components/site/institutional-panels";

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { ExecutivePass } from "@/components/site/executive";
import { AskRegister } from "@/components/site/publication";
import { InkClose } from "@/components/site/institution";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/workforce-planning")({
  component: WorkforcePlanning,
  head: () => ({
    meta: [
      { title: "Workforce Planning | Headcount Forecasting | H-Hunters" },
      {
        name: "description",
        content:
          "Demand modelling, capability gap analysis, headcount budgeting and Emiratisation-aware build-buy-borrow strategy for GCC businesses.",
      },
      { property: "og:title", content: "Workforce Planning | H-Hunters" },
      {
        property: "og:description",
        content: "Know who you need, when, and what they will cost — scenario-modelled headcount plans across the UAE and GCC.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.planningBoard },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.planningBoard },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/workforce-planning" }],
  }),
});

const scenarios = {
  base: { label: "Base case", headcount: [120, 132, 141, 150], cost: "AED 2.1M added payroll", hires: 30 },
  upside: { label: "Upside", headcount: [120, 145, 168, 190], cost: "AED 4.3M added payroll", hires: 70 },
  contraction: { label: "Contraction", headcount: [120, 118, 112, 108], cost: "AED -0.9M payroll reduction", hires: -12 },
} as const;

const matrix = [
  { role: "Warehouse operatives", demand: "High", supply: "Adequate", route: "Buy — direct sourcing" },
  { role: "Emirati nationals (Nafis-eligible)", demand: "High", supply: "Low", route: "Build — graduate pipeline + Nafis incentive" },
  { role: "Mid-level finance", demand: "Medium", supply: "Adequate", route: "Buy — retained search" },
  { role: "Senior technology leadership", demand: "High", supply: "Scarce", route: "Borrow — interim, then buy" },
  { role: "Customer service (seasonal)", demand: "Seasonal spike", supply: "Adequate", route: "Borrow — flexible/outsourced staffing" },
];

function WorkforcePlanning() {
  const [scenario, setScenario] = useState<keyof typeof scenarios>("base");
  const s = scenarios[scenario];
  const max = Math.max(...Object.values(scenarios).flatMap((x) => x.headcount));

  return (
    <Layout>
      <PageHero
        eyebrow="HR Solutions · Forecasting"
        title="Know who you need, when, and what they will cost."
        intro="Demand modelling, capability gap analysis, headcount budgeting and build-buy-borrow strategy for the next twelve to thirty-six months — modelled against your actual commercial drivers, not last year's number plus ten per cent."
        image={photos.planningBoard}
        imageAlt="Leadership modelling headcount scenarios on a working board"
        breadcrumbs={[{ label: "Capabilities", to: "/consultancy" }, { label: "Workforce Planning" }]}
        actions={<ButtonLink to="/contact" invert>Build a first-pass model</ButtonLink>}
      />

      {/* Interactive scenario tabs with data bars */}
      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.workforce-planning.tsx:0" variant={0}>
        <div className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
          <p className="eyebrow-gold">Interactive</p>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Headcount scenarios, 36-month horizon</h2>
          <div className="mt-8 flex gap-2">
            {(Object.keys(scenarios) as (keyof typeof scenarios)[]).map((key) => (
              <button
                key={key}
                onClick={() => setScenario(key)}
                className={`border px-5 py-2.5 text-sm font-medium transition-colors ${
                  scenario === key
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-foreground hover:border-foreground"
                } rounded-full`}
              >
                {scenarios[key].label}
              </button>
            ))}
          </div>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_260px]">
            <div className="flex items-end gap-6 border-b border-border pb-2" style={{ height: "220px" }}>
              {s.headcount.map((v, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full bg-foreground transition-all duration-500"
                    style={{ height: `${(v / max) * 180}px` }}
                    aria-hidden
                  />
                  <span className="text-xs text-muted-foreground">Q{(i + 1) * 3}</span>
                  <span className="text-xs font-semibold">{v}</span>
                </div>
              ))}
            </div>
            <div className="space-y-4 border border-border p-6 rounded-[1.25rem]">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Net hires (36mo)</p>
                <p className="mt-1 font-display text-3xl font-bold">{s.hires > 0 ? `+${s.hires}` : s.hires}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Payroll impact</p>
                <p className="mt-1 text-sm font-medium">{s.cost}</p>
              </div>
            </div>
          </div>
        </div>
      </PlatedSection>

      {/* Demand drivers */}
      <PlatedSection className="mx-auto max-w-5xl px-5 py-16 sm:py-24" seed="capabilities.workforce-planning.tsx:1" variant={1}>
        <p className="eyebrow-gold">Inputs</p>
        <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">What drives the model</h2>
        <div className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {[
            "Revenue per head and service ratios by business line",
            "Contract pipeline and project award probability",
            "Seasonality — retail peak, hospitality occupancy, project mobilisation",
            "Licence and quota requirements set by MOHRE and free-zone authorities",
            "Attrition patterns by team, tenure and manager",
            "Internal promotion supply against role-level readiness",
          ].map((d) => (
            <p key={d} className="text-sm text-muted-foreground">— {d}</p>
          ))}
        </div>
      </PlatedSection>

      {/* Supply/demand matrix */}
      <PlatedSection className="border-y border-border" seed="capabilities.workforce-planning.tsx:2" variant={2}>
        <div className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
          <p className="eyebrow-gold">Matrix</p>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Supply & demand by role family</h2>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            Illustrative matrix from a recent GCC logistics and retail workforce plan, including Emiratisation
            (Nafis) pipeline considerations for mainland entities with 50+ staff.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  <th className="py-3 pr-4 font-medium">Role family</th>
                  <th className="py-3 pr-4 font-medium">Demand</th>
                  <th className="py-3 pr-4 font-medium">Supply</th>
                  <th className="py-3 font-medium">Route</th>
                </tr>
              </thead>
              <tbody>
                {matrix.map((m) => (
                  <tr key={m.role} className="border-b border-border">
                    <td className="py-4 pr-4 font-semibold">{m.role}</td>
                    <td className="py-4 pr-4 text-muted-foreground">{m.demand}</td>
                    <td className="py-4 pr-4 text-muted-foreground">{m.supply}</td>
                    <td className="py-4 text-muted-foreground">{m.route}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PlatedSection>

      {/* Cost of getting it wrong — image split */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow-gold">Cost of inaction</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Unplanned hiring is the most expensive way to grow.
            </h2>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li>— Premium agency fees paid for urgency rather than difficulty</li>
              <li>— Salary inflation created by bidding against your own market</li>
              <li>— Productivity lost during unplanned vacancy periods</li>
              <li>— Contractors retained long past the original need</li>
              <li>— WPS salary files becoming inconsistent when headcount is added reactively</li>
            </ul>
          </div>
          <img decoding="async"
            src={photos.financeCharts}
            alt="Financial charts and figures on a desk"
            loading="lazy"
            className="h-80 w-full object-cover"
          />
        </div>
      </section>

      {/* Process rail */}
      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.workforce-planning.tsx:3" variant={3}>
        <div className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
          <p className="eyebrow-gold">Process</p>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Building the plan</h2>
          <div className="mt-10 grid gap-0 sm:grid-cols-4">
            {[
              { step: "01", title: "Collect drivers", body: "Commercial forecast, service ratios, contract pipeline and regulatory staffing requirements." },
              { step: "02", title: "Model demand", body: "Role-level demand curves by month, with confidence bands rather than false precision." },
              { step: "03", title: "Test supply", body: "Attrition, internal mobility and external market availability across the GCC talent pool." },
              { step: "04", title: "Publish & re-forecast", body: "A live plan owned by finance and HR jointly, reviewed every quarter." },
            ].map((p, idx) => (
              <div key={p.step} className={`p-6 ${idx > 0 ? "border-t sm:border-t-0 sm:border-l" : ""} border-border`}>
                <span className="font-display text-3xl font-bold text-muted-foreground">{p.step}</span>
                <h3 className="mt-3 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      <AskRegister
        title="Questions a workforce model has to answer first."
        items={[
          { q: "What data do you need to start?", a: "Payroll extract, org chart, leaver history and the commercial forecast. That is usually enough for a first model." },
          { q: "Do you build this in our systems?", a: "Where possible, yes. Otherwise we deliver a maintained model your team owns outright." },
          { q: "How does Emiratisation factor into the plan?", a: "Nafis-eligible headcount is modelled explicitly against MOHRE's 2% annual increase requirement for qualifying mainland entities." },
        ]}
      />

      {/* Closing — related-services index */}
      <ExecutivePass id="workforce-planning" />

      <InkClose
        title="Replace the wish list with a calendar."
        body="We can build a first-pass workforce model from your existing payroll and forecast data — then your team owns it."
        primary={{ label: "Request a model", to: "/contact" }}
        secondary={{ label: "HR Strategy & Advisory", to: "/capabilities/hr-strategy-advisory" }}
      />
    <PromoSplitBand eyebrow="Practice" title="Workforce Planning" body="Scoped for durable outcomes." primary={{ label: "Discuss", to: "/contact" }} secondary={{ label: "Services", to: "/services" }} tone="secondary" />
<TopicChipGrid eyebrow="Explore" title="Related" items={[{ label: "Search", href: { label: "Search", to: "/capabilities/executive-search" } }, { label: "HR", href: { label: "HR", to: "/hr-solutions" } }, { label: "Real estate", href: { label: "RE", to: "/real-estate" } }, { label: "Sectors", href: { label: "Sectors", to: "/sectors" } }]} />
    </Layout>
  );
}
