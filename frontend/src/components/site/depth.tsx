import { getRoleVoice } from "@/lib/page-voice";
import type { Capability } from "@/lib/capabilities";
import { capabilities } from "@/lib/capabilities";
import type { RePillar } from "@/lib/real-estate";
import { rePillars } from "@/lib/real-estate";
import type { DomesticRole } from "@/lib/domestic-types";
import { domesticRoles } from "@/lib/domestic-roles";
import { getDomesticStrategy } from "@/lib/strategy-domestic";
import { getCapStrategy } from "@/lib/strategy-capabilities";
import { getReStrategy } from "@/lib/strategy-real-estate";
import { photos } from "@/lib/photos";
import { studio } from "@/lib/studio";
import { BriefingStack, packBriefing, type BriefingData } from "./briefing";

type Pic = { image: string; alt: string; caption?: string };
type Nav = { to: string; label: string; params?: Record<string, string> };

export function InstitutionalDepth(input: Parameters<typeof packBriefing>[0]) {
  return <BriefingStack data={packBriefing(input)} />;
}

export function CapabilityInstitutional({ cap }: { cap: Capability }) {
  const s = getCapStrategy(cap);
  const rel = cap.related
    .map((slug) => capabilities.find((c) => c.slug === slug))
    .filter((c): c is Capability => Boolean(c));
  return (
    <InstitutionalDepth
      id={`cap-${cap.slug}`}
      images={[
        { image: cap.hero, alt: cap.heroAlt },
        ...cap.gallery,
        { image: cap.split.image, alt: cap.split.imageAlt },
        { image: cap.band.image, alt: cap.band.alt },
      ]}
      kicker={cap.pillar}
      title={cap.split.title}
      body={cap.split.body}
      layers={s.model}
      findings={s.findings.map((f) => ({ title: f.label, body: f.body }))}
      principles={[
        { title: "The principle", body: s.principle },
        ...s.findings.slice(0, 2).map((f) => ({ title: f.label, body: f.body })),
      ]}
      heat={cap.offer.slice(0, 5).map((o, i) => ({
        label: o.title,
        level: (i < 2 ? "high" : i < 4 ? "mid" : "low") as BriefingData["heat"][number]["level"],
      }))}
      spine={s.journey.map((j, i) => ({
        title: j.title,
        body: j.body,
        tag: ["Brief", "Evidence", "Decision", "Hold"][i] ?? "Hold",
      }))}
      hops={cap.process.slice(0, 4).map((p) => ({ title: p.title, body: p.body }))}
      table={{
        eyebrow: `${cap.pillar} · Specification`,
        title: "What we specify before anyone is approached.",
        columns: ["Element", "What good looks like"],
        rows: cap.offer.slice(0, 6).map((o) => [o.title, o.body]),
      }}
      matrix={{
        eyebrow: `${cap.pillar} · How we respond`,
        title: "The right model for the shape of the mandate.",
        body: "We match method to scarcity and criticality — rather than running every brief the same way.",
        xLabel: ["Operational role", "Business-critical role"],
        yLabel: ["Available talent", "Scarce talent"],
        quadrants: [0, 1, 2, 3].map((i) => ({
          title: cap.offer[i]?.title ?? cap.process[i]?.title ?? `Model ${i + 1}`,
          body: cap.offer[i]?.body ?? cap.process[i]?.body ?? cap.tagline,
        })),
      }}
      mapping={cap.process.map((p) => ({ title: p.title, body: p.body }))}
      architecture={[
        ...rel.slice(0, 6).map((c) => ({ title: c.nav, body: c.tagline })),
        ...cap.offer.slice(0, 3).map((o) => ({ title: o.title, body: o.body })),
      ]}
      method={s.journey.slice(0, 4)}
    />
  );
}

