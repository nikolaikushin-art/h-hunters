import { photos } from "./photos";
import { sectorCategories, sectors, featuredSectorSlug, getSector } from "./sectors";
import { aboutCategories, aboutPages, contactCategories, contactPages } from "./firm-pages";

export type NavItem = {
  label: string;
  to: string;
  params?: Record<string, string>;
  desc?: string;
};

export type NavColumn = {
  heading: string;
  to: string;
  params?: Record<string, string>;
  items: NavItem[];
  numeral?: string;
  /** Unique call-to-action label shown under the column. */
  cta?: string;
  image?: string;
  blurb?: string;
};

export type NavFeature = {
  image: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  to: string;
  params?: Record<string, string>;
  burgundy?: boolean;
};

export type MenuKey =
  | "hrsolutions"
  | "recruitment"
  | "consultancy"
  | "realestate"
  | "domestic"
  | "sectors"
  | "about"
  | "contact";

export type MenuDef = {
  key: MenuKey;
  label: string;
  to: string;
  columns: NavColumn[];
  feature: NavFeature;
};

/** Dedicated hamburger-panel photographs — independent of page heroes. */
export type OverlayEditorial = {
  src: string;
  alt: string;
  kicker: string;
  caption: string;
};

const cap = (slug: string): NavItem["to"] => `/capabilities/${slug}`;

const hrSolutions: MenuDef = {
  key: "hrsolutions",
  label: "HR Solutions",
  to: "/hr-solutions",
  columns: [
    {
      heading: "HR Strategy & Structure",
      numeral: "01",
      blurb: "The people architecture a board can fund — designed, not copied.",
      to: "/hr-solutions",
      items: [
        {
          label: "HR Strategy & Advisory",
          to: cap("hr-strategy-advisory"),
          desc: "People plans with an owner and a date",
        },
        {
          label: "Organisational Design",
          to: cap("organisational-design"),
          desc: "Reporting lines that match the work",
        },
        {
          label: "Workforce Planning",
          to: cap("workforce-planning"),
          desc: "Demand modelled, not guessed",
        },
        {
          label: "Succession Planning",
          to: cap("succession-planning"),
          desc: "Leadership continuity, planned early",
        },
      ],
    },
    {
      heading: "People & Performance",
      numeral: "02",
      blurb: "The employee relationship and how it is managed day to day.",
      to: "/hr-solutions",
      items: [
        {
          label: "Employee Relations",
          to: cap("employee-relations"),
          desc: "Due process a reasonable person recognises",
        },
        {
          label: "Performance Management",
          to: cap("performance-management"),
          desc: "A management tool, not a form",
        },
        {
          label: "Leadership Development",
          to: cap("leadership-development"),
          desc: "Capability built before it is needed",
        },
        {
          label: "Corporate Training",
          to: cap("corporate-training"),
          desc: "Programmes tied to the work",
        },
      ],
    },
    {
      heading: "Payroll & Compliance",
      numeral: "03",
      blurb: "The machinery that must run without drama — UAE law aligned.",
      to: "/hr-solutions",
      items: [
        {
          label: "Payroll Management",
          to: cap("payroll-management"),
          desc: "WPS-compliant, on schedule",
        },
        {
          label: "Wage Protection System",
          to: cap("wage-protection-system"),
          desc: "WPS files that clear the first time",
        },
        {
          label: "End of Service Benefits",
          to: cap("end-of-service-benefits"),
          desc: "Gratuity calculated correctly",
        },
        {
          label: "Labour Law Compliance",
          to: cap("labour-law-compliance"),
          desc: "Contracts, hours and leave, defensible",
        },
      ],
    },
    {
      heading: "Operations & Technology",
      numeral: "04",
      blurb: "The outsourced desk, the systems and the employer brand around it.",
      to: "/hr-solutions",
      items: [
        {
          label: "HR Outsourcing",
          to: cap("hr-outsourcing"),
          desc: "Your HR desk without the headcount",
        },
        {
          label: "People, HR & Technology",
          to: "/people-hr-technology",
          desc: "HRIS, payroll tech and people data",
        },
        {
          label: "Employer Branding",
          to: cap("employer-branding"),
          desc: "Attractive to the talent you want",
        },
        {
          label: "Visa & PRO Services",
          to: cap("visa-pro-services"),
          desc: "Amer, Tasheel and Emirates ID",
        },
      ],
    },
  ],
  feature: {
    image: photos.hrDubaiTowers,
    eyebrow: "The people function, run as one",
    title: "HR Solutions, delivered end to end.",
    body: "Strategy, payroll, compliance and performance — one accountable HR practice for the UAE and GCC.",
    cta: "Explore HR Solutions",
    to: "/hr-solutions",
    burgundy: true,
  },
};

