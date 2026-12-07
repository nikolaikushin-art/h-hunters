import { ImpactStatCards, PracticeLinkGrid } from "@/components/site/institutional-panels";

import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { studio } from "@/lib/studio";
import { photos } from "@/lib/photos";
import { VisualStory, FullBleedMoment, MonumentStats } from "@/components/site/visual";
import {
  WaveSection,
  ArchStatement,
  QuotePanel,
  BurgundyCTA,
  WaveRule,
} from "@/components/site/firm-chrome";
import {
  TalentEcosystem,
  EcosystemFlow,
  MarketMapping,
  GeographicReach,
  DisciplineGrid,
  ComparisonLedger,
} from "@/components/site/frameworks";
import {
  sourcingCategories,
  ecosystemStages,
  marketMappingSteps,
  geographicRegions,
} from "@/lib/recruitment";
import { ExecutivePass } from "@/components/site/executive";
import { HumanSlot } from "@/components/site/human";
import {
  PerspectiveSplit,
  InsightIndex,
  CaptionFigure,
  RelatedLedger,
  ServiceMatrix,
} from "@/components/site/editorial";
import {
  FolioMosaic,
  DarkFindings,
  PracticeIndex,
  FeaturedCollections,
  ClientImpact,
  CapabilityTriad,
  ResearchSplit,
  InstitutesGrid,
  ImpactBand,
  RelatedExpertise,
  PracticeLibrary,
  CareersBand,
  NewsInsightsGrid,
  FeaturedInsightsBanner,
} from "@/components/site/institution";
import { HowWeWorkBand, HelpClients } from "@/components/site/sector-magazine";
import {
  AskRegister,
  OutcomeSpine,
  SignalStrip,
  MandateLedger,
} from "@/components/site/publication";