export function ReInstitutional({ p }: { p: RePillar }) {
  const s = getReStrategy(p.slug);
  const others = rePillars.filter((x) => x.slug !== p.slug);
  return (
    <InstitutionalDepth
      id={`re-${p.slug}`}
      images={[{ image: p.hero, alt: p.heroAlt }, ...p.gallery]}
      kicker={`Real Estate · ${p.eyebrow}`}
      title={p.tagline}
      body={p.blurb}
      layers={[
        { layer: "Board", owner: "Owner / director", body: s.audience },
        { layer: "Practice", owner: "H-Hunters", body: s.thesis },
        {
          layer: "Floor",
          owner: "Managers & producers",
          body: "The work only counts when the floor uses it without a consultant in the room.",
        },
      ]}
      findings={s.findings.map((f) => ({ title: f.label, body: f.body }))}
      principles={[
        { title: "The thesis", body: s.thesis },
        ...s.findings.slice(0, 2).map((f) => ({ title: f.label, body: f.body })),
      ]}
      heat={p.services.slice(0, 5).map((sv, i) => ({
        label: sv.name,
        level: (i < 2 ? "high" : i < 4 ? "mid" : "low") as BriefingData["heat"][number]["level"],
      }))}
      spine={s.lifecycle.map((l, i) => ({
        title: l.label,
        body: l.body,
        tag: ["Mandate", "Design", "Evidence", "Rhythm"][i] ?? "Hold",
      }))}
      hops={s.lifecycle.slice(0, 4).map((l) => ({ title: l.label, body: l.body }))}
      table={{
        eyebrow: `Real Estate · ${p.eyebrow}`,
        title: "What this practice actually has to make true.",
        columns: ["Service", "Operating note"],
        rows: p.services.slice(0, 6).map((sv) => [sv.name, sv.body]),
      }}
      matrix={{
        eyebrow: "How we respond",
        title: "Where this practice creates value — and where it leaks.",
        xLabel: ["Operations", "Growth"],
        yLabel: ["Stabilise", "Scale"],
        quadrants: s.valueCreation.slice(0, 4).map((v) => ({ title: v.label, body: v.body })),
      }}
      mapping={s.lifecycle.map((l) => ({ title: l.label, body: l.body }))}
      architecture={others.slice(0, 9).map((o) => ({ title: o.nav, body: o.tagline }))}
      method={s.lifecycle.slice(0, 4).map((l) => ({ title: l.label, body: l.body }))}
    />
  );
}

export function DomesticInstitutional({ role }: { role: DomesticRole }) {
  const s = getDomesticStrategy(role.slug, role.title);
  const others = domesticRoles.filter((r) => r.slug !== role.slug);
  return (
    <InstitutionalDepth
      id={`dom-${role.slug}`}
      images={[{ image: role.heroImage, alt: role.title }, ...role.gallery]}
      kicker={role.category}
      title={`${role.title} recruitment`}
      body={role.tagline}
      layers={s.operating}
      findings={s.findings.map((f) => ({ title: f.label, body: f.body }))}
      principles={[
        { title: "The problem", body: s.problem },
        ...s.findings.slice(0, 2).map((f) => ({ title: f.label, body: f.body })),
      ]}
      heat={role.responsibilities.slice(0, 5).map((r, i) => ({
        label: r.slice(0, 42),
        level: (i < 2 ? "high" : i < 4 ? "mid" : "low") as BriefingData["heat"][number]["level"],
      }))}
      spine={s.journey.map((j, i) => ({
        title: j.title,
        body: j.body,
        tag: ["Brief", "Evidence", "Trial", "Install", "Hold"][i] ?? "Hold",
      }))}
      hops={s.journey.slice(0, 4).map((j) => ({ title: j.title, body: j.body }))}
      table={{
        eyebrow: `${role.category} · Specification`,
        title: getRoleVoice(role.slug)?.judged ?? `How the ${role.title.toLowerCase()} seat is judged.`,
        columns: ["Standard", "What we test"],
        rows: role.responsibilities.slice(0, 6).map((r) => [r.slice(0, 32), r]),
      }}
      matrix={{
        eyebrow: "Household operating standard",
        title: "The seat is specified before anyone is approached.",
        xLabel: ["Daily work", "Exception work"],
        yLabel: ["Visible to guests", "Invisible to guests"],
        quadrants: s.framework.slice(0, 4).map((f) => ({
          title: f.heading,
          body: f.points.join(" · "),
        })),
      }}
      mapping={s.journey.map((j) => ({ title: j.title, body: j.body }))}
      architecture={others.slice(0, 9).map((r) => ({ title: r.title, body: r.tagline }))}
      method={s.journey.slice(0, 4).map((j) => ({ title: j.title, body: j.body }))}
    />
  );
}