const recruitment: MenuDef = {
  key: "recruitment",
  label: "Recruitment",
  to: "/services",
  columns: [
    {
      heading: "Search & Selection",
      numeral: "01",
      blurb: "Retained and permanent work — from the written brief to day 100.",
      to: "/services",
      items: [
        {
          label: "Executive Search",
          to: cap("executive-search"),
          desc: "Retained board & C-suite search",
        },
        {
          label: "Permanent Recruitment",
          to: cap("permanent-recruitment"),
          desc: "Evidence-based shortlists",
        },
        {
          label: "Contract & Temporary",
          to: cap("contract-staffing"),
          desc: "Compliant, sponsored capacity",
        },
        {
          label: "Assessment & Referencing",
          to: cap("assessment-referencing"),
          desc: "Scorecards and off-list evidence",
        },
        {
          label: "Offer & Onboarding",
          to: cap("offer-onboarding"),
          desc: "The appointment through day 100",
        },
        {
          label: "Talent Mapping",
          to: cap("talent-mapping"),
          desc: "Named markets, not job boards",
        },
      ],
    },
    {
      heading: "Scale & Reach",
      numeral: "02",
      blurb: "Volume, international search, RPO and the capacity to mobilise.",
      to: "/services",
      items: [
        {
          label: "Volume & Project Hiring",
          to: cap("volume-hiring"),
          desc: "Mobilisation at scale",
        },
        {
          label: "International Recruitment",
          to: cap("international-recruitment"),
          desc: "Global sourcing, ethical",
        },
        {
          label: "Workforce Planning",
          to: cap("workforce-planning"),
          desc: "Demand modelled, not guessed",
        },
        { label: "Managed Recruitment", to: cap("rpo"), desc: "An embedded hiring operation" },
        {
          label: "Interim Management",
          to: cap("interim-management"),
          desc: "Leadership that can start Monday",
        },
      ],
    },
    {
      heading: "Market Needs",
      numeral: "03",
      blurb: "The industries that sit beside the method — hotels, property, households.",
      to: "/hospitality",
      items: [
        {
          label: "Hospitality Recruitment",
          to: "/hospitality",
          desc: "Luxury hotels, F&B and clubs",
        },
        {
          label: "Real Estate Recruitment",
          to: "/real-estate/$slug",
          params: { slug: "recruitment" },
          desc: "Agents, leaders and managers",
        },
        {
          label: "Domestic Staffing",
          to: "/domestic-staffing",
          desc: "Private residences, institutional method",
        },
      ],
    },
    {
      heading: "For You",
      numeral: "04",
      blurb: "Whether you are hiring, or looking.",
      to: "/employers",
      items: [
        { label: "Employers", to: "/employers", desc: "Submit a recruitment brief" },
        { label: "Jobs", to: "/job-seekers", desc: "Confidential candidate registration" },
      ],
    },
  ],
  feature: {
    image: photos.recHiringPanel,
    eyebrow: "From mandate to appointment",
    title: "Recruitment, done as a discipline.",
    body: "Verified track records, structured assessment and guarantee-backed placements.",
    cta: "Explore Recruitment",
    to: "/services",
  },
};

