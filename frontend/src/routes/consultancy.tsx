import { MetricStrip, IndustryTalkForm, ImpactStatCards, MediaTitleGrid, StatementBlock, WorkAreaCards } from "@/components/site/institutional-panels";
import { createFileRoute } from "@tanstack/react-router";
import { StrategyLevers } from "@/components/site/editorials";
import { Layout, PageHero } from "@/components/site/Layout";
import { Section, SectionHeading } from "@/components/site/ui";
import { studio } from "@/lib/studio";
import { photos } from "@/lib/photos";
import { VisualStory, DarkPerspective, MonumentStats } from "@/components/site/visual";
import {
  WaveSection,
  ArchStatement,
  QuotePanel,
  BurgundyCTA,
  WaveRule,
} from "@/components/site/firm-chrome";
import { SplitFeature, PrincipleBand } from "@/components/site/frameworks";
import { ExecutivePass } from "@/components/site/executive";
import { HumanSlot } from "@/components/site/human";
import {
  PerspectiveSplit,
  InsightIndex,
  CaptionFigure,
  RelatedLedger,
  TwoColEditorial,
} from "@/components/site/editorial";
import { ServiceJourney } from "@/components/site/insights";
import {
  FindingRows,
  FolioMosaic,
  ValueFlow,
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
import { HowWeWorkBand } from "@/components/site/sector-magazine";
import { AskRegister, OutcomeSpine, SignalStrip } from "@/components/site/publication";
import { SolutionsTriad } from "@/components/site/solutions-triad";

export const Route = createFileRoute("/consultancy")({
  component: Consultancy,
  head: () => ({
    meta: [
      { title: "HR Consultancy Services | Compliance & Advisory | H-Hunters" },
      {
        name: "description",
        content:
          "HR policy, competency frameworks, vetting, salary benchmarking, UAE labour law compliance, visa and Amer support, onboarding and retention consultancy in Dubai and the GCC.",
      },
      { property: "og:title", content: "HR Consultancy Services | H-Hunters" },
      {
        property: "og:description",
        content:
          "End-to-end HR advisory: policy, structure, vetting, benchmarking, compliance, visas and performance for businesses across the UAE and GCC.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/consultancy" },
    ],
    links: [{ rel: "canonical", href: "/consultancy" }],
  }),
});

const services = [
  {
    title: "Management Consultancy",
    body: "Board-level advisory on business strategy, organisational structure, operating models, performance frameworks and growth planning — sector-neutral and applicable to any business, from SME to multi-entity group.",
  },
  {
    title: "Training Programs",
    body: "Curriculum design, trainer materials, assessment and certification delivered as a standing corporate training program — leadership development, service standards, sales capability and technical upskilling.",
  },
  {
    title: "HR Policies & Employee Handbooks",
    body: "Bespoke policy manuals and employee handbooks drafted to reflect UAE labour law, your industry norms and the culture you want to build — covering leave, conduct, disciplinary process, grievance handling and benefits.",
  },
  {
    title: "Job Descriptions & Org Design",
    body: "Clear, current job descriptions and an organisational structure that removes duplication, closes gaps in accountability and gives every role a defined reporting line and success measure.",
  },
  {
    title: "Competency Frameworks",
    body: "Role-specific competency models used consistently across recruitment, performance review and promotion decisions, so expectations are the same at every stage of the employee lifecycle.",
  },
  {
    title: "Psychometric Assessment & Candidate Vetting",
    body: "Structured assessment tools and vetting protocols layered onto recruitment or standalone hiring decisions, giving hiring managers evidence beyond the interview alone.",
  },
  {
    title: "Background & Reference Checking",
    body: "Independent verification of employment history, qualifications and references before an offer is confirmed, reducing the risk of a costly mis-hire.",
  },
  {
    title: "Salary Benchmarking & Market Monitoring",
    body: "Market-informed pay benchmarking by role and sector, plus ongoing monitoring so your compensation stays competitive as the Dubai and GCC labour market moves.",
  },
  {
    title: "UAE Labour Law Compliance",
    body: "Practical compliance guidance on contracts, end-of-service calculations, working hours, leave entitlements and disciplinary procedure under UAE labour law.",
  },
  {
    title: "Visa, Amer, Tasheel & Immigration Support",
    body: "Coordination of employment visas, labour cards, Emirates ID, medical testing and government portal transactions through Amer and Tasheel, keeping your workforce documentation compliant.",
  },
  {
    title: "Onboarding & Offboarding",
    body: "Structured onboarding programmes that get new hires productive faster, and offboarding processes that protect your business and your reputation when an employee leaves.",
  },
  {
    title: "Performance Management",
    body: "Practical appraisal cycles, goal-setting frameworks and manager coaching that turn performance management from an annual form-filling exercise into a genuine management tool.",
  },
  {
    title: "Training & Development",
    body: "Needs analysis and programme design across leadership development, service standards and technical upskilling, delivered directly or through vetted training partners.",
  },
  {
    title: "Employee Engagement & Retention Strategy",
    body: "Diagnostics into why people stay or leave, followed by practical retention levers — reward, career pathing, recognition and culture initiatives — built around your findings.",
  },
];

const engagementModels = [
  {
    title: "Project engagement",
    body: "A fixed-scope, fixed-timeline piece of work — a handbook rewrite, a benchmarking study, a competency framework — delivered against agreed milestones.",
  },
  {
    title: "Retained advisory",
    body: "An ongoing partnership where our consultants remain on call for policy questions, compliance queries and periodic reviews across the year.",
  },
  {
    title: "Fractional HR function",
    body: "A part-time, senior HR presence for businesses not yet ready for a full-time hire, covering the full employee lifecycle on an agreed number of days per month.",
  },
];

const deliverables = [
  "Written HR policy manual and employee handbook",
  "Job description library and organisation chart",
  "Competency framework mapped to your role families",
  "Vetting and reference-check reports per hire",
  "Salary benchmarking report with market positioning",
  "Compliance checklist and contract templates",
  "Visa and government portal transaction tracker",
  "Onboarding and offboarding checklists",
  "Performance review templates and manager guides",
  "Training needs analysis and programme outline",
  "Engagement survey results and retention action plan",
];

const process = [
  [
    "01",
    "Diagnostic",
    "We review your current policies, structure and pain points against UAE compliance requirements and best practice.",
  ],
  [
    "02",
    "Scope agreement",
    "We agree the deliverables, timeline and engagement model — project, retained or fractional — in writing.",
  ],
  [
    "03",
    "Design & drafting",
    "Our consultants build the frameworks, policies or benchmarking reports specific to your business.",
  ],
  [
    "04",
    "Review & sign-off",
    "We walk your leadership through every deliverable and refine it based on your feedback.",
  ],
  [
    "05",
    "Implementation support",
    "We support the rollout — manager briefings, employee communications and system updates.",
  ],
  [
    "06",
    "Ongoing monitoring",
    "For retained clients, we revisit policies and benchmarks periodically to keep them current.",
  ],
];

const faqs = [
  {
    q: "Do you only work with large corporates?",
    a: "No. Our consultancy clients range from single-location SMEs needing their first employee handbook through to multi-site groups requiring benchmarking and compliance across several entities.",
  },
  {
    q: "Can consultancy be combined with recruitment?",
    a: "Yes, and it often should be — a competency framework or salary benchmark developed through consultancy directly strengthens the accuracy of a recruitment brief.",
  },
  {
    q: "How do you keep advice current with UAE labour law?",
    a: "Our consultants track legislative updates and government portal changes as part of standard practice, and retained clients receive proactive notice of changes that affect their policies.",
  },
  {
    q: "What does a psychometric assessment involve?",
    a: "We select an assessment tool appropriate to the role level and competencies being measured, administer it alongside interviews, and provide a plain-language report for hiring decisions.",
  },
  {
    q: "Can you support visa processing without a recruitment mandate?",
    a: "Yes. Our PRO and immigration support can be engaged as a standalone service for existing staff, transfers or renewals.",
  },
];

function Consultancy() {
  return (
    <Layout>
      <PageHero
        eyebrow="HR consultancy"
        title="The structure that makes every hire work."
        intro="Recruitment fails when the framework behind it is weak. Our consultancy practice builds the policies, pay structures, compliance and performance systems that keep good hires in place."
        image={photos.mmOffB}
        imageAlt="HR consultant reviewing workforce data and policy documents"
        breadcrumbs={[{ label: "Consultancy" }]}
      />

      

      <StrategyLevers
        eyebrow="Where structure pays for itself"
        title="The levers that move a management layer."
        body="Not every intervention repays the effort. We sequence the work by leverage — the change that shifts the most is funded first."
        levers={[
          {
            label: "Operating-model design",
            body: "Clarify who owns which decision before adding a single head.",
            impact: 92,
          },
          {
            label: "Policy architecture",
            body: "Write the rules once so they scale with the business, not the founder's inbox.",
            impact: 74,
          },
          {
            label: "Performance & reward",
            body: "Tie pay and progression to the outcomes the board actually funds.",
            impact: 68,
          },
          {
            label: "Leadership bench",
            body: "Two ready successors per critical seat — or the plan is a wish.",
            impact: 57,
          },
        ]}
      />

      <SolutionsTriad
        kicker="How the mandate is structured"
        statement="Judgement under constraint — the standard we hold every mandate to."
        cards={[
          {
            eyebrow: "Strategy & Advisory",
            title: "Advisory Solutions",
            body: "Board-level strategy, operating-model and advisory work that turns intent into a plan a finance director can fund.",
            image: photos.mmExecA,
            alt: "A leadership team working through a strategy session",
            to: "/management-consultancy",
          },
          {
            eyebrow: "Business Solutions",
            title: "Business Solutions",
            body: "Business model, structure, foundation and framework solutions for companies building and scaling across the UAE.",
            image: photos.reTeamWhiteTable,
            alt: "Consultants mapping a business operating model with a client",
            to: "/solutions",
          },
          {
            eyebrow: "Transformation & Growth",
            title: "Transformation Solutions",
            body: "Digital, brand and performance solutions that modernise how the business runs and where it grows next.",
            image: photos.teamCollaboration,
            alt: "A cross-functional team driving a transformation programme",
            to: "/digital-transformation",
          },
        ]}
      />

      <MonumentStats
        eyebrow="HR solutions · Indicators"
        title="A people plan the board can fund."
        items={[
          { value: "Policy", label: "That matches practice" },
          { value: "Model", label: "Who does what, written down" },
          { value: "Law", label: "UAE and free-zone aligned" },
          { value: "Date", label: "Every recommendation owned" },
        ]}
      />

      <VisualStory
        chapters={[
          {
            eyebrow: "Operating model",
            title: "Structure that matches the work.",
            body: "We map decisions and workflow, then rebuild reporting lines. A chart copied from a multinational is not a design.",
            image: studio.orgFloor,
            alt: "Teams working a floor whose structure matches the work",
          },
          {
            eyebrow: "Employee relations",
            title: "Process is the product.",
            body: "Difficult conversations need steps a reasonable person would recognise. We design those steps before the meeting.",
            image: studio.civicColonnade,
            alt: "Civic colonnade standing in for due process",
            flip: true,
          },
        ]}
      />

      <DarkPerspective
        image={photos.smallTeamTalk}
        alt="Quiet strategy room"
        eyebrow="Strategic outlook"
        title="Advisory is not a mailbox."
        body="Operations can be run from a desk. Judgement still needs a named senior adviser."
      />

<FindingRows
        kicker="Our capability"
        title="Twelve advisory services across the employee lifecycle."
        items={services}
      />

      <WaveSection
        eyebrow="HR Solutions · Perspective"
        title="People strategy, written the way a commercial plan is written."
        body="Outcomes, owners, cost and a date. We build the frameworks, policies and compliance that keep good hires in place — then hand them over for your team to run."
        markers={[
          { k: "Advisory services", v: "12+" },
          { k: "Engagement models", v: "Three" },
          { k: "Focus", v: "UAE law" },
          { k: "Reach", v: "GCC+" },
        ]}
      />

      <ValueFlow
        kicker="Engagement models"
        title="Project, retainer or fractional — structured around your stage of growth."
        steps={engagementModels.map((m) => ({
          tag: "Model",
          title: m.title,
          body: m.body,
        }))}
      />

<ServiceJourney
        eyebrow="Delivery process"
        title="Four stages from diagnostic to sign-off."
        body="Whatever the scope, every engagement follows the same path. Retained clients then continue into implementation support and periodic monitoring."
        steps={process
          .slice(0, 4)
          .map(([, title, body]) => ({ title: title ?? "", body: body ?? "" }))}
        images={[
          { image: photos.mmExecD, alt: "Diagnostic review of current policies" },
          { image: photos.contractSigning, alt: "Scope agreement being signed" },
          { image: photos.planningBoard, alt: "Framework design on a planning board" },
          { image: photos.womanPresenting, alt: "Consultant presenting the handover" },
        ]}
      />

      <OutcomeSpine
        kicker="What you receive"
        title="Tangible deliverables, not vague advice."
        body="Every engagement ends with documents and tools your team can use — not a slide deck that gets filed away."
        items={deliverables}
        image={photos.execMeetingRoom2}
        alt="HR consultants presenting policy documents in a meeting"
      />

<SignalStrip
        items={[
          { value: "12", label: "Advisory services" },
          { value: "3", label: "Engagement models" },
          { value: "UAE", label: "Labour law focus" },
          { value: "GCC+", label: "Advisory reach" },
        ]}
      />

      <FolioMosaic
        kicker="Advisory work in practice"
        title="Policy, structure and the rooms where a people plan is decided."
        plates={[
          {
            image: photos.execConversation,
            alt: "Confidential HR advisory setting",
            caption: "Policy drafting",
          },
          {
            image: studio.recWorkforce,
            alt: "Leaders working through a people plan",
            caption: "Market benchmarking",
          },
          {
            image: photos.lawLibrary,
            alt: "Civic architecture for compliance work",
            caption: "Government liaison",
          },
          {
            image: studio.orgWorkshop,
            alt: "Organisation design on the actual floor",
            caption: "Org design workshop",
          },
        ]}
      />

<PrincipleBand
        kicker="The H-Hunters view"
        statement="Recruitment fails when the framework behind it is weak. Fix the structure and every future hire gets easier."
      />


<CaptionFigure
        image={photos.mmC4}
        alt="HR, managers and the P&L in the same conversation"
        kicker="The work"
        caption="Board-level advisory across people, structure, performance and growth — with deliverables a team can run without us in the room."
        credit="Consultancy practice"
        tall
      />

<FeaturedCollections
        kicker="Consultancy · Featured practices"
        title="Structure, performance and the systems boards can fund."
        items={[
          {
            tag: "Capability",
            title: "HR Strategy & Advisory",
            body: "People systems a board can fund — policy, design, compliance and the training programme behind them.",
            image: photos.strategySession,
            alt: "Strategy session",
            href: { label: "HR Strategy", to: "/capabilities/hr-strategy-advisory" },
            tone: "dark",
          },
          {
            tag: "Capability",
            title: "Organisational Design",
            body: "Structure that pays for itself — roles, spans and decision rights written for the actual work.",
            image: studio.orgWorkshop,
            alt: "Org design workshop",
            href: { label: "Org design", to: "/capabilities/organisational-design" },
            tone: "burgundy",
          },
          {
            tag: "Capability",
            title: "Performance Management",
            body: "Appraisal systems that managers actually run — not annual theatre.",
            image: photos.mmC4,
            alt: "Performance conversation",
            href: { label: "Performance", to: "/capabilities/performance-management" },
            tone: "dark",
          },
          {
            tag: "Capability",
            title: "Leadership Development",
            body: "Programmes built around the decisions leaders make, not generic soft-skills modules.",
            image: photos.workshopWall,
            alt: "Leadership workshop",
            href: { label: "Leadership", to: "/capabilities/leadership-development" },
            tone: "dark",
          },
        ]}
      />

      <ClientImpact
        kicker="Client impact"
        title="How a growth-stage group rebuilt its people operating system"
        body="A multi-entity operator engaged H-Hunters to redesign spans of control, performance cycles and the policy stack — leaving a framework the internal team could run without continuous external support."
        href={{ label: "Start a diagnostic", to: "/contact" }}
        image={photos.mmC4}
        imageAlt="HR and managers in conversation"
        sideImage={studio.orgWorkshop}
        sideAlt="Organisation design workshop"
      />

      <CapabilityTriad
        kicker="How the mandate is structured"
        title="Turn people systems and organisation decisions into defensible moves."
        items={[
          {
            title: "HR strategy advisory",
            body: "Operating models a board can fund and a second line can run.",
            href: { label: "Explore", to: "/capabilities/hr-strategy-advisory" },
            image: photos.strategySession,
            alt: "HR strategy",
            elevated: true,
          },
          {
            title: "Organisational design",
            body: "Structures that survive capital, regulation and the informal system.",
            href: { label: "Explore", to: "/capabilities/organisational-design" },
            image: photos.execTeamMeeting,
            alt: "Org design",
          },
          {
            title: "Workforce planning",
            body: "Demand, supply and critical-role risk named before the budget cycle.",
            href: { label: "Explore", to: "/capabilities/workforce-planning" },
            image: photos.interviewOverPaper,
            alt: "Workforce",
          },
        ]}
      />

      <ResearchSplit
        kicker="Latest market research"
        tag="Brief"
        title="People systems under constraint, 2026"
        body="What holds when capital tightens and the informal system is the real operating model."
        href={{ label: "Discuss a mandate", to: "/contact" }}
        image={photos.strategySession}
        imageAlt="Strategy session"
      />

      <InstitutesGrid
        kicker="Practice institutes"
        items={[
          {
            tag: "Report · HR strategy",
            title: "Structure a board can fund",
            body: "Operating models that survive contact with capital and regulation.",
            image: photos.strategySession,
            alt: "HR strategy",
            href: { label: "Open", to: "/capabilities/hr-strategy-advisory" },
            cta: "More from HR Strategy",
          },
          {
            tag: "Report · Org design",
            title: "The informal system is the real system",
            body: "Design that accounts for how work actually moves.",
            image: photos.execTeamMeeting,
            alt: "Org design",
            href: { label: "Open", to: "/capabilities/organisational-design" },
            cta: "More from Org Design",
          },
          {
            tag: "Report · Method",
            title: "Evidence before recommendation",
            body: "The same standard we apply to search.",
            image: photos.interviewOverPaper,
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
            title: "HR strategy · Built to run",
            body: "Structures a second line can operate without the consultant in the room.",
            href: { label: "Explore", to: "/capabilities/hr-strategy-advisory" },
            image: photos.strategySession,
            alt: "HR",
          },
          {
            title: "Org design · Named roles",
            body: "Critical seats, reporting lines and decision rights on paper.",
            href: { label: "Explore", to: "/capabilities/organisational-design" },
            image: photos.execTeamMeeting,
            alt: "Org",
          },
          {
            title: "Workforce · Risk named",
            body: "Demand and supply before the budget cycle locks.",
            href: { label: "Explore", to: "/capabilities/workforce-planning" },
            image: photos.interviewOverPaper,
            alt: "Workforce",
          },
        ]}
      />

      <PracticeLibrary
        kicker="Consultancy practice library"
        title="Board-level advisory with deliverables a team can own."
        body="Policy, structure, performance and leadership — designed so the work survives the engagement."
        cta={{ label: "All consultancy capabilities", to: "/consultancy" }}
        items={[
          {
            title: "HR Strategy & Advisory",
            image: photos.strategySession,
            alt: "Strategy",
            href: { label: "HR Strategy", to: "/capabilities/hr-strategy-advisory" },
          },
          {
            title: "Organisational Design",
            image: studio.orgWorkshop,
            alt: "Org design",
            href: { label: "Org design", to: "/capabilities/organisational-design" },
          },
          {
            title: "Corporate Training",
            image: photos.workshopWall,
            alt: "Training",
            href: { label: "Training", to: "/capabilities/corporate-training" },
          },
          {
            title: "Labour Law Compliance",
            image: photos.civicBuilding,
            alt: "Compliance",
            href: { label: "Compliance", to: "/capabilities/labour-law-compliance" },
          },
        ]}
      />

      <RelatedExpertise
        kicker="Related expertise"
        items={[
          {
            kind: "Practice",
            title: "Recruitment & executive search",
            image: photos.recPanelInterview,
            alt: "Search",
            href: { label: "Recruitment", to: "/services" },
          },
          {
            kind: "Capability",
            title: "Digital transformation talent",
            image: photos.strategyTwoWhiteboard,
            alt: "Digital",
            href: { label: "Digital", to: "/digital-transformation" },
          },
          {
            kind: "Practice",
            title: "Real estate operating models",
            image: photos.reTeamSofa,
            alt: "Real estate",
            href: { label: "Real Estate", to: "/real-estate" },
          },
        ]}
      />

      <WaveRule />
      <ExecutivePass id="consultancy" includeOpen={false} covered={["faq", "process"]} />
      <FeaturedInsightsBanner />
      <BurgundyCTA
        eyebrow="Discuss your requirement"
        title="Ready to strengthen your HR foundation?"
        body="Tell us where the gaps are and we will recommend the engagement model that fits your stage of growth."
        primaryLabel="Start with a diagnostic"
        primaryTo="/contact"
        secondaryLabel="Explore management consultancy"
        secondaryTo="/management-consultancy"
      />
    <MetricStrip eyebrow="Evidence" title="Consultancy" items={[{ value: "1", label: "Named lead" }, { value: "48h", label: "Response" }, { value: "12mo", label: "Guarantee" }, { value: "GCC", label: "Coverage" }]} />
<IndustryTalkForm title="Discuss Consultancy" />
    </Layout>
  );
}
