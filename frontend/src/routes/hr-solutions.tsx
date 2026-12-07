import { PromoSplitBand, TalentCommunityBand, ReadyToTalk, SideBySideThumbs, ThinPromoSplit, WorkAreaCards } from "@/components/site/institutional-panels";
import { createFileRoute } from "@tanstack/react-router";
import { KitCardRail, KitImpactCards, KitPromoBanner, KitFeatureBand, KitMosaic } from "@/components/site/editorial-kit";
import { BigStatement } from "@/components/site/editorials";
import { Layout, PageHero } from "@/components/site/Layout";
import { photos } from "@/lib/photos";
import { studio } from "@/lib/studio";
import { VisualStory, DarkPerspective } from "@/components/site/visual";
import {
  WaveSection,
  ArchStatement,
  BurgundyCTA,
  WaveRule,
} from "@/components/site/firm-chrome";
import {
  SplitFeature,
  PrincipleBand,
  ComparisonLedger,
} from "@/components/site/frameworks";
import {
  FindingRows,
  FolioMosaic,
  ValueFlow,
  DarkFindings,
  FeaturedInsightsBanner,
} from "@/components/site/institution";
import {
  MandateLedger,
  AskRegister,
  OutcomeSpine,
  TwinLedgers,
  ContrastPair,
} from "@/components/site/publication";

export const Route = createFileRoute("/hr-solutions")({
  component: HrSolutions,
  head: () => ({
    meta: [
      { title: "HR Solutions | People, Payroll & Compliance | H-Hunters" },
      {
        name: "description",
        content:
          "End-to-end HR solutions in the UAE and GCC: HR strategy and organisational design, payroll and WPS, visa and PRO, labour-law compliance, performance, leadership development and outsourced HR desk.",
      },
      { property: "og:title", content: "HR Solutions | H-Hunters" },
      {
        property: "og:description",
        content:
          "One accountable HR practice for the UAE and GCC — strategy, payroll, compliance, performance and an outsourced HR desk, run to a written standard.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/hr-solutions" },
      { property: "og:image", content: photos.hrDubaiTowers },
    ],
    links: [{ rel: "canonical", href: "/hr-solutions" }],
  }),
});

const capabilities = [
  {
    id: "hr-strategy",
    title: "HR Strategy & Organisational Design",
    what: "A people plan written the way a commercial plan is written — outcomes, owners, cost and a date — with an operating model and reporting lines that match the work rather than a chart copied from a multinational.",
    when: "Use this when the organisation has outgrown its structure, when accountability is unclear, or when the board needs a people plan it can actually fund.",
    included:
      "Operating-model design, role architecture and job families, span-of-control review, workforce plan and a written HR strategy with an owner and a review point for every recommendation.",
    timeline: "Typically 3–6 weeks from diagnostic to a signed-off model, depending on headcount and complexity.",
  },
  {
    id: "payroll-wps",
    title: "Payroll & Wage Protection System",
    what: "WPS-compliant payroll processing, salary disbursement, leave and end-of-service calculations and payslip administration — the machinery that must run, on schedule, without drama.",
    when: "For businesses that want payroll off the leadership team's plate, or that have had WPS files rejected and need it run correctly the first time.",
    included:
      "Monthly payroll run, WPS SIF generation and submission, gratuity and leave accrual, payslips, and a monthly reconciliation your finance director can audit.",
    timeline: "Onboarded within one to two payroll cycles, with a documented handover of existing records.",
  },
  {
    id: "visa-pro-compliance",
    title: "Visa, PRO & Labour-Law Compliance",
    what: "Employment visas, labour cards, Emirates ID and government-portal transactions through Amer and Tasheel, alongside practical guidance on contracts, working hours, leave and end-of-service under UAE labour law.",
    when: "When workforce documentation must stay compliant as you hire, transfer and renew — and when a labour dispute or audit cannot be left to chance.",
    included:
      "Visa applications, renewals and cancellations, medical and Emirates ID coordination, a government-transaction tracker, and standing labour-law advisory on contracts and disputes.",
    timeline: "Transactions handled to government SLAs; advisory available on a project or retained basis.",
  },
  {
    id: "performance-development",
    title: "Performance & Leadership Development",
    what: "Appraisal cycles, goal-setting and manager coaching that turn performance management from an annual form-filling exercise into a genuine tool — plus leadership development, succession and executive coaching.",
    when: "When good people plateau, when managers avoid difficult conversations, or when the bench behind key seats is thin.",
    included:
      "Competency frameworks, review templates and manager guides, a leadership-development curriculum, a succession map for critical roles, and confidential one-to-one executive coaching.",
    timeline: "Framework design in 2–4 weeks; development and coaching programmes run across an agreed cycle.",
  },
  {
    id: "employee-relations",
    title: "Employee Relations & Policy",
    what: "Bespoke policy manuals and employee handbooks drafted to reflect UAE labour law and the culture you want to build, with a due process for grievance, discipline and difficult conversations designed before the meeting.",
    when: "For a first employee handbook, a policy refresh after growth, or when an employee-relations matter must be handled in a way a reasonable person would recognise.",
    included:
      "Policy manual and handbook, disciplinary and grievance procedures, conduct and leave policy, and manager scripts for the conversations that currently fail.",
    timeline: "A complete handbook and policy set is typically delivered within 3–5 weeks.",
  },
  {
    id: "outsourced-hr",
    title: "Outsourced HR Desk & Technology",
    what: "A dedicated point of contact for day-to-day employee queries, leave and document requests and HR administration — your HR desk without the fixed headcount — with vendor-neutral advice on the HRIS and payroll technology underneath it.",
    when: "For businesses not yet ready for a full-time HR hire, or that want a senior HR presence on an agreed number of days per month.",
    included:
      "A named HR contact, employee query handling, records and document management, HRIS selection and configuration advice, and monthly reporting to your leadership.",
    timeline: "A standing desk that can begin within days once scope and access are agreed.",
  },
];