const consultancy: MenuDef = {
  key: "consultancy",
  label: "Consultancy",
  to: "/consultancy",
  columns: [
    {
      heading: "Strategy & Management",
      numeral: "01",
      blurb: "Running, directing and organising the business to perform.",
      to: "/management-consultancy",
      items: [
        { label: "Board Advisory", to: "/management-consultancy", desc: "Leading and running the business well" },
        { label: "Strategic Direction", to: "/management-consultancy", desc: "Direction, positioning & priorities" },
        { label: "Organisational Development", to: "/management-consultancy", desc: "Built to perform and to scale" },
        { label: "Performance Improvement", to: "/management-consultancy", desc: "Operating model & efficiency" },
      ],
    },
    {
      heading: "Structure & Foundation",
      numeral: "02",
      blurb: "How the business is modelled, founded, structured and governed.",
      to: "/solutions",
      items: [
        { label: "Operating Model", to: "/solutions", desc: "How the business creates value" },
        { label: "Licensing & Setup", to: "/solutions", desc: "Setup, licensing & governance" },
        { label: "Entity Structuring", to: "/services", desc: "Entity & operating structure" },
        { label: "Governance & Controls", to: "/services", desc: "Governance, controls & process" },
      ],
    },
    {
      heading: "Transformation & Growth",
      numeral: "03",
      blurb: "Changing how the business runs and where it grows next.",
      to: "/digital-transformation",
      items: [
        { label: "Transformation Programmes", to: "/digital-transformation", desc: "Change programmes, end to end" },
        { label: "Market Expansion", to: "/brand-development", desc: "New markets, brand & demand" },
        { label: "Workforce Planning", to: cap("workforce-planning"), desc: "Demand modelled, not guessed" },
        { label: "Interim Management", to: cap("interim-management"), desc: "Experienced leaders, on a fixed term" },
      ],
    },
    {
      heading: "Capability Building",
      numeral: "04",
      blurb: "Building capability across the organisation.",
      to: "/training-programs",
      items: [
        { label: "Programme Catalogue", to: "/training-programs", desc: "A standing corporate training program" },
        { label: "Corporate Training", to: cap("corporate-training"), desc: "Curriculum, delivery & certification" },
        { label: "Leadership Development", to: cap("leadership-development"), desc: "Capability built before it is needed" },
        { label: "Executive Coaching", to: cap("executive-coaching"), desc: "One-to-one support for senior leaders" },
      ],
    },
  ],
  feature: {
    image: photos.civicBuilding,
    eyebrow: "Advice through to execution",
    title: "Integrated capabilities. Measurable impact.",
    body: "Board-level advisory across people, structure, performance and growth.",
    cta: "Explore Consultancy",
    to: "/consultancy",
  },
};

const re = (slug: string, label: string, desc: string): NavItem => ({
  label,
  to: "/real-estate/$slug",
  params: { slug },
  desc,
});

const realestate: MenuDef = {
  key: "realestate",
  label: "Real Estate",
  to: "/real-estate",
  columns: [
    {
      heading: "Talent Acquisition",
      numeral: "01",
      blurb: "The people who sell, lease and lead the floor.",
      to: "/real-estate/$slug",
      params: { slug: "recruitment" },
      items: [
        re("recruitment", "Real Estate Recruitment", "Agents, leaders & managers"),
        re("sales-leadership", "Sales Leadership", "Team leaders & sales directors"),
        re("board-executive", "Board & Executive Search", "CEO, COO & board"),
        re("property-support", "Property Support Staff", "The back office behind the deal"),
        re("advisory-support", "Advisory & Support", "Standing counsel for owners"),
      ],
    },
    {
      heading: "Operations & Sales",
      numeral: "02",
      blurb: "Brokerage, property management and the conversion engine.",
      to: "/real-estate",
      items: [
        re("brokerage-solutions", "Brokerage Solutions", "Structure & scale the floor"),
        re("sales-consultancy", "Sales & Commercial", "A funnel that converts"),
        re("property-management", "Property Management", "Protect landlord returns"),
        re("leasing-operations", "Leasing Operations", "Occupancy as an operating system"),
        re("developer-sales", "Developer Sales", "Launch suites and inventory"),
      ],
    },
    {
      heading: "Strategy & Growth",
      numeral: "03",
      blurb: "Advisory, brand, technology and the training program.",
      to: "/real-estate/$slug",
      params: { slug: "management-consultancy" },
      items: [
        re("management-consultancy", "Real Estate Management", "Property-only advisory"),
        re("marketing-brand", "Marketing & Brand", "Attract listings & agents"),
        re("technology", "Digital & Technology", "CRM, automation & data"),
        re("training-programs", "Training Programs", "New licences to producers"),
      ],
    },
  ],
  feature: {
    image: photos.reBurj,
    eyebrow: "Specialist property practice",
    title: "Building stronger real estate businesses.",
    body: "People, operations, sales, management, technology and growth.",
    cta: "Explore Real Estate",
    to: "/real-estate",
    burgundy: true,
  },
};

