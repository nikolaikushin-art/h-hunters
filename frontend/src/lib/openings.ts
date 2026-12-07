/**
 * Opening sequence content — the six sections that follow every page hero.
 * One topic per practice area; pages resolve to a topic from their pathname,
 * and capability pages inject their own name into the headings.
 * Mandates are anonymised and carry no client names or invented figures.
 */
import { capabilities } from "./capabilities";

export type Href = { label: string; to: string; params?: Record<string, string> };

export type FeedItem = {
  title: string;
  excerpt: string;
  date: string; // ISO
  kind: "Briefing" | "Practice note" | "Research" | "Mandate";
  practice: string;
  market: string;
  sector: string;
  to: string;
};

export const feedPractices = [
  "Executive search",
  "Recruitment",
  "HR solutions",
  "Consultancy",
  "Real estate",
  "Household staffing",
  "Hospitality",
  "Digital & technology",
];
export const feedMarkets = [
  "UAE",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "United Kingdom",
  "Europe",
];
export const feedSectors = [
  "Real estate & property",
  "Hospitality",
  "Financial services",
  "Technology",
  "Family offices",
  "Retail & consumer",
  "Public sector",
  "Healthcare",
];

export const feed: FeedItem[] = [
  {
    title: "Why board searches fail in the second interview, not the first",
    excerpt:
      "Most retained searches are won or lost on how the brief is framed, long before a shortlist exists. A note on structuring the first two weeks.",
    date: "2026-11-09",
    kind: "Practice note",
    practice: "Executive search",
    market: "UAE",
    sector: "Financial services",
    to: "/capabilities/executive-search",
  },
  {
    title: "Reading the GCC hiring market: where senior demand is moving",
    excerpt:
      "Property, hospitality and technology are competing for the same operating leaders. What that does to notice periods and package structure.",
    date: "2026-11-09",
    kind: "Research",
    practice: "Recruitment",
    market: "Saudi Arabia",
    sector: "Technology",
    to: "/services",
  },
  {
    title: "Designing an HR function a finance director will fund",
    excerpt:
      "Outcomes, owners, cost and a date: how to write people strategy in the language of a commercial plan.",
    date: "2026-11-05",
    kind: "Briefing",
    practice: "HR solutions",
    market: "UAE",
    sector: "Real estate & property",
    to: "/capabilities/hr-strategy-advisory",
  },
  {
    title: "The brokerage floor is where margin is made",
    excerpt:
      "Listing rights, lead distribution and conversion design decide economics before a single agent is hired.",
    date: "2026-11-02",
    kind: "Briefing",
    practice: "Real estate",
    market: "UAE",
    sector: "Real estate & property",
    to: "/real-estate",
  },
  {
    title: "Standards for a private household that runs without being managed",
    excerpt:
      "What estate managers, house managers and private chefs are actually accountable for, and how we verify it.",
    date: "2026-10-29",
    kind: "Practice note",
    practice: "Household staffing",
    market: "UAE",
    sector: "Family offices",
    to: "/domestic-staffing",
  },
  {
    title: "Hotel general managers: assessing commercial judgement, not charm",
    excerpt:
      "A structured way to test pricing, cost control and team leadership before an offer is made.",
    date: "2026-10-27",
    kind: "Briefing",
    practice: "Hospitality",
    market: "Qatar",
    sector: "Hospitality",
    to: "/hospitality",
  },
  {
    title: "Workforce plans that survive the first budget review",
    excerpt: "Linking headcount to demand drivers so the plan moves when the business does.",
    date: "2026-10-22",
    kind: "Research",
    practice: "HR solutions",
    market: "Kuwait",
    sector: "Retail & consumer",
    to: "/capabilities/workforce-planning",
  },
  {
    title: "Building a digital operating model before buying the platform",
    excerpt: "Sequencing structure, roles and data ownership ahead of technology selection.",
    date: "2026-10-20",
    kind: "Briefing",
    practice: "Digital & technology",
    market: "UAE",
    sector: "Technology",
    to: "/digital-transformation",
  },
  {
    title: "Interim leadership: when to appoint, and what to hand over",
    excerpt:
      "Interim cover works when the mandate is bounded. A practical test for the first conversation.",
    date: "2026-10-15",
    kind: "Practice note",
    practice: "Executive search",
    market: "Bahrain",
    sector: "Financial services",
    to: "/capabilities/interim-management",
  },
  {
    title: "Volume hiring without lowering the bar",
    excerpt:
      "Assessment design for hundreds of roles: where to automate, where a person must decide.",
    date: "2026-10-13",
    kind: "Practice note",
    practice: "Recruitment",
    market: "Saudi Arabia",
    sector: "Public sector",
    to: "/capabilities/volume-hiring",
  },
  {
    title: "Succession planning as a standing board agenda item",
    excerpt:
      "How leading family-owned groups keep a bench ready for the three roles that matter most.",
    date: "2026-10-08",
    kind: "Briefing",
    practice: "Consultancy",
    market: "Oman",
    sector: "Family offices",
    to: "/capabilities/succession-planning",
  },
  {
    title: "Hiring into the UK from the Gulf: the practical sequence",
    excerpt: "Sponsorship, relocation and notice periods mapped against a realistic start date.",
    date: "2026-10-06",
    kind: "Research",
    practice: "Recruitment",
    market: "United Kingdom",
    sector: "Healthcare",
    to: "/capabilities/international-recruitment",
  },
  {
    title: "Management consultancy for owner-led businesses",
    excerpt: "Professionalising the management layer without losing the founder's judgement.",
    date: "2026-10-01",
    kind: "Briefing",
    practice: "Consultancy",
    market: "UAE",
    sector: "Retail & consumer",
    to: "/management-consultancy",
  },
  {
    title: "Employer brand is what candidates hear when you are not in the room",
    excerpt:
      "Four signals candidates check before they accept an interview, and how to audit them.",
    date: "2026-09-28",
    kind: "Practice note",
    practice: "Recruitment",
    market: "Europe",
    sector: "Technology",
    to: "/capabilities/employer-branding",
  },
  {
    title: "A hospitality group opens in Riyadh: the leadership team behind it",
    excerpt:
      "An anonymised mandate: five senior appointments in ten weeks, with the sequence that made it possible.",
    date: "2026-09-24",
    kind: "Mandate",
    practice: "Hospitality",
    market: "Saudi Arabia",
    sector: "Hospitality",
    to: "/hospitality",
  },
  {
    title: "Private office staffing across two continents",
    excerpt: "An anonymised mandate: one household standard, applied in Dubai and London.",
    date: "2026-09-18",
    kind: "Mandate",
    practice: "Household staffing",
    market: "United Kingdom",
    sector: "Family offices",
    to: "/domestic-staffing",
  },
];