export type StandaloneDepthPage =
  | "home"
  | "about"
  | "services"
  | "consultancy"
  | "hospitality"
  | "employers"
  | "jobs"
  | "management"
  | "people"
  | "brand"
  | "digital"
  | "training"
  | "real-estate"
  | "domestic"
  | "solutions"
  | "contact";

const standaloneCopy: Record<
  StandaloneDepthPage,
  { kicker: string; title: string; body: string; images: Pic[] }
> = {
  home: {
    kicker: "Insights",
    title: "Thought leadership on the seats that actually move an organisation.",
    body: "Search, systems, property and private households — written the way a board reads, not the way a brochure sells.",
    images: [
      { image: photos.recInterviewLight, alt: "Retained interview", caption: "Search" },
      { image: photos.strategySession, alt: "Advisory session", caption: "Systems" },
      { image: photos.reLuxuryVillaPool, alt: "Residential waterfront", caption: "Property" },
      { image: photos.chauffeurNightCar, alt: "Private mobility", caption: "Household" },
    ],
  },
  about: {
    kicker: "The firm",
    title: "H-Hunters in Dubai, and the work beyond it.",
    body: "A professional-services house judged in rooms, under time pressure, by people who will still live with the appointment.",
    images: [
      { image: photos.nkDubai2, alt: "Dubai skyline", caption: "Dubai" },
      { image: photos.roundTable, alt: "Partners at the table", caption: "Judgement" },
      { image: photos.execConversation, alt: "Confidential briefing", caption: "The brief" },
      { image: studio.officeReception, alt: "The firm as clients arrive", caption: "Arrival" },
    ],
  },
  services: {
    kicker: "Recruitment",
    title: "Every hiring model is a different craft.",
    body: "Retained, permanent, volume, RPO and interim — we choose the one the brief can survive, or we decline.",
    images: [
      { image: photos.recHiringPanel, alt: "Hiring panel", caption: "Permanent" },
      { image: photos.recInterviewTwo, alt: "Two-person interview", caption: "Retained" },
      { image: photos.recPanelInterview, alt: "Assessment panel", caption: "Assessment" },
      { image: photos.recQuietOffice, alt: "Quiet search office", caption: "Confidential" },
    ],
  },
  consultancy: {
    kicker: "People systems",
    title: "Advice is only real once someone owns a date.",
    body: "Structure, compliance, brand and capability — handed over as a system, not filed as a deck.",
    images: [
      { image: photos.strategyGlassBoard, alt: "Strategy on glass", caption: "Design" },
      { image: studio.orgWorkshop, alt: "Organisation workshop", caption: "Structure" },
      { image: photos.reviewMeeting, alt: "Review meeting", caption: "Hold" },
      { image: photos.crm, alt: "People systems", caption: "Run" },
    ],
  },
  hospitality: {
    kicker: "Hospitality",
    title: "The house is judged on Tuesday service, not the launch night.",
    body: "Luxury hotels, F&B and clubs — leadership first, craft tested, the roster as the product.",
    images: [
      { image: photos.restaurantInterior, alt: "Dining room", caption: "F&B" },
      { image: photos.resortPool, alt: "Resort terrace", caption: "Hotels" },
      { image: photos.fineDining, alt: "Fine dining", caption: "Culinary" },
      { image: photos.banquetHall, alt: "Banquet hall", caption: "Events" },
    ],
  },
  employers: {
    kicker: "For employers",
    title: "A serious brief has an owner, a date and a cost of miss.",
    body: "Tell us those three things. We will tell you the model — and whether we should take the work.",
    images: [
      { image: photos.clientMeeting, alt: "Employer briefing", caption: "The brief" },
      { image: photos.reviewMeeting, alt: "Intake", caption: "Intake" },
      { image: photos.recOfferSigning, alt: "Offer", caption: "Appointment" },
      { image: photos.execConversation, alt: "Partner conversation", caption: "Partner" },
    ],
  },
  jobs: {
    kicker: "For candidates",
    title: "We would rather represent fewer people well.",
    body: "The work before the logo. Feedback you can use. A process your current employer can trust.",
    images: [
      { image: photos.candidateProfessional, alt: "Candidate", caption: "Profile" },
      { image: photos.recCandidateWalk, alt: "Arrival", caption: "The move" },
      { image: photos.recInterviewLight, alt: "Interview", caption: "The room" },
      { image: photos.handshake, alt: "Appointment", caption: "The offer" },
    ],
  },
  management: {
    kicker: "Operating model",
    title: "Structure on the wall before it is sold as culture.",
    body: "Spans, layers, decision rights and the few numbers a board should inspect.",
    images: [
      { image: photos.consultancy, alt: "Consultancy papers", caption: "Diagnosis" },
      { image: photos.analytics, alt: "Operating analysis", caption: "Numbers" },
      { image: studio.orgFloor, alt: "Organisation floor", caption: "The chart" },
      { image: studio.orgWorkshop, alt: "Workshop", caption: "Sequence" },
    ],
  },
  people: {
    kicker: "People & technology",
    title: "A system is only real if someone runs it on Tuesday.",
    body: "Payroll, WPS, the employee file — specified as an operating problem, then as a platform.",
    images: [
      { image: photos.hrPaperwork, alt: "HR papers", caption: "The file" },
      { image: photos.screensTeam, alt: "Systems team", caption: "The stack" },
      { image: photos.nkBriefing, alt: "Strategic briefing documents", caption: "Control" },
      { image: studio.digitalCorridor, alt: "Digital workplace", caption: "Adoption" },
    ],
  },
  brand: {
    kicker: "Employer brand",
    title: "The promise has to survive the interview.",
    body: "Position, proof and the process the candidate actually sits. We do not separate them.",
    images: [
      { image: photos.womanPresenting, alt: "Brand presentation", caption: "Position" },
      { image: photos.handsTeam, alt: "Team working materials", caption: "Proof" },
      { image: photos.citySkylineNight, alt: "City night", caption: "Market" },
      { image: studio.brandMaterials, alt: "Brand materials", caption: "Craft" },
    ],
  },
  digital: {
    kicker: "Digital",
    title: "Technology is a people problem wearing a software invoice.",
    body: "Who decides, who runs, what stops — then the stack. Implementations fail in the handover.",
    images: [
      { image: photos.analytics, alt: "Digital analysis", caption: "Diagnosis" },
      { image: photos.crm, alt: "CRM", caption: "Platform" },
      { image: studio.digInfrastructure, alt: "Infrastructure", caption: "Handover" },
      { image: photos.screensTeam, alt: "Team at screens", caption: "Adoption" },
    ],
  },
  training: {
    kicker: "Training programs",
    title: "Training that has to survive Monday morning.",
    body: "Programmes around the work people actually do — interviews, briefings, floor standards.",
    images: [
      { image: photos.coachingOneToOne, alt: "Coaching", caption: "Coaching" },
      { image: photos.recCoachingChairs, alt: "Chairs", caption: "The room" },
      { image: studio.leadForum, alt: "Leadership forum", caption: "Leadership" },
      { image: studio.trainingHall, alt: "Training hall", caption: "Training programs" },
    ],
  },
  "real-estate": {
    kicker: "Property businesses",
    title: "H-Hunters in the property market.",
    body: "Talent, operations, sales and the asset — recruited and advised as one system.",
    images: [
      { image: photos.citySkylineNight, alt: "Towers at night", caption: "Market" },
      { image: photos.rePenthouseView, alt: "Penthouse view", caption: "Asset" },
      { image: photos.reLuxuryVillaPool, alt: "Villa pool", caption: "Residential" },
      { image: studio.brokerFloor, alt: "Broker floor", caption: "The desk" },
    ],
  },
  domestic: {
    kicker: "Private households",
    title: "Residences staffed with institutional method.",
    body: "Estate, culinary, childcare and care — referenced, discreet, specified before anyone is approached.",
    images: [
      { image: photos.livingRoomLuxe, alt: "Residence", caption: "The house" },
      { image: photos.chauffeurNightCar, alt: "Chauffeur", caption: "Mobility" },
      { image: studio.domChef, alt: "Private kitchen", caption: "Culinary" },
      { image: studio.domChildcare, alt: "Childcare", caption: "Care" },
    ],
  },
  solutions: {
    kicker: "The firm",
    title: "Four houses. One standard of evidence.",
    body: "Search, systems, property and household — specified, not assembled from products.",
    images: [
      { image: photos.towersUp, alt: "Towers", caption: "The firm" },
      { image: photos.glassTower, alt: "Glass tower", caption: "Practices" },
      { image: photos.recHiringPanel, alt: "Hiring", caption: "Search" },
      { image: photos.strategySession, alt: "Advisory", caption: "Systems" },
    ],
  },
  contact: {
    kicker: "How to reach us",
    title: "A useful first message contains four facts.",
    body: "Role or decision, location, timeline, and whether the work is confidential.",
    images: [
      { image: studio.contactDesk, alt: "Contact desk", caption: "Enquiry" },
      { image: photos.heroSkyline, alt: "Dubai", caption: "Dubai" },
      { image: photos.execConversation, alt: "Conversation", caption: "Reply" },
      { image: photos.officeLounge, alt: "Lounge", caption: "Meeting" },
    ],
  },
};