export const Route = createFileRoute("/services")({
  component: Services,
  head: () => ({
    meta: [
      { title: "Recruitment Services | Executive Search & Staffing | H-Hunters" },
      {
        name: "description",
        content:
          "Executive search, permanent and temporary staffing, contract-to-hire, overseas mobilisation, volume hiring and RPO across the UAE, GCC and worldwide.",
      },
      { property: "og:title", content: "Recruitment Services | H-Hunters" },
      {
        property: "og:description",
        content:
          "Every recruitment model under one accountable consultancy: executive search, permanent, temporary, contract-to-hire, overseas mobilisation, volume hiring and RPO.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
});

const models = [
  {
    id: "executive-search",
    title: "Executive Search & Headhunting",
    what: "A confidential, research-led mandate to identify and approach senior leaders — general managers, C-suite executives, country heads and functional directors — who are rarely, if ever, applying to job boards.",
    when: "Use this when the role is business-critical, the pool of suitable candidates is small, or discretion around an incumbent's departure or a competitor's talent is essential.",
    included:
      "Market mapping, a longlist of target organisations and individuals, direct and discreet approach, structured competency interviews, referencing, and support through offer negotiation and resignation management.",
    timeline:
      "Typically 4–8 weeks from mandate briefing to signed offer, depending on seniority and market scarcity.",
  },
  {
    id: "permanent",
    title: "Permanent Recruitment",
    what: "Full end-to-end delivery of a permanent hire — sourcing, screening, shortlisting and offer management for roles at any level below executive search.",
    when: "The standard route for most vacancies: department heads, specialists, technical and operational roles across every sector we serve.",
    included:
      "Role scoping and job description sign-off, multi-channel sourcing, candidate screening and reference checks, a shortlist with written evaluations, and coordination of interviews and the offer process.",
    timeline:
      "Most permanent mandates are filled within 2–4 weeks; specialist or niche profiles may take longer.",
  },
  {
    id: "temporary-contract",
    title: "Temporary & Contract Staffing",
    what: "Short- to medium-term placements to cover seasonal peaks, leave cover, special projects or interim leadership gaps, with the employment relationship and payroll handled on your behalf.",
    when: "Best suited to fluctuating demand, event-led business, maternity or long-term sick cover, or when you need capability quickly without a permanent headcount commitment.",
    included:
      "Rapid sourcing from our active talent pool, employment contract and visa arrangement where applicable, timesheet and payroll administration, and ongoing performance monitoring for the duration of the assignment.",
    timeline:
      "Assignments can typically start within days for roles already represented in our talent pool.",
  },
  {
    id: "contract-to-hire",
    title: "Contract-to-Hire",
    what: "A trial period on contract terms before both parties commit to permanent employment, reducing hiring risk on either side.",
    when: "Ideal for a new role whose long-term shape is still being defined, for candidates relocating from overseas, or when a business wants to validate cultural fit before converting a hire.",
    included:
      "Contract placement, an agreed trial and review period, performance check-ins, and a structured conversion process — including visa and benefits transition — once both sides confirm the fit.",
    timeline: "Trial periods commonly run 3–6 months ahead of conversion to a permanent contract.",
  },
  {
    id: "overseas-mobilisation",
    title: "International & Overseas Recruitment / Mobilisation",
    what: "Global sourcing of talent for relocation into the UAE and wider GCC, covering everything from candidate attraction in source countries through to arrival and settling-in.",
    when: "Used where local talent supply is limited — specialist hospitality, engineering, healthcare and household staffing roles frequently draw on our international networks.",
    included:
      "Sourcing across our international candidate networks, visa sponsorship guidance, medical and Emirates ID coordination, flight and accommodation advisory, and pre-departure briefings on culture and compliance.",
    timeline:
      "Overseas mobilisation typically runs 6–10 weeks, accounting for visa processing and travel logistics.",
  },
  {
    id: "volume-pre-opening",
    title: "Volume & Pre-Opening Recruitment",
    what: "Mobilisation of entire teams for a hotel pre-opening, a new facility, a retail rollout or a project ramp-up — often dozens or hundreds of roles against a fixed go-live date.",
    when: "New-build hotels and resorts, facilities management contracts, retail launches, and construction or manufacturing projects with a hard start date.",
    included:
      "A dedicated project recruitment team, a resourcing plan mapped against your opening or mobilisation date, mass screening days and assessment centres, and coordinated visa and onboarding batches.",
    timeline:
      "Project timelines are built around your opening date; planning typically begins 3–6 months ahead of go-live.",
  },
  {
    id: "rpo",
    title: "RPO & Managed Recruitment",
    what: "We embed as your outsourced recruitment function — either for a single high-volume programme or across your entire hiring pipeline — operating under your employer brand.",
    when: "Suited to businesses with continuous or high-volume hiring needs who want the consistency and cost control of an outsourced model without building an internal talent acquisition team.",
    included:
      "A dedicated account team, agreed SLAs and reporting cadence, requisition management, sourcing and screening at scale, and regular pipeline and market reviews with your leadership.",
    timeline:
      "RPO engagements are typically structured as 12-month renewable partnerships, with delivery ramping up over the first 4–6 weeks.",
  },
];

const process = [
  [
    "01",
    "Briefing & scoping",
    "We meet the hiring manager, agree the role profile, package, sourcing strategy and timeline in writing.",
  ],
  [
    "02",
    "Market search",
    "Direct approach, database search and multi-channel advertising build a qualified pipeline within days.",
  ],
  [
    "03",
    "Screening",
    "Structured interviews assess competency, experience and motivation before any candidate reaches your desk.",
  ],
  [
    "04",
    "Assessment",
    "Reference checks and, where relevant, psychometric or technical assessment validate the shortlist.",
  ],
  [
    "05",
    "Shortlist presentation",
    "You receive a curated shortlist with written evaluations, salary expectations and availability.",
  ],
  [
    "06",
    "Offer management",
    "We manage negotiation, the offer letter, notice period and resignation process on your behalf.",
  ],
  [
    "07",
    "Onboarding & follow-up",
    "We check in through the probation period to confirm the hire is settling in and performing.",
  ],
];

const sectors = [
  "Luxury hospitality & hotels",
  "Domestic staffing & private households",
  "Corporate, finance & professional services",
  "Healthcare & wellness",
  "Retail & luxury goods",
  "Construction & engineering",
  "Information technology",
  "Logistics & supply chain",
];

const faqs = [
  {
    q: "What is your replacement guarantee?",
    a: "Permanent placements are covered by a replacement guarantee period during which, if a placed candidate leaves or is dismissed for cause, we will run a replacement search at no additional placement fee, subject to the terms agreed in your service contract.",
  },
  {
    q: "How do you charge for recruitment services?",
    a: "Fees are agreed per assignment based on the model used — a percentage of first-year salary for permanent and executive search, or a margin on billable hours or day rate for temporary and contract staffing. We confirm terms in writing before any search begins.",
  },
  {
    q: "Can you handle visa sponsorship and mobilisation for overseas hires?",
    a: "Yes. Our consultancy and PRO teams coordinate visa sponsorship, medical testing, Emirates ID and labour card processing alongside the recruitment assignment so a hire arrives ready to work.",
  },
  {
    q: "Do you only recruit in the UAE?",
    a: "Our core delivery base is Dubai, but our search and mobilisation capability extends across the GCC and internationally wherever a client's hiring need takes us.",
  },
  {
    q: "How quickly can you start a volume or pre-opening project?",
    a: "The earlier we are engaged the better — ideally three to six months ahead of an opening date — but we have run condensed mobilisation timelines where a project calendar has moved.",
  },
];

function Services() {
  return (
    <Layout>
      <PageHero
        eyebrow="Recruitment services"
        title="Every hiring model, one accountable consultancy."
        intro="From a single confidential executive mandate to mobilising an entire pre-opening team, our recruitment services are built around the outcome you need — not a single fixed process."
        image={photos.recInterviewTwo}
        imageAlt="Recruitment consultants interviewing a candidate"
        breadcrumbs={[{ label: "Services" }]}
      />

      

      <MonumentStats
        eyebrow="Talent acquisition · Indicators"
        title="A search is a research programme, not a mailbox."
        items={[
          { value: "7", label: "Recruitment models" },
          { value: "Map", label: "Before a single approach" },
          { value: "Named", label: "Consultant ownership" },
          { value: "Evidence", label: "Before the shortlist" },
        ]}
      />

      <VisualStory
        chapters={[
          {
            eyebrow: "Executive search",
            title: "The boardroom is empty until the appointment is real.",
            body: "Retained search is confidential by design: a signed scorecard, a named market, and approaches made by the person who will stand behind the name.",
            image: photos.mmIntA,
            alt: "Leadership team in a senior appointment",
          },
          {
            eyebrow: "Workforce strategy",
            title: "Volume without gates is just a queue.",
            body: "Waves, assessment centres and an organisation that can absorb the people. Mobilisation is a factory with a conscience.",
            image: photos.recInterviewNotes,
            alt: "Assessment centre with a hiring cohort in the room",
            flip: true,
          },
        ]}
      />


      <FullBleedMoment
        image={studio.recLeadership}
        alt="Senior leader walking a glass corridor"
        eyebrow="Leadership appointments"
        title="The hire is the start of the work."
        body="The first hundred days are specified with the same care as the longlist."
      />

<MandateLedger
        kicker="Our capability"
        title="Seven recruitment models, deployed as the business needs them."
        body="Most clients use a blend across the year — a retained executive search here, a volume mobilisation there, ongoing temporary cover in between. Each is scoped by the same accountable team."
        rows={models}
      />

{/* Where talent is found — the sourcing ecosystem */}
      <TalentEcosystem
        eyebrow="Where talent is found"
        title="A multi-channel candidate-sourcing ecosystem."
        categories={sourcingCategories}
      />

      {/* Ecosystem as a single institutional flow */}
      <EcosystemFlow stages={ecosystemStages} />

      {/* Market mapping — the analytical method behind every search */}
      <MarketMapping
        steps={marketMappingSteps}
        body="Whatever the recruitment model, the discipline underneath is the same: define the mandate, map the market, identify candidates across multiple channels, then assess on evidence before anyone reaches your desk."
      />

      {/* International reach */}
      <GeographicReach regions={geographicRegions} image={studio.opsApron} />

      {/* Retained vs contingency — an honest contrast */}
      <ComparisonLedger
        eyebrow="Two ways to search"
        title="The search model decides the shortlist you receive."
        left={{
          heading: "Contingency-only search",
          points: [
            "Paid on placement, which rewards speed over coverage",
            "Draws largely on candidates already active and available",
            "Often several firms working the same seat in parallel",
            "Rarely maps the full market before presenting names",
          ],
        }}
        right={{
          heading: "The H-Hunters approach",
          points: [
            "Method matched to the mandate — retained where it matters",
            "Multi-channel identification, including passive candidates",
            "A single named consultant who owns the search end to end",
            "The relevant market mapped before any approach is made",
          ],
        }}
      />

      <DarkFindings
        kicker="How we work"
        title="A disciplined seven-step delivery process."
        items={process.map(([, title, body]) => ({ title: title ?? "", body: body ?? "" }))}
      />

      <PracticeIndex
        kicker="Sectors we serve"
        title="Specialist knowledge across eight core industries."
        headers={["Industry", "How we recruit it"]}
        rows={sectors.map((s) => ({
          practice: s,
          why: "Consultants recruit inside this industry — they understand the operational reality before they open a search.",
        }))}
      />

      <OutcomeSpine
        kicker="Guarantee & replacement"
        title="We stand behind every permanent placement."
        body="A hire that does not work out costs more than a fee — it costs time, momentum and morale. The replacement window is agreed in writing before the search begins."
        items={[
          "Guarantee terms confirmed in writing before search commences",
          "Free replacement search within the agreed guarantee window",
          "Structured 90-day check-ins to catch issues early",
          "Transparent fee terms with no hidden charges",
        ]}
        image={photos.handshake}
        alt="Recruitment consultant and client confirming a placement"
      />

<SignalStrip
        items={[
          { value: "7", label: "Recruitment models" },
          { value: "8", label: "Sectors specialised" },
          { value: "GCC+", label: "Search reach" },
          { value: "Dubai", label: "Headquarters" },
        ]}
      />

      <FolioMosaic
        kicker="Recruitment in motion"
        title="Rooms where a shortlist is an argument, not a pile of CVs."
        plates={[
          {
            image: photos.recQuietOffice,
            alt: "Structured interview for a senior appointment",
            caption: "Executive interviews",
          },
          {
            image: photos.reviewMeeting,
            alt: "Assessment materials prepared for a search",
            caption: "Search planning",
          },
          {
            image: photos.warehouseWorker,
            alt: "Mobilisation environment for volume hiring",
            caption: "Volume mobilisation",
          },
          {
            image: photos.recCandidateWalk,
            alt: "New hire arriving at a professional-services firm",
            caption: "Onboarding day",
          },
        ]}
      />

      <ArchStatement
        image={photos.mmTeamC}
        alt="Hiring managers calibrating a brief before the search begins"
        eyebrow="Recruitment · The brief is the intervention"
        title="Most failed hires were decided in the first briefing, not the final interview."
        body="We fix the brief first — what the role genuinely requires, what the market will supply at that budget, and what can be trained rather than bought."
      />

      <AskRegister invert title="Before you choose a hiring model." items={faqs} />

<CaptionFigure
        image={photos.mmTeamA}
        alt="An interview panel taking evidence for a senior appointment"
        kicker="Search & selection"
        caption="A shortlist is an argument, not a pile of CVs. Each name arrives with verified tenure and the evidence they can do this work."
        credit="Recruitment practice"
        tall
      />

<FeaturedCollections
        kicker="Recruitment · Featured practices"
        title="The models that carry the most critical mandates."
        items={[
          {
            tag: "Capability",
            title: "Executive Search",
            body: "Retained, confidential mapping of leadership markets — named research, signed scorecard, partner ownership.",
            image: photos.recPanelInterview,
            alt: "Executive search",
            href: { label: "Executive Search", to: "/capabilities/executive-search" },
            tone: "dark",
          },
          {
            tag: "Capability",
            title: "Permanent Recruitment",
            body: "Structured permanent hiring for roles where the market is available and speed still matters.",
            image: photos.recHiringPanel,
            alt: "Permanent recruitment",
            href: { label: "Permanent", to: "/capabilities/permanent-recruitment" },
            tone: "burgundy",
          },
          {
            tag: "Capability",
            title: "Volume & RPO",
            body: "Business-critical recurring hiring run as an embedded, SLA-backed function under your brand.",
            image: photos.warehouseWorker,
            alt: "Volume hiring",
            href: { label: "Volume hiring", to: "/capabilities/volume-hiring" },
            tone: "dark",
          },
          {
            tag: "Capability",
            title: "Contract Staffing",
            body: "Specialist contract and interim talent for programmes that cannot wait for a permanent hire.",
            image: photos.recCandidateWalk,
            alt: "Contract staffing",
            href: { label: "Contract", to: "/capabilities/contract-staffing" },
            tone: "dark",
          },
        ]}
      />

      <ClientImpact
        kicker="Client impact"
        title="How a multi-site operator filled 40 critical roles in one quarter"
        body="A regional hospitality group partnered with H-Hunters on a blended retained + volume programme — cutting time-to-fill by half while protecting the quality bar on general manager appointments."
        href={{ label: "Discuss a programme", to: "/contact" }}
        image={photos.mmTeamC}
        imageAlt="Hiring managers calibrating a brief"
        sideImage={photos.recQuietOffice}
        sideAlt="Structured interview"
      />

      <CapabilityTriad
        kicker="How the mandate is structured"
        title="Turn recruitment and search decisions into defensible moves."
        items={[
          {
            title: "Executive search",
            body: "Retained C-suite mandates. Market named first. Scorecards signed before approach.",
            href: { label: "Explore", to: "/capabilities/executive-search" },
            image: photos.execTeamMeeting,
            alt: "Executive search",
            elevated: true,
          },
          {
            title: "Permanent recruitment",
            body: "Mid-to-senior permanent hiring with published pipeline metrics and a 90-day guarantee.",
            href: { label: "Explore", to: "/capabilities/permanent-recruitment" },
            image: photos.interviewOverPaper,
            alt: "Permanent recruitment",
          },
          {
            title: "International mobilisation",
            body: "Cross-border appointments with visa, relocation and first-hundred-days support.",
            href: { label: "Explore", to: "/capabilities/international-recruitment" },
            image: photos.dubaiBurjDusk,
            alt: "International",
          },
        ]}
      />

      <ResearchSplit
        kicker="Latest market research"
        tag="Brief"
        title="GCC talent mobility, Autumn 2026"
        body="Boards remain cautious on external appointments while internal pipelines thin. What completed mandates tell us about movement likelihood."
        href={{ label: "Discuss a mandate", to: "/contact" }}
        image={photos.dubaiBurjDusk}
        imageAlt="Dubai skyline"
      />

      <InstitutesGrid
        kicker="Practice institutes"
        items={[
          {
            tag: "Report · Executive search",
            title: "How a board should weight a C-suite name",
            body: "Strategic range, delivery under constraint, stakeholder load.",
            image: photos.execTeamMeeting,
            alt: "Board weighting",
            href: { label: "Open", to: "/capabilities/executive-search" },
            cta: "More from Executive Search",
          },
          {
            tag: "Report · Permanent",
            title: "Shortlists that survive contact with the brief",
            body: "Pipeline conversion and time-to-hire data published, not implied.",
            image: photos.interviewOverPaper,
            alt: "Permanent",
            href: { label: "Open", to: "/capabilities/permanent-recruitment" },
            cta: "More from Permanent",
          },
          {
            tag: "Report · Method",
            title: "Scorecards before approach",
            body: "Off-list references before recommendation.",
            image: photos.strategySession,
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
            title: "Retained search · Guarantee in force",
            body: "A named consultant, a named market, twelve-month guarantee.",
            href: { label: "Explore", to: "/capabilities/executive-search" },
            image: photos.interviewOverPaper,
            alt: "Search",
          },
          {
            title: "Permanent · Pipeline published",
            body: "Conversion figures and time-to-hire on every mandate.",
            href: { label: "Explore", to: "/capabilities/permanent-recruitment" },
            image: photos.strategySession,
            alt: "Permanent",
          },
          {
            title: "Volume · Quality held",
            body: "Scale without lowering the bar on assessment.",
            href: { label: "Explore", to: "/capabilities/volume-hiring" },
            image: photos.execTeamMeeting,
            alt: "Volume",
          },
        ]}
      />

      <NewsInsightsGrid
        kicker="Recruitment perspectives"
        intro="Evidence and argument on how organisations should hire when markets are tight, roles are scarce, and the cost of a miss is high."
        items={[
          {
            tag: "Executive search",
            date: "Briefing",
            title: "Why retained search is a research programme, not a vacancy advert",
            image: photos.recPanelInterview,
            alt: "Panel interview",
            href: { label: "Read", to: "/capabilities/executive-search" },
          },
          {
            tag: "Volume",
            date: "Practice note",
            title: "The operating spine behind high-volume hiring that still holds quality",
            image: photos.warehouseWorker,
            alt: "Mobilisation",
            href: { label: "Read", to: "/capabilities/volume-hiring" },
          },
          {
            tag: "Guarantee",
            date: "Client impact",
            title: "What a written replacement window actually costs — and saves",
            image: photos.handshake,
            alt: "Handshake",
            href: { label: "Discuss", to: "/contact" },
          },
          {
            tag: "Briefing",
            date: "Method",
            title: "Most failed hires were decided in the first briefing",
            image: photos.mmTeamA,
            alt: "Interview panel",
            href: { label: "Method", to: "/services" },
          },
        ]}
      />

      <RelatedExpertise
        kicker="Related expertise"
        items={[
          {
            kind: "Capability",
            title: "HR Strategy & Advisory",
            image: photos.strategySession,
            alt: "Strategy session",
            href: { label: "HR Strategy", to: "/capabilities/hr-strategy-advisory" },
          },
          {
            kind: "Practice",
            title: "Real Estate talent systems",
            image: photos.reTeamSofa,
            alt: "Property team",
            href: { label: "Real Estate", to: "/real-estate" },
          },
          {
            kind: "Practice",
            title: "Private household staffing",
            image: photos.interiorElegantResidence,
            alt: "Residence",
            href: { label: "Domestic", to: "/domestic-staffing" },
          },
        ]}
      />

      <WaveRule />
      <ExecutivePass id="services" includeOpen={false} includeModel={false} />
      <FeaturedInsightsBanner />
      <BurgundyCTA
        eyebrow="Submit a recruitment brief"
        title="Ready to brief your next hire?"
        body="Tell us the role, the timeline and the outcome you need — we will recommend the recruitment model that fits."
        primaryLabel="Brief a vacancy"
        primaryTo="/employers"
        secondaryLabel="Speak with a consultant"
        secondaryTo="/contact"
      />
    <ImpactStatCards items={[{ value: "48h", label: "Response", image: "/images/photos/strategy-session.jpg", alt: "R" }, { value: "12mo", label: "Guarantee", image: "/images/photos/exec-team-meeting.jpg", alt: "G" }, { value: "1", label: "Named lead", image: "/images/photos/workshop-wall.jpg", alt: "L" }]} />
<PracticeLinkGrid title="Adjacent practices" items={[{ title: "Executive search", body: "Retained appointments.", href: { label: "Open", to: "/capabilities/executive-search" } }, { title: "HR advisory", body: "Structure that holds.", href: { label: "Open", to: "/hr-solutions" } }, { title: "Workforce planning", body: "Demand boards fund.", href: { label: "Open", to: "/capabilities/workforce-planning" } }]} />
    </Layout>
  );
}
