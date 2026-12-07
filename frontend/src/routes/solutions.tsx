import { StatementBlock, SideBySideThumbs, MediaTitleGrid, MetricStrip, TaggedInsightRow, WorkAreaCards } from "@/components/site/institutional-panels";
import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { photos } from "@/lib/photos";
import { studio } from "@/lib/studio";
import {
  PrincipleBand,
} from "@/components/site/frameworks";
import { ExecutivePass } from "@/components/site/executive";
import {
  InsightIndex,
  RelatedLedger,
} from "@/components/site/editorial";
import { FindingRows, FolioMosaic, InkClose } from "@/components/site/institution";
import {
  AskRegister,
  SignalStrip,
  OutcomeSpine,
  TypoRule,
} from "@/components/site/publication";

export const Route = createFileRoute("/solutions")({
  component: Solutions,
  head: () => ({
    meta: [
      { title: "Business Solutions | Payroll, PRO & Back Office | H-Hunters" },
      {
        name: "description",
        content:
          "Payroll management, PRO and government liaison, company formation support, back-office administration, CRM, digital presence and outsourced HR desk services in the UAE.",
      },
      { property: "og:title", content: "Business Solutions | H-Hunters" },
      {
        property: "og:description",
        content:
          "The operational backbone behind the hire: payroll, PRO liaison, company formation support, back office, CRM, digital presence, IT support and an outsourced HR desk.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/solutions" },
    ],
    links: [{ rel: "canonical", href: "/solutions" }],
  }),
});

const solutions = [
  {
    title: "Brand Development",
    image: photos.brainstorm,
    alt: "Brand identity materials on a stone table",
    body: "Positioning, naming, identity systems, tone of voice and brand guidelines built to make your business recognisable to clients and attractive to talent.",
  },
  {
    title: "Digital Transformation",
    image: photos.serverRoom,
    alt: "Team implementing the systems behind a digital operating model",
    body: "A staged roadmap from spreadsheets and paper to an integrated, reportable operation — systems selection, process redesign, automation and adoption.",
  },
  {
    title: "People, HR & Technology",
    image: photos.crm,
    alt: "Consultants working the people systems the organisation actually runs",
    body: "Vendor-neutral advice on HRIS, recruiting and payroll technology, people data, identity for joiners and leavers, and the careers site as a hiring surface.",
  },
  {
    title: "Payroll Management",
    image: photos.laptopWork,
    alt: "Quiet office where payroll controls sit",
    body: "WPS-compliant payroll processing, salary disbursement, leave and end-of-service calculations, and payslip administration handled accurately and on schedule every month.",
  },
  {
    title: "PRO & Government Liaison",
    image: photos.deskPhone,
    alt: "Civic architecture representing government process",
    body: "Visa applications, labour card renewals, Emirates ID processing and day-to-day government portal transactions managed by a team who know the process end to end.",
  },
  {
    title: "Company Formation & Licensing Support",
    image: photos.archBlackTower,
    alt: "Institutional lobby of a newly formed entity",
    body: "Guidance through mainland and free zone company setup, trade licence applications and renewals, and the supporting documentation new entities need to start operating.",
  },
  {
    title: "Back-Office Administration",
    image: photos.openOffice,
    alt: "Administrative desk that keeps a firm running",
    body: "Document filing, correspondence, invoicing support and day-to-day administrative capacity so your core team can focus on the business, not the paperwork.",
  },
  {
    title: "CRM Implementation",
    image: photos.mmOffA,
    alt: "Consultant specifying the workflow a CRM has to serve",
    body: "Selection, configuration and rollout of a CRM or applicant tracking system, with pipeline structure, reporting and team training built around how you actually work.",
  },
  {
    title: "Website & Digital Presence",
    image: photos.mobileDesign,
    alt: "Photography and presentation as digital presence",
    body: "Corporate and careers websites, careers pages and application flows designed to represent your brand and convert visitors into applicants or enquiries.",
  },
  {
    title: "IT & Systems Support",
    image: photos.serverTech,
    alt: "Systems infrastructure",
    body: "Practical IT support for growing teams — device setup, software rollout, systems troubleshooting and ongoing helpdesk cover.",
  },
  {
    title: "Document Management",
    image: photos.execCorridor,
    alt: "Confidential document environment",
    body: "Structured filing and retrieval systems for contracts, employee files and compliance documentation, digital or physical, kept audit-ready.",
  },
  {
    title: "Outsourced HR Desk",
    image: photos.teamTable,
    alt: "A professional-services desk for employee queries",
    body: "A dedicated point of contact for day-to-day employee queries, leave requests, document requests and HR administration — your HR desk without the fixed headcount.",
  },
];