export type Mandate = { tag: string; title: string; body: string; to: string };
export type LibraryTile = { title: string; line: string; href: Href };
export type InsightTile = { tag: string; date: string; title: string; to: string };
export type ExpertiseTile = { kind: string; title: string; href: Href };

export type Topic = {
  key: string;
  practice: string;
  defaultPractice: string;
  feedTitle: string;
  mandates: Mandate[];
  library: LibraryTile[];
  insights: InsightTile[];
  questions: string[];
  expertise: ExpertiseTile[];
};

const cap = (slug: string, label: string, line: string): LibraryTile => ({
  title: label,
  line,
  href: { label, to: "/capabilities/$slug", params: { slug } },
});

const L = {
  search: cap(
    "executive-search",
    "Executive search",
    "Retained, fully mapped search for board and C-suite appointments.",
  ),
  perm: cap(
    "permanent-recruitment",
    "Permanent recruitment",
    "Verified shortlists for corporate, technical and commercial roles.",
  ),
  volume: cap(
    "volume-hiring",
    "Volume hiring",
    "Assessment and onboarding for hundreds of roles at a time.",
  ),
  intl: cap(
    "international-recruitment",
    "International recruitment",
    "Moves between the Gulf, the UK and Europe, end to end.",
  ),
  hr: cap(
    "hr-strategy-advisory",
    "HR strategy & advisory",
    "A people plan with owners, cost and a date.",
  ),
  orgd: cap(
    "organisational-design",
    "Organisational design",
    "Structure, spans and roles that fit the strategy.",
  ),
  wf: cap(
    "workforce-planning",
    "Workforce planning",
    "Headcount tied to demand drivers, not last year's budget.",
  ),
  lead: cap(
    "leadership-development",
    "Leadership development",
    "Programmes for the managers your growth depends on.",
  ),
  succ: cap(
    "succession-planning",
    "Succession planning",
    "A ready bench for the roles that matter most.",
  ),
  map: cap(
    "talent-mapping",
    "Talent mapping",
    "Who holds the role today, and what would move them.",
  ),
  re: {
    title: "Real estate",
    line: "Brokerage, development and property-management talent and advisory.",
    href: { label: "Real estate", to: "/real-estate" },
  } as LibraryTile,
  dom: {
    title: "Household staffing",
    line: "Estate, house and private-office professionals, vetted.",
    href: { label: "Household staffing", to: "/domestic-staffing" },
  } as LibraryTile,
  hosp: {
    title: "Hospitality",
    line: "General managers, chefs and front-of-house leaders.",
    href: { label: "Hospitality", to: "/hospitality" },
  } as LibraryTile,
  mc: {
    title: "Management consultancy",
    line: "Strategy, structure and performance for owner-led firms.",
    href: { label: "Management consultancy", to: "/management-consultancy" },
  } as LibraryTile,
  dig: {
    title: "Digital transformation",
    line: "Operating model first, platform second.",
    href: { label: "Digital transformation", to: "/digital-transformation" },
  } as LibraryTile,
  hrs: {
    title: "HR solutions",
    line: "Policy, payroll, compliance and advisory retainers.",
    href: { label: "HR solutions", to: "/hr-solutions" },
  } as LibraryTile,
  sectors: {
    title: "Sectors",
    line: "Industry briefings across built, finance, consumer and essential services.",
    href: { label: "Sectors", to: "/sectors" },
  } as LibraryTile,
  train: {
    title: "Training programmes",
    line: "Practical programmes for teams and managers.",
    href: { label: "Training programmes", to: "/training-programs" },
  } as LibraryTile,
};