const engagementModels = [
  {
    tag: "Model",
    title: "Project engagement",
    body: "A fixed-scope, fixed-timeline piece of work — a handbook, an operating model, a payroll transition — delivered against agreed milestones.",
  },
  {
    tag: "Model",
    title: "Retained advisory",
    body: "An ongoing partnership where our consultants remain on call for policy, compliance and periodic reviews across the year.",
  },
  {
    tag: "Model",
    title: "Fractional HR function",
    body: "A part-time, senior HR presence for businesses not yet ready for a full-time hire, covering the full employee lifecycle.",
  },
  {
    tag: "Model",
    title: "Outsourced HR desk",
    body: "The complete operational layer — payroll, PRO, compliance and the employee desk — run as an extension of your business.",
  },
];

const outcomes = [
  "A people plan the board can fund — with an owner and a date on every line",
  "Payroll and WPS that clear the first time, every month",
  "Workforce documentation that survives a labour audit",
  "Managers equipped for the conversations that currently fail",
  "A succession bench behind every business-critical seat",
  "One accountable HR partner across strategy, payroll and the desk",
];

const faqs = [
  {
    q: "Can we start with one service and add more later?",
    a: "Yes. Most clients begin with a single function — payroll, an employee handbook or a visa desk — and expand the scope once they see how it integrates with the rest of the people operation.",
  },
  {
    q: "How is HR Solutions different from your Consultancy practice?",
    a: "Consultancy is the board-level advisory and framework design. HR Solutions is the standing, run-it-for-you layer — payroll, PRO, compliance and the outsourced desk — that keeps the people operation working month to month.",
  },
  {
    q: "Do you keep advice current with UAE labour law?",
    a: "Our teams track legislative updates and government-portal changes as standard practice, and retained clients receive proactive notice of changes that affect their policies, contracts or payroll.",
  },
  {
    q: "Will we have a single point of contact?",
    a: "Yes. Every HR Solutions client is assigned a named account contact who coordinates across payroll, PRO, compliance and the employee desk — escalation is a person, not a ticket queue.",
  },
  {
    q: "Can HR Solutions be combined with recruitment?",
    a: "Absolutely. Recruitment places the person; HR Solutions runs the payroll, compliance and performance systems that keep good hires in place. Many clients use both under one accountable team.",
  },
];