const standaloneLinks: Record<StandaloneDepthPage, Nav[]> = {
  home: [
    { to: "/services", label: "Recruitment" },
    { to: "/consultancy", label: "Consultancy" },
    { to: "/real-estate", label: "Real Estate" },
    { to: "/domestic-staffing", label: "Domestic Staffing" },
  ],
  about: [
    { to: "/solutions", label: "The firm" },
    { to: "/services", label: "Recruitment" },
    { to: "/consultancy", label: "Consultancy" },
    { to: "/contact", label: "Contact" },
  ],
  services: [
    { to: "/capabilities/executive-search", label: "Executive Search" },
    { to: "/capabilities/permanent-recruitment", label: "Permanent Recruitment" },
    { to: "/capabilities/volume-hiring", label: "Volume Hiring" },
    { to: "/employers", label: "For employers" },
  ],
  consultancy: [
    { to: "/management-consultancy", label: "Management Consultancy" },
    { to: "/capabilities/hr-strategy-advisory", label: "HR Strategy" },
    { to: "/people-hr-technology", label: "People & Technology" },
    { to: "/training-programs", label: "Training programs" },
  ],
  hospitality: [
    { to: "/services", label: "Recruitment" },
    { to: "/capabilities/volume-hiring", label: "Volume Hiring" },
    { to: "/training-programs", label: "Training programs" },
    { to: "/contact", label: "Brief us" },
  ],
  employers: [
    { to: "/services", label: "Recruitment" },
    { to: "/consultancy", label: "Consultancy" },
    { to: "/job-seekers", label: "Jobs" },
    { to: "/contact", label: "Contact" },
  ],
  jobs: [
    { to: "/employers", label: "Employers" },
    { to: "/services", label: "Recruitment" },
    { to: "/hospitality", label: "Hospitality" },
    { to: "/contact", label: "Register" },
  ],
  management: [
    { to: "/consultancy", label: "Consultancy" },
    { to: "/digital-transformation", label: "Digital" },
    { to: "/brand-development", label: "Brand" },
    { to: "/people-hr-technology", label: "People systems" },
  ],
  people: [
    { to: "/consultancy", label: "Consultancy" },
    { to: "/digital-transformation", label: "Digital" },
    { to: "/capabilities/payroll-management", label: "Payroll" },
    { to: "/capabilities/wage-protection-system", label: "WPS" },
  ],
  brand: [
    { to: "/capabilities/employer-branding", label: "Employer Branding" },
    { to: "/consultancy", label: "Consultancy" },
    { to: "/training-programs", label: "Training programs" },
    { to: "/contact", label: "Contact" },
  ],
  digital: [
    { to: "/people-hr-technology", label: "People & Technology" },
    { to: "/management-consultancy", label: "Operating model" },
    { to: "/consultancy", label: "Consultancy" },
    { to: "/contact", label: "Contact" },
  ],
  training: [
    { to: "/capabilities/corporate-training", label: "Corporate Training" },
    { to: "/capabilities/leadership-development", label: "Leadership" },
    { to: "/consultancy", label: "Consultancy" },
    { to: "/hospitality", label: "Hospitality" },
  ],
  "real-estate": [
    { to: "/real-estate/$slug", params: { slug: "recruitment" }, label: "RE Recruitment" },
    { to: "/real-estate/$slug", params: { slug: "brokerage-solutions" }, label: "Brokerage" },
    { to: "/real-estate/$slug", params: { slug: "leasing-operations" }, label: "Leasing" },
    { to: "/real-estate/$slug", params: { slug: "developer-sales" }, label: "Developer Sales" },
  ],
  domestic: [
    {
      to: "/domestic-staffing/$slug",
      params: { slug: "executive-assistant" },
      label: "Executive Assistant",
    },
    { to: "/domestic-staffing/$slug", params: { slug: "private-chef" }, label: "Private Chef" },
    { to: "/domestic-staffing/$slug", params: { slug: "nanny" }, label: "Nanny" },
    { to: "/domestic-staffing/$slug", params: { slug: "chauffeur" }, label: "Chauffeur" },
  ],
  solutions: [
    { to: "/services", label: "Recruitment" },
    { to: "/consultancy", label: "Consultancy" },
    { to: "/real-estate", label: "Real Estate" },
    { to: "/domestic-staffing", label: "Domestic" },
  ],
  contact: [
    { to: "/employers", label: "Employers" },
    { to: "/job-seekers", label: "Jobs" },
    { to: "/about", label: "About" },
    { to: "/solutions", label: "The firm" },
  ],
};

export function StandaloneDepth({ page }: { page: StandaloneDepthPage }) {
  const copy = standaloneCopy[page];
  const dest = standaloneLinks[page];
  return (
    <InstitutionalDepth
      id={`page-${page}`}
      kicker={copy.kicker}
      title={copy.title}
      body={copy.body}
      findings={copy.images.map((img) => ({
        title: img.caption ?? copy.kicker,
        body: copy.body,
      }))}
      architecture={dest.map((d) => ({ title: d.label, body: copy.body }))}
      table={{
        eyebrow: `${copy.kicker} · Index`,
        title: "Where this conversation sits in the firm.",
        columns: ["Practice", "Why it is on this page"],
        rows: dest.map((d) => [d.label, copy.body]),
      }}
      mapping={copy.images.map((img) => ({
        title: img.caption ?? copy.kicker,
        body: copy.body,
      }))}
    />
  );
}