const ins = (tag: string, date: string, title: string, to: string): InsightTile => ({
  tag,
  date,
  title,
  to,
});

const topics: Record<string, Topic> = {
  firm: {
    key: "firm",
    practice: "the firm",
    defaultPractice: "",
    feedTitle: "Latest from H-Hunters",
    mandates: [
      {
        tag: "Mandate",
        title: "A regional hospitality group opens its first Riyadh property",
        body: "Five senior appointments in ten weeks, sequenced so each hire could shape the next.",
        to: "/hospitality",
      },
      {
        tag: "Mandate",
        title: "A family office builds a private-staff standard across two cities",
        body: "One household framework applied in Dubai and London.",
        to: "/domestic-staffing",
      },
      {
        tag: "Mandate",
        title: "An owner-led retailer professionalises its management layer",
        body: "Structure, roles and a leadership bench in two quarters.",
        to: "/management-consultancy",
      },
    ],
    library: [L.search, L.hrs, L.re, L.dom],
    insights: [
      ins(
        "Leadership",
        "9 November 2026",
        "Why board searches fail in the second interview",
        "/capabilities/executive-search",
      ),
      ins(
        "Markets",
        "9 November 2026",
        "Reading the GCC hiring market: where senior demand is moving",
        "/services",
      ),
      ins(
        "Real estate",
        "2 November 2026",
        "The brokerage floor is where margin is made",
        "/real-estate",
      ),
      ins(
        "People strategy",
        "5 November 2026",
        "Designing an HR function a finance director will fund",
        "/capabilities/hr-strategy-advisory",
      ),
    ],
    questions: [
      "How long does a retained search take?",
      "Can you support hiring in Saudi Arabia?",
      "What does an HR advisory retainer include?",
      "How do you vet household staff?",
    ],
    expertise: [
      {
        kind: "Practice",
        title: "Executive search",
        href: {
          label: "Executive search",
          to: "/capabilities/$slug",
          params: { slug: "executive-search" },
        },
      },
      {
        kind: "Practice",
        title: "HR solutions",
        href: { label: "HR solutions", to: "/hr-solutions" },
      },
      {
        kind: "Practice",
        title: "Management consultancy",
        href: { label: "Management consultancy", to: "/management-consultancy" },
      },
    ],
  },
  recruitment: {
    key: "recruitment",
    practice: "recruitment",
    defaultPractice: "Recruitment",
    feedTitle: "Latest recruitment perspectives",
    mandates: [
      {
        tag: "Mandate",
        title: "Two hundred roles filled for a new regional operation",
        body: "A single assessment design, run in parallel across three cities.",
        to: "/capabilities/volume-hiring",
      },
      {
        tag: "Mandate",
        title: "A property developer hires its commercial leadership team",
        body: "Six appointments, each verified against agreed criteria.",
        to: "/real-estate",
      },
      {
        tag: "Mandate",
        title: "A technology business hires from the UK into Dubai",
        body: "Sponsorship, relocation and start dates mapped from day one.",
        to: "/capabilities/international-recruitment",
      },
    ],
    library: [L.perm, L.volume, L.intl, L.map],
    insights: [
      ins(
        "Market",
        "9 November 2026",
        "Reading the GCC hiring market: where senior demand is moving",
        "/services",
      ),
      ins(
        "Assessment",
        "13 October 2026",
        "Volume hiring without lowering the bar",
        "/capabilities/volume-hiring",
      ),
      ins(
        "Mobility",
        "6 October 2026",
        "Hiring into the UK from the Gulf: the practical sequence",
        "/capabilities/international-recruitment",
      ),
      ins(
        "Brand",
        "28 September 2026",
        "Employer brand is what candidates hear when you are not in the room",
        "/capabilities/employer-branding",
      ),
    ],
    questions: [
      "How do you verify a shortlist?",
      "What is a realistic time to hire?",
      "Do you hire across the GCC?",
      "How is the fee structured?",
    ],
    expertise: [
      {
        kind: "Capability",
        title: "Permanent recruitment",
        href: {
          label: "Permanent recruitment",
          to: "/capabilities/$slug",
          params: { slug: "permanent-recruitment" },
        },
      },
      {
        kind: "Capability",
        title: "Talent mapping",
        href: {
          label: "Talent mapping",
          to: "/capabilities/$slug",
          params: { slug: "talent-mapping" },
        },
      },
      {
        kind: "Practice",
        title: "Executive search",
        href: {
          label: "Executive search",
          to: "/capabilities/$slug",
          params: { slug: "executive-search" },
        },
      },
    ],
  },
  talent: {
    key: "talent",
    practice: "talent",
    defaultPractice: "Recruitment",
    feedTitle: "Guidance for candidates and employers",
    mandates: [
      {
        tag: "Placement",
        title: "A finance manager moves from London to Dubai",
        body: "Offer, visa and relocation handled in one sequence.",
        to: "/capabilities/international-recruitment",
      },
      {
        tag: "Placement",
        title: "A hospitality operator steps up to general manager",
        body: "Assessed on commercial judgement, then onboarded.",
        to: "/hospitality",
      },
      {
        tag: "Placement",
        title: "A private chef joins a family office",
        body: "Vetted, referenced and matched to the household's standard.",
        to: "/domestic-staffing",
      },
    ],
    library: [L.perm, L.intl, L.hosp, L.dom],
    insights: [
      ins(
        "Careers",
        "28 September 2026",
        "Employer brand is what candidates hear when you are not in the room",
        "/capabilities/employer-branding",
      ),
      ins(
        "Mobility",
        "6 October 2026",
        "Hiring into the UK from the Gulf: the practical sequence",
        "/capabilities/international-recruitment",
      ),
      ins(
        "Assessment",
        "13 October 2026",
        "Volume hiring without lowering the bar",
        "/capabilities/volume-hiring",
      ),
      ins(
        "Market",
        "9 November 2026",
        "Reading the GCC hiring market: where senior demand is moving",
        "/services",
      ),
    ],
    questions: [
      "How do I register as a candidate?",
      "Is my enquiry confidential?",
      "Which roles are you hiring for?",
      "Can you help with a visa?",
    ],
    expertise: [
      {
        kind: "Capability",
        title: "Offer & onboarding",
        href: {
          label: "Offer & onboarding",
          to: "/capabilities/$slug",
          params: { slug: "offer-onboarding" },
        },
      },
      {
        kind: "Capability",
        title: "Visa & PRO services",
        href: {
          label: "Visa & PRO services",
          to: "/capabilities/$slug",
          params: { slug: "visa-pro-services" },
        },
      },
      { kind: "Practice", title: "Sectors", href: { label: "Sectors", to: "/sectors" } },
    ],
  },
  hr: {
    key: "hr",
    practice: "HR",
    defaultPractice: "HR solutions",
    feedTitle: "Latest HR perspectives",
    mandates: [
      {
        tag: "Mandate",
        title: "An HR function redesigned around a three-year plan",
        body: "Stabilise, professionalise, scale — with policy and structure sequenced.",
        to: "/capabilities/hr-strategy-advisory",
      },
      {
        tag: "Mandate",
        title: "A workforce plan tied to demand drivers",
        body: "Headcount that moves when the business does.",
        to: "/capabilities/workforce-planning",
      },
      {
        tag: "Mandate",
        title: "A leadership programme for first-time managers",
        body: "Practical, measured and run in-house.",
        to: "/capabilities/leadership-development",
      },
    ],
    library: [L.hr, L.orgd, L.wf, L.lead],
    insights: [
      ins(
        "People strategy",
        "5 November 2026",
        "Designing an HR function a finance director will fund",
        "/capabilities/hr-strategy-advisory",
      ),
      ins(
        "Planning",
        "22 October 2026",
        "Workforce plans that survive the first budget review",
        "/capabilities/workforce-planning",
      ),
      ins(
        "Succession",
        "8 October 2026",
        "Succession planning as a standing board agenda item",
        "/capabilities/succession-planning",
      ),
      ins(
        "Compliance",
        "20 October 2026",
        "Building a digital operating model before buying the platform",
        "/digital-transformation",
      ),
    ],
    questions: [
      "What does an HR retainer cover?",
      "How long is a diagnostic?",
      "Can you support payroll and compliance?",
      "Do you run training in-house?",
    ],
    expertise: [
      {
        kind: "Capability",
        title: "Organisational design",
        href: {
          label: "Organisational design",
          to: "/capabilities/$slug",
          params: { slug: "organisational-design" },
        },
      },
      {
        kind: "Capability",
        title: "Succession planning",
        href: {
          label: "Succession planning",
          to: "/capabilities/$slug",
          params: { slug: "succession-planning" },
        },
      },
      {
        kind: "Practice",
        title: "Training programmes",
        href: { label: "Training programmes", to: "/training-programs" },
      },
    ],
  },
  consultancy: {
    key: "consultancy",
    practice: "consultancy",
    defaultPractice: "Consultancy",
    feedTitle: "Latest consultancy perspectives",
    mandates: [
      {
        tag: "Mandate",
        title: "An owner-led retailer professionalises its management layer",
        body: "Structure, roles and a leadership bench in two quarters.",
        to: "/management-consultancy",
      },
      {
        tag: "Mandate",
        title: "A family group sets out a succession plan",
        body: "Three critical roles, each with a ready successor.",
        to: "/capabilities/succession-planning",
      },
      {
        tag: "Mandate",
        title: "A services business redesigns its operating model",
        body: "Spans, decision rights and reporting lines rebuilt.",
        to: "/capabilities/organisational-design",
      },
    ],
    library: [L.mc, L.orgd, L.dig, L.succ],
    insights: [
      ins(
        "Strategy",
        "1 October 2026",
        "Management consultancy for owner-led businesses",
        "/management-consultancy",
      ),
      ins(
        "Governance",
        "8 October 2026",
        "Succession planning as a standing board agenda item",
        "/capabilities/succession-planning",
      ),
      ins(
        "Operating model",
        "20 October 2026",
        "Building a digital operating model before buying the platform",
        "/digital-transformation",
      ),
      ins(
        "Leadership",
        "9 November 2026",
        "Why board searches fail in the second interview",
        "/capabilities/executive-search",
      ),
    ],
    questions: [
      "What does a first engagement look like?",
      "How do you scope a diagnostic?",
      "Do you work with owner-led firms?",
      "How long is a typical project?",
    ],
    expertise: [
      {
        kind: "Practice",
        title: "HR solutions",
        href: { label: "HR solutions", to: "/hr-solutions" },
      },
      {
        kind: "Practice",
        title: "Digital transformation",
        href: { label: "Digital transformation", to: "/digital-transformation" },
      },
      {
        kind: "Practice",
        title: "Executive search",
        href: {
          label: "Executive search",
          to: "/capabilities/$slug",
          params: { slug: "executive-search" },
        },
      },
    ],
  },
  digital: {
    key: "digital",
    practice: "digital & technology",
    defaultPractice: "Digital & technology",
    feedTitle: "Latest digital and technology perspectives",
    mandates: [
      {
        tag: "Mandate",
        title: "A property group defines its data ownership model",
        body: "Roles and decision rights agreed before platform selection.",
        to: "/digital-transformation",
      },
      {
        tag: "Mandate",
        title: "An HR team moves to a single people platform",
        body: "Process first, then configuration.",
        to: "/people-hr-technology",
      },
      {
        tag: "Mandate",
        title: "A retailer hires its first digital leadership team",
        body: "Three leaders appointed against a shared operating model.",
        to: "/capabilities/executive-search",
      },
    ],
    library: [L.dig, L.orgd, L.wf, L.search],
    insights: [
      ins(
        "Operating model",
        "20 October 2026",
        "Building a digital operating model before buying the platform",
        "/digital-transformation",
      ),
      ins(
        "Market",
        "9 November 2026",
        "Reading the GCC hiring market: where senior demand is moving",
        "/services",
      ),
      ins(
        "Planning",
        "22 October 2026",
        "Workforce plans that survive the first budget review",
        "/capabilities/workforce-planning",
      ),
      ins(
        "Leadership",
        "9 November 2026",
        "Why board searches fail in the second interview",
        "/capabilities/executive-search",
      ),
    ],
    questions: [
      "Where should a transformation start?",
      "Do you select technology vendors?",
      "How do you hire technology leaders?",
      "What does HR technology advice cover?",
    ],
    expertise: [
      {
        kind: "Practice",
        title: "People & HR technology",
        href: { label: "People & HR technology", to: "/people-hr-technology" },
      },
      {
        kind: "Practice",
        title: "Management consultancy",
        href: { label: "Management consultancy", to: "/management-consultancy" },
      },
      { kind: "Practice", title: "Sectors", href: { label: "Sectors", to: "/sectors" } },
    ],
  },
  realestate: {
    key: "realestate",
    practice: "real estate",
    defaultPractice: "Real estate",
    feedTitle: "Latest real estate perspectives",
    mandates: [
      {
        tag: "Mandate",
        title: "A developer builds its sales and leasing leadership",
        body: "Six appointments, each tested against floor economics.",
        to: "/real-estate",
      },
      {
        tag: "Mandate",
        title: "A brokerage redesigns lead distribution",
        body: "Conversion rose because routing changed, not headcount.",
        to: "/real-estate",
      },
      {
        tag: "Mandate",
        title: "A property manager hires across three communities",
        body: "A shared service standard and a consistent bench.",
        to: "/real-estate",
      },
    ],
    library: [L.re, L.search, L.mc, L.train],
    insights: [
      ins(
        "Brokerage",
        "2 November 2026",
        "The brokerage floor is where margin is made",
        "/real-estate",
      ),
      ins(
        "Market",
        "9 November 2026",
        "Reading the GCC hiring market: where senior demand is moving",
        "/services",
      ),
      ins(
        "People strategy",
        "5 November 2026",
        "Designing an HR function a finance director will fund",
        "/capabilities/hr-strategy-advisory",
      ),
      ins(
        "Leadership",
        "9 November 2026",
        "Why board searches fail in the second interview",
        "/capabilities/executive-search",
      ),
    ],
    questions: [
      "Do you recruit brokers and agents?",
      "Can you advise on sales operations?",
      "Do you support property management?",
      "What does a sales consultancy cover?",
    ],
    expertise: [
      {
        kind: "Sector",
        title: "Real estate & property",
        href: {
          label: "Real estate & property",
          to: "/sectors/$slug",
          params: { slug: "real-estate-property" },
        },
      },
      {
        kind: "Practice",
        title: "Management consultancy",
        href: { label: "Management consultancy", to: "/management-consultancy" },
      },
      {
        kind: "Practice",
        title: "Executive search",
        href: {
          label: "Executive search",
          to: "/capabilities/$slug",
          params: { slug: "executive-search" },
        },
      },
    ],
  },
  domestic: {
    key: "domestic",
    practice: "household staffing",
    defaultPractice: "Household staffing",
    feedTitle: "Latest on private household staffing",
    mandates: [
      {
        tag: "Mandate",
        title: "A private office staffed across two continents",
        body: "One household standard applied in Dubai and London.",
        to: "/domestic-staffing",
      },
      {
        tag: "Mandate",
        title: "An estate manager appointed for a multi-property family",
        body: "Referenced, assessed and introduced to the principals.",
        to: "/domestic-staffing",
      },
      {
        tag: "Mandate",
        title: "A private chef team built for a long-stay household",
        body: "Menus tested before an offer was made.",
        to: "/domestic-staffing",
      },
    ],
    library: [L.dom, L.perm, L.intl, L.search],
    insights: [
      ins(
        "Standards",
        "29 October 2026",
        "Standards for a private household that runs without being managed",
        "/domestic-staffing",
      ),
      ins(
        "Mandate",
        "18 September 2026",
        "Private office staffing across two continents",
        "/domestic-staffing",
      ),
      ins(
        "Mobility",
        "6 October 2026",
        "Hiring into the UK from the Gulf: the practical sequence",
        "/capabilities/international-recruitment",
      ),
      ins(
        "Assessment",
        "13 October 2026",
        "Volume hiring without lowering the bar",
        "/capabilities/volume-hiring",
      ),
    ],
    questions: [
      "How do you vet household staff?",
      "Can you place estate managers?",
      "Do you handle visas and contracts?",
      "How quickly can a placement start?",
    ],
    expertise: [
      {
        kind: "Capability",
        title: "Visa & PRO services",
        href: {
          label: "Visa & PRO services",
          to: "/capabilities/$slug",
          params: { slug: "visa-pro-services" },
        },
      },
      {
        kind: "Capability",
        title: "Offer & onboarding",
        href: {
          label: "Offer & onboarding",
          to: "/capabilities/$slug",
          params: { slug: "offer-onboarding" },
        },
      },
      { kind: "Sector", title: "Family offices", href: { label: "Sectors", to: "/sectors" } },
    ],
  },
  hospitality: {
    key: "hospitality",
    practice: "hospitality",
    defaultPractice: "Hospitality",
    feedTitle: "Latest hospitality perspectives",
    mandates: [
      {
        tag: "Mandate",
        title: "A hospitality group opens in Riyadh",
        body: "Five senior appointments in ten weeks.",
        to: "/hospitality",
      },
      {
        tag: "Mandate",
        title: "A boutique hotel replaces its general manager",
        body: "Assessed on pricing, cost control and team leadership.",
        to: "/hospitality",
      },
      {
        tag: "Mandate",
        title: "A restaurant group builds its culinary leadership",
        body: "Chefs tested in service, not only at interview.",
        to: "/hospitality",
      },
    ],
    library: [L.hosp, L.volume, L.search, L.train],
    insights: [
      ins(
        "Assessment",
        "27 October 2026",
        "Hotel general managers: assessing commercial judgement, not charm",
        "/hospitality",
      ),
      ins(
        "Mandate",
        "24 September 2026",
        "A hospitality group opens in Riyadh: the leadership team behind it",
        "/hospitality",
      ),
      ins(
        "Assessment",
        "13 October 2026",
        "Volume hiring without lowering the bar",
        "/capabilities/volume-hiring",
      ),
      ins(
        "Market",
        "9 November 2026",
        "Reading the GCC hiring market: where senior demand is moving",
        "/services",
      ),
    ],
    questions: [
      "Do you place general managers?",
      "Can you hire chefs at scale?",
      "How do you assess front-of-house leaders?",
      "Do you support pre-opening hiring?",
    ],
    expertise: [
      {
        kind: "Capability",
        title: "Volume hiring",
        href: {
          label: "Volume hiring",
          to: "/capabilities/$slug",
          params: { slug: "volume-hiring" },
        },
      },
      { kind: "Sector", title: "Hospitality sector", href: { label: "Sectors", to: "/sectors" } },
      {
        kind: "Practice",
        title: "Training programmes",
        href: { label: "Training programmes", to: "/training-programs" },
      },
    ],
  },
  sectors: {
    key: "sectors",
    practice: "sectors",
    defaultPractice: "",
    feedTitle: "Latest sector perspectives",
    mandates: [
      {
        tag: "Mandate",
        title: "A property group hires across development and sales",
        body: "Industry specialists who have run the floor.",
        to: "/sectors/$slug",
      },
      {
        tag: "Mandate",
        title: "A financial-services firm builds a compliance team",
        body: "Verified against regulatory requirements.",
        to: "/sectors",
      },
      {
        tag: "Mandate",
        title: "A healthcare operator staffs a new facility",
        body: "Clinical and operational hires in one plan.",
        to: "/sectors",
      },
    ],
    library: [L.sectors, L.re, L.hosp, L.dig],
    insights: [
      ins(
        "Market",
        "9 November 2026",
        "Reading the GCC hiring market: where senior demand is moving",
        "/services",
      ),
      ins(
        "Real estate",
        "2 November 2026",
        "The brokerage floor is where margin is made",
        "/real-estate",
      ),
      ins(
        "Hospitality",
        "27 October 2026",
        "Hotel general managers: assessing commercial judgement, not charm",
        "/hospitality",
      ),
      ins(
        "Digital",
        "20 October 2026",
        "Building a digital operating model before buying the platform",
        "/digital-transformation",
      ),
    ],
    questions: [
      "Which sectors do you cover?",
      "Do you have specialists in my industry?",
      "Can you brief me on a sector's talent market?",
      "How do sector teams work with you?",
    ],
    expertise: [
      {
        kind: "Practice",
        title: "Executive search",
        href: {
          label: "Executive search",
          to: "/capabilities/$slug",
          params: { slug: "executive-search" },
        },
      },
      {
        kind: "Practice",
        title: "HR solutions",
        href: { label: "HR solutions", to: "/hr-solutions" },
      },
      {
        kind: "Practice",
        title: "Management consultancy",
        href: { label: "Management consultancy", to: "/management-consultancy" },
      },
    ],
  },
  contact: {
    key: "contact",
    practice: "H-Hunters",
    defaultPractice: "",
    feedTitle: "Before you get in touch",
    mandates: [
      {
        tag: "Enquiry",
        title: "Hiring a senior leader",
        body: "Start with a confidential conversation about the role.",
        to: "/capabilities/executive-search",
      },
      {
        tag: "Enquiry",
        title: "Building a team",
        body: "Share the headcount and we will propose a plan.",
        to: "/capabilities/volume-hiring",
      },
      {
        tag: "Enquiry",
        title: "Looking for your next role",
        body: "Register in confidence and we will contact you.",
        to: "/job-seekers",
      },
    ],
    library: [L.search, L.perm, L.hrs, L.dom],
    insights: [
      ins(
        "Practice note",
        "9 November 2026",
        "Why board searches fail in the second interview",
        "/capabilities/executive-search",
      ),
      ins(
        "Research",
        "9 November 2026",
        "Reading the GCC hiring market: where senior demand is moving",
        "/services",
      ),
      ins(
        "Briefing",
        "5 November 2026",
        "Designing an HR function a finance director will fund",
        "/capabilities/hr-strategy-advisory",
      ),
      ins(
        "Briefing",
        "2 November 2026",
        "The brokerage floor is where margin is made",
        "/real-estate",
      ),
    ],
    questions: [
      "How quickly will someone reply?",
      "Can I speak in confidence?",
      "Where are your offices?",
      "What should I include in my brief?",
    ],
    expertise: [
      {
        kind: "Practice",
        title: "Executive search",
        href: {
          label: "Executive search",
          to: "/capabilities/$slug",
          params: { slug: "executive-search" },
        },
      },
      {
        kind: "Practice",
        title: "HR solutions",
        href: { label: "HR solutions", to: "/hr-solutions" },
      },
      {
        kind: "Practice",
        title: "Real estate",
        href: { label: "Real estate", to: "/real-estate" },
      },
    ],
  },
};

