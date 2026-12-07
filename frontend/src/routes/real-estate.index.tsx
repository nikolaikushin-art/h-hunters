import { KitMark } from "@/components/site/editorial-kit";
import { SideBySideThumbs, MetricStrip } from "@/components/site/institutional-panels";
import { OpeningSequence } from "@/components/site/opening-kit";

import { createFileRoute, Link } from "@tanstack/react-router";
import { CapabilityArc } from "@/components/site/editorials";
import { Layout } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { BurgundyCTA, ArchStatement, BurgundyWaves } from "@/components/site/firm-chrome";
import {
  DisciplineGrid,
  MarketMapping,
  SplitFeature,
  ImageMosaic,
  PrincipleBand,
} from "@/components/site/frameworks";
import { KeyFindings } from "@/components/site/insights";
import { rePillars } from "@/lib/real-estate";
import { studio } from "@/lib/studio";
import { photos } from "@/lib/photos";
import { VisualStory, FullBleedMoment, MonumentStats, FineLineFramework } from "@/components/site/visual";
import { ExecutivePass } from "@/components/site/executive";
import {
  InsightIndex,
  RelatedLedger,
  PerspectiveSplit,
} from "@/components/site/editorial";
import { HumanSlot } from "@/components/site/human";
import {
  RoleLedger,
  FeaturedCollections,
  ClientImpact,
  CapabilityTriad,
  ResearchSplit,
  InstitutesGrid,
  ImpactBand,
  RelatedExpertise,
  PracticeLibrary,
  NewsInsightsGrid,
  FeaturedInsightsBanner,
} from "@/components/site/institution";
import { HelpClients } from "@/components/site/sector-magazine";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/real-estate/")({
  component: RealEstate,
  head: () => ({
    meta: [
      { title: "Real Estate Solutions | Recruitment, Brokerage & Consultancy | H-Hunters" },
      {
        name: "description",
        content:
          "End-to-end real estate solutions in Dubai and the GCC: agent and team leader recruitment, brokerage setup, management consultancy, sales strategy, property management, CRM, marketing and training.",
      },
      { property: "og:title", content: "Real Estate Solutions | H-Hunters" },
      {
        property: "og:description",
        content:
          "People, operations, sales, management, technology, marketing, training and growth for real estate brokerages and property businesses.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/real-estate" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/real-estate" }],
  }),
});

const chain = [
  ["People", "Recruit the agents, leaders and managers who can actually bill."],
  ["Operations", "Structure the floor, the commission model and the onboarding."],
  ["Sales", "Build a funnel that converts and a pipeline that forecasts."],
  ["Management", "Give leadership the strategy, KPIs and review cadence."],
  ["Technology", "Make the operation legible through CRM, automation and data."],
  ["Marketing", "Attract listings, clients and agents with a brand that earns trust."],
  ["Training", "Turn new licences into producers and producers into leaders."],
  ["Growth", "Sequence expansion against management capacity, not ambition."],
];

