import { MediaTitleGrid, ReadyToTalk } from "@/components/site/institutional-panels";

import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { ArchStatement } from "@/components/site/firm-chrome";
import {
  DecisionFramework,
  MaturityModel,
  OperatingModel,
  ServiceJourney,
  StrategicQuestions,
} from "@/components/site/insights";
import { SplitFeature } from "@/components/site/frameworks";
import { ExecutivePass } from "@/components/site/executive";
import {
  InsightIndex,
  RelatedLedger,
  PerspectiveSplit,
} from "@/components/site/editorial";
import { FindingRows, InkClose } from "@/components/site/institution";
import { TwinLedgers, SignalStrip } from "@/components/site/publication";

export const Route = createFileRoute("/people-hr-technology")({
  component: PeopleHrTechnology,
  head: () => ({
    meta: [
      { title: "People, HR & Technology | HRIS, Hiring Systems & Careers | H-Hunters" },
      {
        name: "description",
        content:
          "Vendor-neutral advice on HRIS, recruiting and payroll technology, people data, identity for joiners and leavers, and the careers site as a hiring surface — for businesses in Dubai and the GCC.",
      },
      { property: "og:title", content: "People, HR & Technology | H-Hunters" },
      {
        property: "og:description",
        content:
          "People systems, HR technology and the careers site planned and delivered by an independent advisor — no vendor commissions.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.crm },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.crm },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/people-hr-technology" }],
  }),
});

const people = [
  { t: "HRIS & people data", b: "A single record of who works here, what they are paid, and who their manager is — structured so reports do not live in a private spreadsheet." },
  { t: "Recruiting stack", b: "ATS, requisition flow and interview scheduling connected to the HRIS, not a second copy of the same names." },
  { t: "Payroll & WPS systems", b: "Pay files, leave and end-of-service calculations that match the people record — including Wage Protection System submission where it applies." },
  { t: "Manager self-service", b: "Joiners, leave and team changes that a line manager can complete without an HR ticket for every field." },
];

const technology = [
  { t: "Identity for joiners and leavers", b: "Access granted on day one and revoked when the person leaves — email, files, buildings and the HRIS itself." },
  { t: "Integrations that operations will tend", b: "HRIS to payroll, identity and the careers site. A short list, each with a named owner after we leave." },
  { t: "Careers site as a hiring surface", b: "The public jobs page treated as part of the recruiting stack, not a brochure refresh disconnected from the ATS." },
  { t: "Vendor-neutral selection", b: "Score the process first, then the platform. We are not paid by software houses to recommend theirs." },
];