const pillarTopic: Record<string, string> = {
  "HR Solutions": "hr",
  "Leadership & L&D": "hr",
  "Strategy & Transformation": "consultancy",
  "Talent Acquisition": "recruitment",
};

const pathTopic: [RegExp, string][] = [
  [/^\/$/, "firm"],
  [/^\/about/, "firm"],
  [/^\/services/, "recruitment"],
  [/^\/employers/, "recruitment"],
  [/^\/(talent|job-seekers)/, "talent"],
  [/^\/(hr-solutions|people-hr-technology|training-programs)/, "hr"],
  [/^\/(consultancy|management-consultancy|solutions|brand-development)/, "consultancy"],
  [/^\/(digital-transformation|web-it-consultancy)/, "digital"],
  [/^\/real-estate/, "realestate"],
  [/^\/domestic-staffing/, "domestic"],
  [/^\/hospitality/, "hospitality"],
  [/^\/sectors/, "sectors"],
  [/^\/contact/, "contact"],
];

export type Opening = Topic & { subject: string };

/** Resolve the opening sequence for a pathname. Capability pages are personalised by name. */
export function getOpening(pathname: string): Opening {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const m = clean.match(/^\/capabilities\/([^/]+)/);
  if (m) {
    const c = capabilities.find((x) => x.slug === m[1]);
    if (c) {
      const base = topics[pillarTopic[c.pillar] ?? "firm"] as Topic;
      const related = c.related
        .map((s) => capabilities.find((x) => x.slug === s))
        .filter((x): x is (typeof capabilities)[number] => Boolean(x))
        .slice(0, 3);
      return {
        ...base,
        subject: c.nav,
        feedTitle: `Latest on ${c.nav.toLowerCase()}`,
        defaultPractice: base.defaultPractice,
        expertise: related.length
          ? related.map((r) => ({
              kind: "Capability",
              title: r.nav,
              href: { label: r.nav, to: "/capabilities/$slug", params: { slug: r.slug } },
            }))
          : base.expertise,
      };
    }
  }
  const hit = pathTopic.find(([re]) => re.test(clean));
  const base = topics[hit ? hit[1] : "firm"] as Topic;
  return { ...base, subject: base.practice };
}

export const markets: { name: string; to: string }[] = [
  { name: "United Arab Emirates", to: "/contact" },
  { name: "Saudi Arabia", to: "/contact" },
  { name: "Qatar", to: "/contact" },
  { name: "Kuwait", to: "/contact" },
  { name: "Bahrain", to: "/contact" },
  { name: "Oman", to: "/contact" },
  { name: "United Kingdom", to: "/contact" },
  { name: "Europe", to: "/contact" },
  { name: "India", to: "/contact" },
  { name: "Asia", to: "/contact" },
];