const benefits = [
  "One supplier for the operational work that sits behind every hire",
  "UAE-based teams who know local government processes first-hand",
  "Reduced administrative load on your core leadership team",
  "Consistent, audit-ready documentation and record-keeping",
  "Scalable support that grows or contracts with your headcount",
  "A single point of contact across recruitment, consultancy and solutions",
];

const faqs = [
  {
    q: "Can we start with just one service and add more later?",
    a: "Yes. Most clients begin with a single function, such as payroll or PRO liaison, and expand the scope once they see how it integrates with the rest of the business.",
  },
  {
    q: "Do you provide pricing on your website?",
    a: "Pricing depends on scope, headcount and the combination of services required, so we agree costs directly with each client after a short needs review.",
  },
  {
    q: "Who do we call when something needs fixing?",
    a: "Yes. Every business solutions client is assigned a named account contact who coordinates across payroll, PRO, IT and any other service in scope.",
  },
  {
    q: "Can business solutions be combined with recruitment and consultancy?",
    a: "Absolutely — many clients use all three practices together: recruitment to hire, consultancy to build the framework, and business solutions to run the operations behind it.",
  },
  {
    q: "Do you support company formation for new entrants to the UAE market?",
    a: "Yes. We guide new businesses through mainland and free zone formation options and connect them with the licensing steps required to start operating.",
  },
];

function Solutions() {
  return (
    <Layout>
      <PageHero
        eyebrow="Business solutions"
        title="The operational backbone behind every hire."
        intro="Recruitment places the person. Business solutions keeps the payroll, the government paperwork, the systems and the back office running smoothly around them."
        image={studio.payControls}
        imageAlt="Operations team running payroll and government paperwork"
        breadcrumbs={[{ label: "Solutions" }]}
      />

      <FindingRows
        kicker="Our capability"
        title="Nine operational services, delivered as one or combined."
        items={solutions.map((s) => ({ title: s.title, body: s.body }))}
      />

      <OutcomeSpine
        kicker="The operating case"
        title="Benefits of a single operational partner."
        body="One supplier for the work that sits behind every hire — payroll, government, systems and the desk around them."
        items={benefits}
        image={photos.opsTeam}
        alt="Operations team running the back office"
      />



      

      <FolioMosaic
        kicker="Operations, handled"
        title="The desks, portals and files the business actually runs on."
        plates={[
          { image: photos.callCentre, alt: "PRO desk processing government documents", caption: "PRO & government liaison" },
          { image: photos.dataDashboard, alt: "Consultant configuring a CRM around the actual desk", caption: "CRM implementation" },
          { image: photos.agencyDesk, alt: "Back office administration team", caption: "Back-office support" },
          { image: photos.networkCables, alt: "IT support technician at a desk", caption: "IT & systems support" },
        ]}
      />

      <AskRegister
        invert
        title="Before you hand over a function."
        items={faqs}
      />



      <PrincipleBand
        kicker="What this frees"
        statement="Every hour your leaders spend on paperwork is an hour not spent on the business. We take the operation, so you keep the focus."
      />
      <ExecutivePass id="solutions" />
      <InkClose
        title="Which operation should we run first?"
        body="Tell us which functions are slowing the team down. We will shape a solution around the work, not a package name."
        primary={{ label: "Scope a project", to: "/contact" }}
        secondary={{ label: "Payroll capability", to: "/capabilities/payroll-management" }}
      />
    <StatementBlock statement="Solutions scoped for durable outcomes." body="Named accountability." primary={{ label: "Contact", to: "/contact" }} />
      {/* was impact */}
      <span className="hidden" /></Layout>
  );
}