const dom = (slug: string, label: string): NavItem => ({
  label,
  to: "/domestic-staffing/$slug",
  params: { slug },
});

const domestic: MenuDef = {
  key: "domestic",
  label: "Domestic",
  to: "/domestic-staffing",
  columns: [
    {
      heading: "Household Management",
      numeral: "01",
      blurb: "The seats that run a private house.",
      to: "/domestic-staffing",
      items: [
        dom("estate-manager", "Estate Manager"),
        dom("house-manager", "House Manager"),
        dom("personal-assistant", "Personal Assistant"),
        dom("executive-assistant", "Executive Assistant"),
        dom("family-office-staff", "Family Office"),
      ],
    },
    {
      heading: "Culinary & Service",
      numeral: "02",
      blurb: "Kitchen, butlering and the standard of the room.",
      to: "/domestic-staffing",
      items: [
        dom("private-chef", "Private Chef"),
        dom("butler", "Butler"),
        dom("housekeeper", "Housekeeper"),
        dom("laundry-specialist", "Laundry Specialist"),
        dom("domestic-supervisor", "Domestic Supervisor"),
      ],
    },
    {
      heading: "Family & Care",
      numeral: "03",
      blurb: "Nannies, tutors and dedicated care for the family.",
      to: "/domestic-staffing",
      items: [
        dom("nanny", "Nanny"),
        dom("governess", "Governess"),
        dom("private-tutor", "Private Tutor"),
        dom("caregiver", "Caregiver"),
        dom("elderly-care", "Elderly Care"),
      ],
    },
    {
      heading: "Estate & Security",
      numeral: "04",
      blurb: "Movement, protection, grounds and the water.",
      to: "/domestic-staffing",
      items: [
        dom("chauffeur", "Chauffeur"),
        dom("security-personnel", "Close Protection"),
        dom("gardener", "Gardener"),
        dom("maintenance-staff", "Maintenance"),
        dom("yacht-crew", "Yacht Crew"),
      ],
    },
  ],
  feature: {
    image: photos.nvMansionTrees,
    eyebrow: "Discreet household staffing",
    title: "Staff for private residences.",
    body: "Vetted household, culinary, childcare and estate professionals.",
    cta: "Explore Domestic",
    to: "/domestic-staffing",
    burgundy: true,
  },
};

const featured = getSector(featuredSectorSlug)!;

const sectorsMenu: MenuDef = {
  key: "sectors",
  label: "Sectors",
  to: "/sectors",
  columns: sectorCategories.map((cat) => ({
    heading: cat.title,
    numeral: cat.numeral,
    blurb: cat.blurb,
    to: "/sectors",
    items: sectors
      .filter((s) => s.category === cat.id)
      .map((s) => ({
        label: s.label,
        to: "/sectors/$slug",
        params: { slug: s.slug },
        desc: s.desc,
      }))
      // Mega menu shows 5 per column for visual alignment; the rest live on /sectors.
      .slice(0, 5),
  })),
  feature: {
    image: featured.image,
    eyebrow: "Expertise across industries",
    title: featured.label,
    body: "Digital product, infrastructure and the operating model behind technology businesses — talent, leadership and the work after the appointment.",
    cta: "Explore Sectors",
    to: "/sectors/$slug",
    params: { slug: featured.slug },
    burgundy: true,
  },
};