function HrSolutions() {
  return (
    <Layout>
      <PageHero
        eyebrow="HR Solutions"
        title="The complete HR function, run as one accountable practice."
        intro="Strategy, payroll, compliance, performance and an outsourced desk — the people operation a UAE business actually runs on, delivered to a written standard by one accountable team."
        image={photos.mmIntC}
        imageAlt="An HR leadership panel in session — people, not skyline"
        breadcrumbs={[{ label: "HR Solutions" }]}
      />

      <KitCardRail
        eyebrow="Welcome to H-Hunters HR Solutions"
        title="Where people strategy meets everyday delivery"
        cards={[
          { image: photos.coachingOneToOne, alt: "A confidential one-to-one coaching session" },
          { image: photos.interviewPair, alt: "A structured interview between two professionals" },
          {
            image: photos.hrDubaiTowers,
            alt: "Dubai towers at golden hour",
            tag: "HR Solutions",
            meta: "Practice",
            title: "One accountable team across strategy, payroll and the HR desk",
            to: "/consultancy",
          },
          { image: photos.mmAdvA, alt: "A team collaborating across a workplace" },
          { image: photos.laptopReport, alt: "The controls behind a compliant payroll run" },
        ]}
      />

      <BigStatement
        eyebrow="Why the brief lands here"
        figure="1 in 3"
        statement="senior appointments in the GCC underperform within eighteen months — almost always a fit and operating-model problem, not a talent shortage."
        note="We diagnose the people system before we recruit into it, so the next senior hire inherits a structure that works rather than the same unresolved Tuesday."
        metrics={[
          { value: "9", label: "Scored maturity domains" },
          { value: "14d", label: "Diagnostic data window" },
          { value: "3", label: "Horizon planning stages" },
          { value: "GCC", label: "UAE · KSA · Qatar" },
        ]}
      />

      <VisualStory
        chapters={[
          {
            eyebrow: "Structure",
            title: "The people architecture, designed to match the work.",
            body: "We map decisions and workflow, then build reporting lines and role families around them. A chart copied from a multinational is not a design — it is a liability waiting for a re-org.",
            image: photos.mmC3,
            alt: "A working floor whose structure matches the work it does",
          },
          {
            eyebrow: "Operation",
            title: "The machinery that must simply run.",
            body: "Payroll, WPS, visas and the employee desk are not projects — they are a standing operation. We run them to SLA so your leaders spend their hours on the business, not the paperwork.",
            image: photos.laptopReport,
            alt: "The controls behind a compliant monthly payroll run",
            flip: true,
          },
        ]}
      />

      <DarkPerspective
        image={photos.mmPplC}
        alt="A small leadership team working a people decision"
        eyebrow="The H-Hunters view"
        title="HR is only real once someone owns a date."
        body="Advisory that a finance director cannot price is a workshop, not a plan. Every recommendation is handed over with an owner, an effort estimate and a review point."
      />

<MandateLedger
        kicker="Our capability"
        title="Six HR capability areas, delivered as one or combined."
        body="Most clients start with a single area — a payroll transition, a first handbook, a visa desk — then expand the scope once they see how the pieces integrate. Each is scoped by the same accountable team."
        rows={capabilities}
      />

<ValueFlow
        kicker="Engagement models"
        title="From one function to a fully outsourced desk."
        steps={engagementModels}
        images={[
          { image: photos.mmC3, alt: "A scoped project working session" },
          { image: photos.mmIntC, alt: "A retained advisory panel in session" },
          { image: photos.mmPplC, alt: "A senior HR presence working a people decision" },
          { image: photos.laptopReport, alt: "The controls behind a fully outsourced HR desk" },
        ]}
      />

      <OutcomeSpine
        kicker="What you receive"
        title="Tangible outcomes, not a filed-away deck."
        body="Every engagement ends with systems and documents your team keeps using — payroll that runs, files that survive an audit, and managers who can hold the conversation."
        items={outcomes}
        image={photos.womenCollaborating}
        alt="HR leaders collaborating on a people plan"
      />

      <KitImpactCards
        eyebrow="Client impact"
        title="Beyond HR admin. Real operational impact."
        more={{ label: "See all capabilities", to: "/consultancy" }}
        cards={[
          {
            image: photos.laptopReport,
            alt: "A payroll controller reviewing a monthly WPS file",
            stat: { value: "WPS", label: "Payroll that clears first time" },
            tag: "Payroll & compliance",
            title: "How a monthly payroll run stopped being a risk",
            body: "From one-person spreadsheets to a documented, reconciled WPS cycle your finance director can audit.",
            href: { label: "Learn more", to: "/capabilities/payroll-management" },
          },
          {
            image: photos.mmPplC,
            alt: "A leadership team working a people decision",
            stat: { value: "Plan", label: "Owner on every line" },
            tag: "Strategy & design",
            title: "A people plan the board can actually fund",
            href: { label: "Learn more", to: "/capabilities/hr-strategy-advisory" },
          },
          {
            image: photos.womenCollaborating,
            alt: "HR leaders collaborating",
            tag: "Visa, PRO & labour law",
            title: "Workforce documentation that survives an audit",
            body: "Visas, labour cards and contracts handled to government SLAs, with advisory on call when a dispute lands.",
            href: { label: "Learn more", to: "/capabilities/visa-pro-services" },
          },
        ]}
      />

      <KitPromoBanner
        title="HR Operating Review: don’t confuse HR activity with HR value"
        body="A short diagnostic of your structure, payroll and compliance against UAE requirements — ending with an owner and a date on every recommendation."
        href={{ label: "Request the review", to: "/contact" }}
        image={photos.mmIntC}
        alt=""
      />

      <FolioMosaic
        kicker="The desks the people operation runs on"
        title="Payroll, portals, policy and the rooms where a plan is decided."
        plates={[
          {
            image: photos.coachingOneToOne,
            alt: "A confidential one-to-one coaching session",
            caption: "Coaching & development · Judgement under time pressure",
            body: "One-to-one coaching and manager development that change how the room holds a difficult conversation.",
          },
          {
            image: photos.mmAdvC,
            alt: "A corporate training seminar in progress",
            caption: "Corporate training · Curriculum the firm can run without us",
            body: "Programmes designed to a written standard, with materials your team keeps using after the engagement ends.",
          },
          {
            image: photos.interviewPair,
            alt: "A structured interview between two professionals",
            caption: "Assessment & hiring · Evidence before chemistry",
            body: "Scorecarded interviews and referencing that put a name on the table the board can defend.",
          },
          {
            image: photos.mmAdvA,
            alt: "A team collaborating across a workplace",
            caption: "Employee relations · Policy that survives a dispute",
            body: "Handbooks, grievance routes and manager scripts written to UAE labour law and the culture you intend to keep.",
          },
        ]}
      />

      <TwinLedgers
        kicker="How the practice runs"
        title="What we run for you — and what stays yours."
        left={{
          kicker: "We carry the load",
          title: "The standing operation",
          items: [
            "Monthly payroll, WPS submission and reconciliation",
            "Visa, PRO and government-portal transactions",
            "Policy, contracts and labour-law compliance",
            "The employee desk — queries, leave and documents",
          ],
        }}
        right={{
          kicker: "You keep the visibility",
          title: "The decisions that stay yours",
          items: [
            "Headcount, budget and the people strategy itself",
            "Reward decisions and the culture you want to build",
            "A named account owner, not a ticket queue",
            "Monthly reporting your finance director can audit",
          ],
        }}
      />

      <ComparisonLedger
        eyebrow="Two ways to run HR"
        title="An accountable partner beats a stack of point vendors."
        left={{
          heading: "A stack of separate suppliers",
          points: [
            "Payroll, PRO and advisory bought from different desks",
            "The joins between them become your problem to manage",
            "Nobody owns the outcome when something falls through",
            "Advice arrives as a deck, not a system your team can run",
          ],
        }}
        right={{
          heading: "The H-Hunters approach",
          points: [
            "One accountable team across strategy, payroll and the desk",
            "The joins are ours to manage, not yours",
            "A named owner and a review point on every recommendation",
            "Deliverables your team keeps using without us in the room",
          ],
        }}
      />

      <DarkFindings
        kicker="How engagements work"
        title="A five-step handover, then steady-state delivery."
        items={[
          { title: "Diagnostic", body: "We review your current structure, payroll and compliance against UAE requirements and best practice." },
          { title: "Scope agreement", body: "We agree the deliverables, engagement model and reporting cadence in writing." },
          { title: "Transition", body: "We take on existing processes and records with minimal disruption to day-to-day operations." },
          { title: "Ongoing delivery", body: "Our teams run the agreed functions to SLA, with a named contact for escalation." },
          { title: "Review & scale", body: "We revisit scope periodically and adjust as the business grows or requirements change." },
        ]}
      />


      <KitFeatureBand
        eyebrow="Talk to the practice"
        title="Ask us about your people operation"
        body="Tell us which functions are slowing the team down — payroll, visas, policy, performance or the employee desk. We will shape the answer around the work, not a package name."
        href={{ label: "Ask us a question", to: "/contact" }}
        image={photos.mmC3}
        alt="A working floor whose structure matches the work it does"
      />

      <AskRegister
        invert
        title="Before you hand over the people operation."
        items={faqs}
      />

<FindingRows
        grid
        kicker="What we typically find"
        title="Where the people operation usually breaks."
        items={[
          { title: "A structure copied, not designed", body: "Reporting lines borrowed from a multinational that do not match how the work actually flows." },
          { title: "Payroll that cannot survive WPS", body: "A monthly run held together by one person and a spreadsheet, with files that get rejected." },
          { title: "Compliance left to chance", body: "Contracts, hours and end-of-service handled ad hoc — fine until a dispute or an audit arrives." },
          { title: "Performance as a form, not a tool", body: "An annual appraisal nobody uses, while managers avoid the conversations that matter." },
        ]}
      />

<ContrastPair
        left={{
          kicker: "The engagement",
          title: "Scoped to how much of the operation you want to hand over.",
          body: "From a single function to a fully outsourced desk — quoted against headcount and the functions you actually want run, not a fixed package name.",
          items: [
            "Essential support — a single function taken off your plate",
            "Combined operations — several functions, one account team",
            "Full outsourced HR — the complete operational layer",
          ],
        }}
        right={{
          kicker: "The standard",
          title: "One named contact. Audit-ready files.",
          body: "You keep the visibility. We carry the load. Documentation is kept as if an auditor arrived on Tuesday.",
          items: [
            "A single account owner across payroll, PRO and the desk",
            "Monthly reporting a finance director can audit",
            "Scope that can grow or contract with headcount",
          ],
        }}
      />

      <KitMosaic
        tiles={[
          {
            image: photos.hrDubaiTowers,
            alt: "Dubai skyline",
            eyebrow: "About H-Hunters",
            title: "Where people strategy meets applied delivery",
            body: "One accountable team across strategy, payroll, compliance and the HR desk, delivered to a written standard.",
            href: { label: "See how we work", to: "/about" },
          },
          {
            image: photos.mmAdvC,
            alt: "A corporate training seminar",
            eyebrow: "Our practice",
            title: "Board-level advisory and framework design",
            body: "Operating models, governance and frameworks a board can fund and a team can run.",
            href: { label: "Explore consultancy", to: "/consultancy" },
          },
          {
            image: photos.coachingOneToOne,
            alt: "A coaching conversation",
            tone: "dark",
            eyebrow: "Work with us",
            title: "Scope your HR project",
            body: "Tell us which functions are slowing the team down and we will scope a solution around the work.",
            href: { label: "Get in touch", to: "/contact" },
          },
        ]}
      />

      <WaveRule />
      <FeaturedInsightsBanner />
      <BurgundyCTA
        eyebrow="Discuss your requirement"
        title="Ready to take the people operation off your plate?"
        body="Tell us which functions are slowing the team down. We will shape an HR solution around the work — not a package name."
        primaryLabel="Scope a project"
        primaryTo="/contact"
        secondaryLabel="Explore consultancy"
        secondaryTo="/consultancy"
      />
    <PromoSplitBand eyebrow="Practice" title="Hr Solutions" body="Scoped for durable outcomes." primary={{ label: "Discuss", to: "/contact" }} secondary={{ label: "Services", to: "/services" }} tone="secondary" />
<TalentCommunityBand />
    </Layout>
  );
}