function RealEstate() {
  return (
    <Layout>
      {/* Split hero — unique to Real Estate */}
      <section className="surface-ink relative">
        <div className="mx-auto grid max-w-[100rem] grid-cols-1 lg:grid-cols-12">
          <div className="col-span-7 px-5 py-20 sm:py-28">
            <p className="eyebrow-invert">A major division</p>
            <h1 className="mt-5 text-5xl font-bold leading-[1.02] text-ink-foreground sm:text-7xl">
              Real Estate
              <span className="block text-ink-muted">Solutions.</span>
            </h1>
            <span className="rule-gold mt-7" aria-hidden />
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-muted">
              We support property businesses across the whole value chain — the people
              who sell, the systems they sell with, the structure above them and the
              strategy that decides where the business goes next.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#enquire"
                className="inline-flex items-center justify-center border border-white bg-white px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-transparent hover:text-white rounded-full"
              >
                Speak to a real estate consultant
              </a>
              <ButtonLink to="/real-estate/$slug" params={{ slug: "recruitment" }} variant="outline" invert>
                Hire agents
              </ButtonLink>
            </div>
          </div>
          <div className="reveal relative col-span-5 min-h-[420px] overflow-hidden lg:min-h-[640px]" tabIndex={0}>
            <img loading="lazy" decoding="async"
              src={photos.rePeopleHandshake}
              alt="Real estate consultant meeting a client"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
          </div>
        </div>
        <div className="border-t border-ink-muted/20">
          <div className="mx-auto flex max-w-[100rem] flex-wrap gap-x-10 gap-y-3 px-5 md:px-8 lg:px-10 py-5 text-[0.68rem] uppercase tracking-[0.24em] text-ink-muted">
            {chain.map(([label]) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      </section>
      <OpeningSequence />


      {/* Leadership spotlight + form-first enquiry — headlines the new Talent practice */}
      <section id="enquire" className="surface-ink relative scroll-mt-28 overflow-hidden">
        <img loading="lazy" decoding="async"
          src={photos.reBuildingNight}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/90 to-burgundy/40" aria-hidden />
        <div className="relative mx-auto grid max-w-[100rem] gap-14 px-5 md:px-8 lg:px-10 py-14 sm:py-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-burgundy-bright">
              Leadership &amp; Talent
            </p>
            <h2 className="mt-5 text-4xl font-bold leading-[1.05] text-ink-foreground sm:text-5xl">
              Board &amp; Executive Search.
            </h2>
            <span className="rule-gold mt-7" aria-hidden />
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink-muted">
              One appointment moves the whole enterprise. Our Talent practice searches the layer
              that decides a property business — from producing team leaders to the CEO, COO and board.
            </p>
            <ol className="mt-10 divide-y divide-white/12 border-y border-white/12">
              {[
                { n: "01", slug: "sales-leadership", label: "Sales Leadership Search", line: "Team leaders, sales managers and directors a floor will follow." },
                { n: "02", slug: "board-executive", label: "Board & Executive Search", line: "Retained, confidential search for CEO, COO and non-executive board." },
                { n: "03", slug: "property-support", label: "Property Support & Back-Office", line: "The coordinators, CRM owners and marketing talent behind every deal." },
              ].map((r) => (
                <li key={r.slug}>
                  <Link
                    to="/real-estate/$slug"
                    params={{ slug: r.slug }}
                    className="group grid grid-cols-[3rem_1fr_auto] items-center gap-5 py-6"
                  >
                    <span className="font-display text-xl font-bold text-burgundy-bright">{r.n}</span>
                    <span>
                      <span className="block font-display text-lg font-semibold text-ink-foreground group-hover:underline underline-offset-4">
                        {r.label}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{r.line}</span>
                    </span>
                    <span className="text-ink-muted transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-6">
            <div className="bg-background p-8 text-foreground shadow-2xl rounded-[1.25rem]">
              <p className="eyebrow">Start a confidential conversation</p>
              <h3 className="mt-3 font-display text-2xl">Tell us the seat you need to fill.</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                A named consultant replies within one business day. Dubai holds the clock.
              </p>
              <div className="mt-8">
                <LeadForm
                  subject="Real Estate — leadership & talent enquiry"
                  submitLabel="Request the search"
                  successMessage="Received. A real estate consultant will reply within one business day."
                  fields={[
                    { name: "name", label: "Your name", required: true },
                    { name: "company", label: "Business / brokerage", required: true },
                    { name: "email", label: "Email", type: "email", required: true },
                    { name: "role", label: "Role or seat you are hiring", required: true },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* The chain — unique numbered vertical framework, over a burgundy wave field */}
      <section className="relative overflow-hidden">
        <BurgundyWaves tone="light" density={9} className="opacity-40" />
        <div className="relative mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-14 sm:py-16">
          <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow-gold">The framework</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Eight links in one chain.
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-muted-foreground leading-relaxed">
              A brokerage rarely fails in one place. It fails where two links meet — great
              agents on a broken CRM, a strong funnel with no management layer, a training program
              nobody has time to attend. We work across the joins.
            </p>
            <img decoding="async"
              src={studio.reAdvisory}
              alt="Planning documents on a desk"
              loading="lazy"
              className="mt-10 h-64 w-full object-cover"
            />
          </div>
          <ol className="lg:col-span-8">
            {chain.map(([label, body], i) => (
              <li
                key={label}
                className="grid grid-cols-[3.5rem_1fr] items-start gap-6 border-t border-border py-7 last:border-b"
              >
                <span className="font-display text-2xl font-bold text-muted-foreground">
                  <KitMark />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">{label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        </div>
      </section>

      <RoleLedger
        kicker="The offering"
        title={`${rePillars.length} practices, one accountable partner.`}
        body="Engage a single practice or the whole chain. Every mandate is led by one consultant who stays with the business from diagnostic to delivery."
        groups={[
          {
            label: "Practices",
            rows: rePillars.map((p) => ({
              title: p.nav,
              line: p.blurb,
              href: { label: p.nav, to: "/real-estate/$slug", params: { slug: p.slug } },
            })),
          },
        ]}
      />

      <CapabilityArc
        eyebrow="The operating spine"
        title="A property business, built from the foundation up."
        body="We recruit and advise across the whole stack — not a single vacancy — so the parts reinforce each other instead of failing at the joins."
        layers={[
          {
            tier: "Foundation",
            label: "People & licensing",
            items: ["Agents", "Brokers", "Property managers", "Compliance"],
          },
          {
            tier: "Systems",
            label: "Operating model & CRM",
            items: ["Lead distribution", "Listing rights", "Commission design", "Pipeline"],
          },
          {
            tier: "Capability",
            label: "Sales & marketing engine",
            items: ["Training programs", "Conversion", "Brand", "Launch"],
          },
          {
            tier: "Outcome",
            label: "Occupancy, margin & valuation",
            items: ["Retention", "Margin", "Reputation", "Exit value"],
          },
        ]}
      />

      <HelpClients
        kicker="Who we work with"
        title="The organisations that sit on the other side of the brief."
        items={[
          {
            image: photos.reTeamMeeting,
            alt: "Brokerage leadership in a working session",
            title: "Brokerages",
            body: "From newly licensed offices to multi-branch groups with hundreds of agents.",
            href: { label: "Brokerages", to: "/real-estate/$slug", params: { slug: "recruitment" } },
          },
          {
            image: photos.reApartment,
            alt: "A managed residential interior",
            title: "Property companies",
            body: "Owners, landlords and management businesses running residential and commercial portfolios.",
            href: { label: "Property companies", to: "/real-estate/$slug", params: { slug: "property-management" } },
          },
          {
            image: photos.mmPplD,
            alt: "A developer sales hiring conversation",
            title: "Sales organisations",
            body: "Developer sales teams, investor desks and off-plan operations.",
            href: { label: "Sales organisations", to: "/real-estate/$slug", params: { slug: "developer-sales" } },
          },
        ]}
      />

      {/* Asset classes we build teams and strategy around */}
      <DisciplineGrid
        eyebrow="Asset classes"
        title="Specialist depth across every property asset class."
        body="Each asset class trades on different economics, buyer profiles and talent. We build the people, operations and strategy around the class the business actually competes in."
        items={[
          { label: "Residential sales & leasing", body: "Primary and secondary residential — the volume engine of most brokerages." },
          { label: "Off-plan & developer sales", body: "Launch strategy, investor desks and off-plan pipelines against release calendars." },
          { label: "Commercial & office", body: "Occupier and investor advisory, leasing teams and portfolio management." },
          { label: "Hospitality & branded residences", body: "Operator-backed assets where property and hospitality talent overlap." },
          { label: "Retail & mixed-use", body: "Leasing, tenant mix and footfall economics for retail-led schemes." },
          { label: "Industrial & logistics", body: "Warehousing, last-mile and logistics assets riding regional trade growth." },
        ]}
      />

      {/* Development imagery — a genuine build/development statement */}
      <SplitFeature
        eyebrow="Development & investment"
        title="From ground-breaking to hand-over, the right people at every stage."
        body="Development is a talent problem before it is a capital problem. We recruit and structure the sales, marketing, operations and leadership teams that carry an asset from a construction site to a performing, occupied building."
        points={[
          "Developer sales and investor-relations teams for launch",
          "Project marketing and CRM built for off-plan velocity",
          "Handover, snagging and owner-association operations",
          "Asset and property management for the operating phase",
        ]}
        image={photos.dubaiMarinaTowers}
        imageAlt="High-end urban development at blue hour"
      />

      <MonumentStats
        eyebrow="The practice · Indicators"
        title="A property business is a system. We measure the joins."
        items={[
          { value: String(rePillars.length), label: "Practices under one partner" },
          { value: "People", label: "Always the first constraint" },
          { value: "Yield", label: "Operations judged on net, not occupancy theatre" },
          { value: "Q", label: "Strategy revisited, not rewritten" },
        ]}
      />

      <VisualStory
        chapters={[
          {
            eyebrow: "Investment",
            title: "Institutional assets, not generic skylines.",
            body: "Capital conversations start with the building, the yield and the team that will run it. We photograph that world — and hire into it.",
            image: studio.reInvestment,
            alt: "Institutional glass towers at dusk",
            points: ["Acquisition criteria written down", "Team mapped before launch", "Operations designed for the occupied phase"],
          },
          {
            eyebrow: "Advisory",
            title: "Standing counsel for owners who are tired of projects.",
            body: "A monthly pack with the same definitions, and someone who has seen the pattern before. Advice is not a sales channel for more fees.",
            image: photos.reTeamTable,
            alt: "Architectural model on an advisory table",
            flip: true,
          },
        ]}
      />

      <FullBleedMoment
        image={studio.reCapital}
        alt="Penthouse interior looking over a waterfront city"
        eyebrow="Capital & acquisition"
        title="The view from the asset — not from a brochure."
        body="Where the money sits, the people problem is usually the constraint. We start there."
      />

      {/* Property lifecycle — analytical ladder */}
      <MarketMapping
        eyebrow="Property lifecycle"
        title="The lifecycle we build brokerages and assets around."
        body="A property business rarely fails in one place — it fails where two stages meet. We work across the full lifecycle, not a single moment in it."
        invert
        steps={[
          { code: "01", title: "Origination", body: "Listing supply, land acquisition and pipeline development." },
          { code: "02", title: "Feasibility", body: "Pricing, positioning and demand analysis before launch." },
          { code: "03", title: "Structure", body: "Floor design, commission model and team architecture." },
          { code: "04", title: "Launch", body: "Go-to-market, marketing engine and investor activation." },
          { code: "05", title: "Sales & leasing", body: "Conversion, pipeline discipline and transaction management." },
          { code: "06", title: "Operations", body: "Handover, property management and owner relationships." },
          { code: "07", title: "Value creation", body: "Retention, repeat business and portfolio growth." },
        ]}
      />

      {/* Investment positioning matrix */}

      {/* Architectural mosaic */}
      <ImageMosaic
        eyebrow="Portfolio"
        title="The buildings and businesses we work behind."
        images={[
          { image: studio.reModels, alt: "Development models on a working table", caption: "Landmark development" },
          { image: photos.rePeopleViewing, alt: "Agent welcoming a client to a viewing", caption: "Brokerage" },
          { image: studio.reGallery, alt: "Sales gallery for a residential launch", caption: "Residential" },
          { image: photos.devCranesMarina, alt: "Construction cranes over the marina", caption: "Development" },
          { image: photos.reNegotiation, alt: "Agent and clients agreeing terms in the property", caption: "Transaction" },
        ]}
      />

      <PrincipleBand
        kicker="The H-Hunters view"
        statement="A great agent on a broken operation still misses. We work across the joins — people, systems, structure and strategy — not just the hire."
      />

      {/* Differentiator strip */}
      <section className="surface-ink">
        <div className="mx-auto grid max-w-[100rem] gap-10 px-5 md:px-8 lg:px-10 py-20 lg:grid-cols-2">
          <div>
            <p className="eyebrow-invert">Clearly differentiated</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-ink-foreground sm:text-4xl">
              Management Consultancy vs Real Estate Management Consultancy.
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
          </div>
          <div className="grid gap-px bg-ink-muted/20 sm:grid-cols-2">
            <div className="bg-ink p-7 rounded-[1.25rem]">
              <h3 className="font-display text-lg font-semibold text-ink-foreground">
                Management Consultancy
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Sector-neutral advisory on structure, policy, performance and growth for
                any business. Lives in our Consultancy practice.
              </p>
              <Link to="/consultancy" className="mt-5 inline-block text-sm text-ink-foreground underline underline-offset-4">
                Go to Consultancy
              </Link>
            </div>
            <div className="bg-ink p-7 rounded-[1.25rem]">
              <h3 className="font-display text-lg font-semibold text-ink-foreground">
                Real Estate Management Consultancy
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                The same discipline applied only to property: commission economics,
                listing supply, agent churn and transaction cycles.
              </p>
              <Link
                to="/real-estate/$slug"
                params={{ slug: "management-consultancy" }}
                className="mt-5 inline-block text-sm text-ink-foreground underline underline-offset-4"
              >
                Go to the real estate practice
              </Link>
            </div>
          </div>
        </div>
      </section>

      <KeyFindings
        eyebrow="Market dynamics"
        title="What we typically see in GCC property businesses before the work starts."
        findings={[
          { label: "Listing concentration", body: "Revenue that depends on one developer or one community is a strategy risk, not a lucky streak." },
          { label: "Agent churn as a process failure", body: "People leave opaque lead allocation and unpaid commission disputes faster than they leave a headline split." },
          { label: "CRM as filing cabinet", body: "If the forecast cannot be reconciled to listings and appointments, it is not a forecast." },
          { label: "Training after the savings run out", body: "New licences without a ninety-day curriculum become churn with a cost." },
        ]}
      />
      <ArchStatement
        image={photos.rePenthouseView}
        alt="Occupied penthouse living space looking over the city"
        eyebrow="Property lifecycle · People to performance"
        title="Build the brokerage, not just the team."
        body="Tell us where the business is today and we will tell you which link in the chain to fix first."
      />

      <FineLineFramework
        eyebrow="Value creation"
        title="Where a property business actually makes money."
        columns={[
          { heading: "People", body: "Producers who bill, leaders who can run a pod, managers who can forecast." },
          { heading: "Operations", body: "Listing rights, commission and exit terms, written into one policy." },
          { heading: "Demand", body: "A funnel with stages, speed-to-lead and a CRM that is not a filing cabinet." },
          { heading: "Assets", body: "Yield, voids and first-time fix for anything you manage after the sale." },
        ]}
      />

      <PerspectiveSplit
        title="A specialist practice, not a generalist desk with property clients."
        body="People, operations, sales, occupancy, launch, brand, systems and training programs — sequenced so a principal can leave the country without the floor stalling."
        help={[
          { n: "01", title: "Talent", body: "Producers and leaders assessed on verified closings, not swagger." },
          { n: "02", title: "Floor", body: "Pods, reporting lines and onboarding set before the first hire." },
          { n: "03", title: "Occupancy", body: "Leasing as a weekly rhythm. Renewal cheaper than a void." },
          { n: "04", title: "Launch", body: "Developer sales that can tell the truth about inventory on a Tuesday." },
        ]}
      />
      <FeaturedCollections
        kicker="Real estate · Featured practices"
        title="Talent, floor, occupancy and launch — recruited and advised as one system."
        items={[
          {
            tag: "Talent",
            title: "Producers and leadership for the floor",
            body: "Agents and managers assessed on verified closings — not swagger — with listing rights written into the operating model.",
            image: photos.reTeamSofa,
            alt: "Property team",
            href: { label: "Talent", to: "/real-estate" },
            tone: "dark",
          },
          {
            tag: "Operations",
            title: "The business behind the listing",
            body: "Commission design, pods, CRM discipline and the training programme that earns attendance.",
            image: photos.dubaiMarinaWalk,
            alt: "Marina district",
            href: { label: "Operations", to: "/real-estate" },
            tone: "burgundy",
          },
          {
            tag: "Occupancy",
            title: "Leasing as a weekly rhythm",
            body: "Renewal cheaper than a void — systems for asset managers who cannot afford drift.",
            image: photos.nkMarina,
            alt: "Waterfront",
            href: { label: "Occupancy", to: "/real-estate" },
            tone: "dark",
          },
          {
            tag: "Launch",
            title: "Developer sales that tell the truth",
            body: "Inventory truth on a Tuesday — teams that can sell without inventing scarcity.",
            image: studio.reDevelopment,
            alt: "Development",
            href: { label: "Launch", to: "/real-estate" },
            tone: "dark",
          },
        ]}
      />

      <ClientImpact
        kicker="Client impact"
        title="How a brokerage rebuilt conversion without adding headcount"
        body="A premium agency partnered with H-Hunters to redesign lead distribution, listing rights and the training cadence — lifting conversion while stabilising the producer base."
        href={{ label: "Request a consultation", to: "/contact" }}
        image={photos.reTeamSofa}
        imageAlt="Property leadership team"
        sideImage={photos.dubaiMarinaWalk}
        sideAlt="Dubai Marina"
      />

      <CapabilityTriad
        kicker="How the mandate is structured"
        title="Turn property talent and brokerage decisions into defensible moves."
        items={[
          {
            title: "Development leadership",
            body: "Managing directors and development directors appointed against delivery, not brochure titles.",
            href: { label: "Explore", to: "/real-estate" },
            image: photos.reTeamMeeting,
            alt: "Development",
            elevated: true,
          },
          {
            title: "Brokerage talent",
            body: "Sales and leasing leadership that knows the asset in use.",
            href: { label: "Explore", to: "/real-estate" },
            image: photos.reTeamSofa,
            alt: "Brokerage",
          },
          {
            title: "Asset & operations",
            body: "Property and facilities leadership judged at the kerb.",
            href: { label: "Explore", to: "/real-estate" },
            image: photos.dubaiMarinaTowers,
            alt: "Asset ops",
          },
        ]}
      />

      <ResearchSplit
        kicker="Latest market research"
        tag="Brief"
        title="GCC property leadership, 2026"
        body="Depth of coverage across development, brokerage and asset operations — based on completed mandates."
        href={{ label: "Discuss a mandate", to: "/contact" }}
        image={photos.dubaiMarinaTowers}
        imageAlt="Marina towers"
      />

      <InstitutesGrid
        kicker="Practice institutes"
        items={[
          {
            tag: "Report · Development",
            title: "Delivery under constraint",
            body: "When capital, talent or regulation was the bottleneck — not a bull-market CV.",
            image: photos.reTeamMeeting,
            alt: "Development",
            href: { label: "Open", to: "/real-estate" },
            cta: "More from Property",
          },
          {
            tag: "Report · Brokerage",
            title: "The asset in use",
            body: "Leadership that knows how the floor actually performs.",
            image: photos.reTeamSofa,
            alt: "Brokerage",
            href: { label: "Open", to: "/real-estate" },
            cta: "More from Brokerage",
          },
          {
            tag: "Report · Method",
            title: "Market named first",
            body: "Who holds comparable seats, who is movable, who is off-limits.",
            image: photos.dubaiBurjDusk,
            alt: "Method",
            href: { label: "Open", to: "/about" },
            cta: "Our method",
          },
        ]}
      />

      <ImpactBand
        kicker="Client impact"
        title="Evidence that survives the first hundred days"
        items={[
          {
            title: "Development · Delivery proven",
            body: "Appointments against outcomes when capital was the bottleneck.",
            href: { label: "Explore", to: "/real-estate" },
            image: photos.reTeamMeeting,
            alt: "Dev",
          },
          {
            title: "Brokerage · Floor truth",
            body: "Sales and leasing leadership that knows the asset.",
            href: { label: "Explore", to: "/real-estate" },
            image: photos.reTeamSofa,
            alt: "Brokerage",
          },
          {
            title: "Asset ops · Judged at the kerb",
            body: "Facilities and property leadership under operating reality.",
            href: { label: "Explore", to: "/real-estate" },
            image: photos.dubaiMarinaTowers,
            alt: "Ops",
          },
        ]}
      />

      <PracticeLibrary
        kicker="Real estate practice library"
        title="Specialist talent and operating systems for property businesses."
        body="From a single senior hire to a full floor model — one accountable partner across the value chain."
        cta={{ label: "Real estate practice", to: "/real-estate" }}
        items={[
          {
            title: "Brokerage talent systems",
            image: photos.reTeamSofa,
            alt: "Team",
            href: { label: "Brokerage", to: "/real-estate" },
          },
          {
            title: "Development & launch teams",
            image: studio.reDevelopment,
            alt: "Development",
            href: { label: "Launch", to: "/real-estate" },
          },
          {
            title: "Asset & occupancy leadership",
            image: photos.nkMarina,
            alt: "Marina",
            href: { label: "Occupancy", to: "/real-estate" },
          },
          {
            title: "Discuss a property mandate",
            image: photos.interviewOverPaper,
            alt: "Consultation",
            href: { label: "Contact", to: "/contact" },
          },
        ]}
      />

      <RelatedExpertise
        kicker="Related expertise"
        items={[
          {
            kind: "Practice",
            title: "Executive search for property leaders",
            image: photos.recPanelInterview,
            alt: "Search",
            href: { label: "Executive Search", to: "/capabilities/executive-search" },
          },
          {
            kind: "Practice",
            title: "Hospitality talent systems",
            image: studio.hospLobby,
            alt: "Hospitality",
            href: { label: "Hospitality", to: "/hospitality" },
          },
          {
            kind: "Capability",
            title: "Employer branding for property firms",
            image: photos.strategySession,
            alt: "Branding",
            href: { label: "Employer branding", to: "/capabilities/employer-branding" },
          },
        ]}
      />

      <ExecutivePass id="real-estate" includeOpen={false} />
      <FeaturedInsightsBanner />
      <BurgundyCTA
        eyebrow="Speak with our property practice"
        title="A specialist practice for property businesses."
        body="From a single senior hire to a full operating model, engage one accountable partner across the whole value chain."
        primaryLabel="Request a consultation"
        primaryTo="/contact"
        secondaryLabel="Submit a brief"
        secondaryTo="/employers"
      />
    <SideBySideThumbs items={[{ title: "Employers", body: "Retained mandates", image: "/images/photos/strategy-session.jpg", alt: "E", href: { label: "Employers", to: "/employers" } }, { title: "Candidates", body: "Confidential paths", image: "/images/photos/exec-team-meeting.jpg", alt: "C", href: { label: "Job seekers", to: "/job-seekers" } }]} />
<MetricStrip eyebrow="Evidence" title="Real Estate.Index" items={[{ value: "1", label: "Named lead" }, { value: "48h", label: "Response" }, { value: "12mo", label: "Guarantee" }, { value: "GCC", label: "Coverage" }]} />
    </Layout>
  );
}