/** Institutional, non-repeating menu labels for About (page titles are unchanged). */
const aboutMenuLabel: Record<string, string> = {
  "About Us": "Firm Overview",
  "Our Story": "History",
  "Our Purpose": "Mission & Purpose",
  "Our Values": "Principles",
  "Our Approach": "Methodology",
  "Our People": "Partners & Team",
  "Our Capabilities": "Capabilities",
  "Thought Leadership": "Perspectives",
  "Client Impact": "Client Outcomes",
};

const aboutMenu: MenuDef = {
  key: "about",
  label: "About",
  to: "/about",
  columns: aboutCategories.map((cat) => ({
    heading: cat.title,
    numeral: cat.numeral,
    blurb: cat.blurb,
    to: cat.to,
    ...(cat.params ? { params: cat.params } : {}),
    items: aboutPages
      .filter((p) => p.category === cat.id)
      .map((p) =>
        p.hub
          ? { label: aboutMenuLabel[p.label] ?? p.label, to: "/about", desc: p.desc }
          : {
              label: aboutMenuLabel[p.label] ?? p.label,
              to: "/about/$slug",
              params: { slug: p.slug },
              desc: p.desc,
            },
      ),
  })),
  feature: {
    image: photos.cityOfLondon,
    eyebrow: "The firm behind the mandate",
    title: "A professional-services house, written as a publication.",
    body: "How H-Hunters is organised, who judges the work, and the intelligence behind every appointment.",
    cta: "Explore the Firm",
    to: "/about",
    burgundy: true,
  },
};

const contactMenu: MenuDef = {
  key: "contact",
  label: "Contact",
  to: "/contact",
  columns: contactCategories.map((cat) => ({
    heading: cat.title,
    numeral: cat.numeral,
    blurb: cat.blurb,
    to: cat.to,
    ...(cat.params ? { params: cat.params } : {}),
    items: contactPages
      .filter((p) => p.category === cat.id)
      .map((p) =>
        p.hub
          ? { label: p.label, to: "/contact", desc: p.desc }
          : { label: p.label, to: "/contact/$slug", params: { slug: p.slug }, desc: p.desc },
      ),
  })),
  feature: {
    image: photos.dubaiDistrict,
    eyebrow: "Offices and correspondence",
    title: "Choose the desk. A consultant answers.",
    body: "Enquiries, offices and mandates — routed to the partner who will still own the conversation.",
    cta: "Explore Offices",
    to: "/contact",
    burgundy: true,
  },
};

/**
 * Menu-only labels: every item reads as two words ("Strategy & Advisory",
 * "Executive Chauffeur") so the columns align visually. Destinations and page
 * titles are unchanged — only what the menu shows.
 */
const menuLabel: Record<string, string> = {
  // HR Solutions
  "HR Strategy & Advisory": "Strategy & Advisory",
  "Wage Protection System": "Wage Protection",
  "End of Service Benefits": "Service Benefits",
  "Labour Law Compliance": "Labour Compliance",
  "People, HR & Technology": "HR Technology",
  "Visa & PRO Services": "Visa & PRO",
  // Recruitment
  "Volume & Project Hiring": "Volume Hiring",
  "Real Estate Recruitment": "Property Recruitment",
  Employers: "Employer Services",
  Jobs: "Job Seekers",
  // Real Estate
  "Board & Executive Search": "Executive Search",
  "Property Support Staff": "Support Staff",
  "Real Estate Management": "Management Advisory",
  // Domestic
  Nanny: "Live-in Nanny",
  Butler: "Household Butler",
  Housekeeper: "Head Housekeeper",
  Governess: "Resident Governess",
  Caregiver: "Home Caregiver",
  Chauffeur: "Senior Chauffeur",
  Gardener: "Landscape Gardener",
  Maintenance: "Property Maintenance",
  // Sectors — strictly two plain words so the four columns align
  "Real Estate & Property": "Real Estate",
  "Construction & Infrastructure": "Construction Projects",
  Engineering: "Engineering Services",
  "Hospitality & Hotels": "Hospitality Leisure",
  "Aviation & Travel": "Aviation Travel",
  "Banking & Financial Services": "Financial Services",
  "Investment & Private Equity": "Private Equity",
  Insurance: "Insurance Risk",
  "Legal & Compliance": "Legal Compliance",
  "Technology & Digital": "Digital Technology",
  "Retail & Consumer": "Consumer Retail",
  "Luxury & Lifestyle": "Luxury Lifestyle",
  Automotive: "Automotive Mobility",
  Manufacturing: "Industrial Manufacturing",
  "Healthcare & Life Sciences": "Life Sciences",
  Education: "Education Training",
  "Energy & Utilities": "Energy Utilities",
  "Infrastructure & Transport": "Transport Infrastructure",
  "Government & Public Sector": "Public Sector",
  // About
  History: "Firm History",
  Principles: "Core Principles",
  Methodology: "Working Method",
  Leadership: "Leadership Team",
  Governance: "Corporate Governance",
  Capabilities: "Service Capabilities",
  Perspectives: "Expert Perspectives",
  Partnerships: "Strategic Partnerships",
  Sustainability: "Social Responsibility",
  Careers: "Join Us",
  // Contact
  "Client Enquiries": "Client Desk",
  "Media Enquiries": "Press Office",
  "Partnership Enquiries": "Partnership Desk",
  Dubai: "Dubai Office",
  London: "London Office",
  International: "International Desk",
  "Find Talent": "Talent Search",
  "Real Estate Enquiry": "Property Enquiry",
  "Candidate Enquiries": "Candidate Desk",
  "Submit a CV": "Submit CV",
  "Request a Consultation": "Book Consultation",
  "Frequently Asked Questions": "Common Questions",
};