function PeopleHrTechnology() {
  return (
    <Layout>
      <PageHero
        eyebrow="Consultancy & Transformation"
        title="People systems that managers will actually use."
        intro="HRIS, recruiting, payroll technology and the careers site as a hiring surface — selected, implemented and handed over by an advisor with no vendor loyalty."
        image={photos.mmOffC}
        imageAlt="Consultants reviewing a people-systems brief on screen"
        breadcrumbs={[{ label: "People, HR & Technology" }]}
        actions={<ButtonLink to="/contact">Request a people-systems review</ButtonLink>}
      />

      <TwinLedgers
        kicker="The stack"
        title="A people record, and the systems that have to agree with it."
        left={{
          kicker: "People & HR",
          title: "The human record",
          items: people.map((w) => `${w.t} — ${w.b}`),
        }}
        right={{
          kicker: "Technology",
          title: "The stack around it",
          items: technology.map((i) => `${i.t} — ${i.b}`),
        }}
      />

      <SplitFeature
        eyebrow="Hiring surface"
        title="The careers site is part of the people stack, not a marketing leftover."
        body="Candidates judge the employer on the jobs page. If it cannot take a confidential application into the ATS, you have bought a leak — and a reputation surface nobody owns."
        points={[
          "Information architecture before visual design",
          "Application flow tied to the recruiting system you actually run",
          "Content your talent team can maintain after handover",
          "Handover documentation, not a hostage relationship with the agency",
        ]}
        image={photos.laptopProfessional}
        imageAlt="Consultant reviewing the careers site as a hiring surface"
      />

      <DecisionFramework
        eyebrow="Decision framework"
        title="Buy, configure, or leave it alone."
        body="Independent advice means we will tell you not to spend. Vendor neutrality is the point of this practice."
        columns={[
          { heading: "Buy / configure", points: ["An HRIS operations will log into on Tuesday", "Payroll and WPS tools with a named owner", "Identity that joins and leavers actually hit"] },
          { heading: "Build", points: ["The careers site as a hiring surface", "Reporting the board will open", "Integrations vendors cannot do well"] },
          { heading: "Do not touch", points: ["Systems that already work and are understood", "A second ATS because a recruiter prefers it", "A people-analytics dashboard nobody will refresh"] },
        ]}
      />

      <MaturityModel
        eyebrow="People-technology maturity"
        title="Most growing firms sit between spreadsheets and a governed HRIS."
        stages={[
          { stage: "01", label: "Spreadsheet HR", body: "Headcount lives in a private file. Risk is invisible until someone leaves with it." },
          { stage: "02", label: "Island tools", body: "ATS, payroll and identity do not share a person record. Workarounds become the process." },
          { stage: "03", label: "Connected", body: "One people record, written joiner and leaver paths, a careers site that feeds the ATS." },
          { stage: "04", label: "Governed", body: "Access reviews, renewals and people data have a monthly owner who is not the founder." },
        ]}
      />

      <OperatingModel
        eyebrow="Operating model"
        title="Who owns people technology once the project ends."
        layers={[
          { layer: "Board", owner: "CEO / CHRO", body: "Risk appetite, spend ceiling and the decision to have no internal systems lead." },
          { layer: "Advisor", owner: "H-Hunters", body: "Vendor-neutral design, selection oversight and the retained questions." },
          { layer: "Vendors", owner: "Named suppliers", body: "SLA, renewals and the work they are actually contracted to do." },
          { layer: "Users", owner: "Managers", body: "The stack only works if people will use it without a workaround." },
        ]}
      />

      <ServiceJourney
        eyebrow="Engagement journey"
        title="Diagnose, then select, then a boring monthly rhythm."
        steps={[
          { title: "Discover", body: "HRIS, ATS, payroll, identity, careers site, vendors and what already fails quietly." },
          { title: "Prioritise", body: "A sequenced list with cost, risk and whose week it lands on." },
          { title: "Deliver", body: "Fixed-scope selection or configuration with a written handover." },
          { title: "Oversee", body: "Retained advisor cover for renewals, access reviews and the next quarter’s work." },
        ]}
      />

      <StrategicQuestions
        eyebrow="Questions to settle first"
        title="People-technology spend without these answers is improvisation."
        questions={[
          { q: "Who is allowed to buy HR software today?", a: "If the answer is ‘anyone with a card’, you already have shadow tools. We start by listing them." },
          { q: "What happens to access when someone leaves on a Thursday?", a: "If nobody knows, that is the first operating procedure we write — before any platform demo." },
          { q: "Are you paying for two applicant-tracking systems?", a: "More often than boards expect. A review usually funds itself in unused licences." },
        ]}
      />

      <ArchStatement
        image={photos.developerDesk}
        alt="Specialist working through a people-systems architecture"
        eyebrow="Independent advice"
        title="Independent advice, documented handover."
        body="Every engagement ends with written documentation — architecture, credentials process, vendor contacts and renewal dates."
      />

      <FindingRows
        kicker="Engagement"
        title="Three ways to work with us."
        items={[
          { title: "People-systems review", body: "A fixed-scope audit of HRIS, recruiting, payroll technology, identity and spend, with a prioritised action list." },
          { title: "Selection & implementation", body: "Vendor-neutral selection and configuration managed end to end, from requirements through go-live and handover." },
          { title: "Retained advisor", body: "Ongoing oversight of vendors, renewals, access and roadmap for businesses without an internal people-systems lead." },
        ]}
      />
      <SignalStrip
        items={[
          { value: "8", label: "Service areas" },
          { value: "3", label: "Engagement models" },
          { value: "0", label: "Vendor commissions" },
          { value: "GCC", label: "Delivery coverage" },
        ]}
      />

      <PerspectiveSplit
        title="A people stack that outlasts any one resignation."
        body="HRIS, payroll, ATS and the few integrations that actually get used. We would rather a short, owned stack than a landscape nobody can explain on a Monday."
        help={[
          { n: "01", title: "Name the system of record", body: "If three systems tell three stories about a person, employees believe the worst one." },
          { n: "02", title: "Managers as users", body: "A portal they will not open is not a system. It is a licence." },
          { n: "03", title: "Handover", body: "Who owns the stack when the HR manager who selected it leaves." },
          { n: "04", title: "Neighbour to digital", body: "ERP and CRM are a different instruction. Do not collapse them." },
        ]}
      />
      <ExecutivePass id="people-hr-technology" />
      <InkClose
        title="Start with a review of the people systems you already pay for."
        body="Most businesses find duplicated licences, a careers site that cannot take an application, and a leaver who still has access — on the same afternoon."
        primary={{ label: "Request a people-systems review", to: "/contact" }}
        secondary={{ label: "Digital transformation", to: "/digital-transformation" }}
      />
    <MediaTitleGrid eyebrow="Related" title="From the firm" items={[{ category: "Search", title: "Executive search", image: "/images/photos/exec-team-meeting.jpg", alt: "S", href: { label: "Open", to: "/capabilities/executive-search" } }, { category: "HR", title: "HR solutions", image: "/images/photos/strategy-session.jpg", alt: "H", href: { label: "Open", to: "/hr-solutions" } }, { category: "Sectors", title: "Sectors", image: "/images/photos/civic-building.jpg", alt: "Sec", href: { label: "Open", to: "/sectors" } }]} />
<ReadyToTalk />
    </Layout>
  );
}