const rawMenus: MenuDef[] = [
  hrSolutions,
  recruitment,
  consultancy,
  realestate,
  domestic,
  sectorsMenu,
  aboutMenu,
  contactMenu,
];

export const menus: MenuDef[] = rawMenus.map((m) => ({
  ...m,
  columns: m.columns.map((c) => ({
    ...c,
    items: c.items.map((i) => ({ ...i, label: menuLabel[i.label] ?? i.label })),
  })),
}));

export const firmLinks: { label: string; to: string }[] = [
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const hireCta = { label: "Hire talent", to: "/employers" as const };

/**
 * Hamburger mega-menu image system. Keys are navigation categories, not pages.
 * These photographs must never be coupled to the underlying route hero.
 */
export const overlayEditorials: Record<MenuKey, OverlayEditorial> = {
  hrsolutions: {
    src: photos.hrDubaiAerial,
    alt: "Dubai business district — the people function seen as institutional infrastructure",
    kicker: "HR Solutions",
    caption: "The people function, run as institutional infrastructure.",
  },
  recruitment: {
    src: photos.recHiringPanel,
    alt: "A corporate hiring panel assessing a shortlist",
    kicker: "Recruitment",
    caption: "Appointments judged on verified track record.",
  },
  consultancy: {
    src: photos.londonCanary,
    alt: "A financial-district tower — structure, operating model and the work that follows advice",
    kicker: "Consultancy",
    caption: "Structure, people systems and the work that follows advice.",
  },
  realestate: {
    src: photos.reLobbyAtrium,
    alt: "Architectural atrium of a contemporary residential tower",
    kicker: "Real Estate",
    caption: "The business behind the listing — talent, floor and asset.",
  },
  domestic: {
    src: photos.estateWhiteGrand,
    alt: "A private estate façade at rest, before the household is in motion",
    kicker: "Domestic",
    caption: "Private residences staffed with institutional method.",
  },
  sectors: {
    src: photos.cityAerial,
    alt: "An aerial view of a working city — sectors as they actually sit",
    kicker: "Sectors",
    caption: "Industry verticals, written as intelligence — not a list of job titles.",
  },
  about: {
    src: photos.cityOfLondon,
    alt: "Dubai's financial district — the house behind the appointment",
    kicker: "About",
    caption: "The house behind the appointment — purpose, people and judgement.",
  },
  contact: {
    src: photos.civicBuilding,
    alt: "A Dubai institutional façade — correspondence as an institutional desk",
    kicker: "Contact",
    caption: "One conversation, routed to the desk that can close it.",
  },
};

export function menuIndex(key: MenuKey): number {
  return menus.findIndex((m) => m.key === key);
}
