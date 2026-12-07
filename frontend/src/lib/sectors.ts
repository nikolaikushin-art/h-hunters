import { photos } from "./photos";

export type SectorCategoryId = "built" | "finance" | "consumer" | "essential";

export type SectorCategory = {
  id: SectorCategoryId;
  numeral: string;
  title: string;
  blurb: string;
};

export type SectorNav = {
  slug: string;
  label: string;
  category: SectorCategoryId;
  desc: string;
  image: string;
  alt: string;
};

export const sectorCategories: SectorCategory[] = [
  {
    id: "built",
    numeral: "01",
    title: "Built Environment",
    blurb: "The assets, sites and guest economies that shape cities — property, construction, engineering, hotels and aviation.",
  },
  {
    id: "finance",
    numeral: "02",
    title: "Financial & Professional Services",
    blurb: "Capital, risk, counsel and the professional firms that sit beside every major transaction.",
  },
  {
    id: "consumer",
    numeral: "03",
    title: "Consumer, Technology & Industry",
    blurb: "How goods, brands, data and industrial systems move — from the factory floor to the screen.",
  },
  {
    id: "essential",
    numeral: "04",
    title: "Essential Services & Infrastructure",
    blurb: "The systems societies cannot pause: health, education, energy, transport, government and climate.",
  },
];

export const sectors: SectorNav[] = [
  {
    slug: "real-estate-property",
    label: "Real Estate & Property",
    category: "built",
    desc: "Development, capital and the asset in use",
    image: photos.reBurj,
    alt: "A contemporary residential and commercial skyline",
  },
  {
    slug: "construction-infrastructure",
    label: "Construction & Infrastructure",
    category: "built",
    desc: "Delivery, programme and the site itself",
    image: photos.constructionSite,
    alt: "A major construction programme on an urban site",
  },
  {
    slug: "engineering",
    label: "Engineering",
    category: "built",
    desc: "Discipline, specification and technical leadership",
    image: photos.engineeringBlueprint,
    alt: "Engineering drawings on a working table",
  },
  {
    slug: "hospitality-hotels",
    label: "Hospitality & Hotels",
    category: "built",
    desc: "Rooms, food, clubs and the guest economy",
    image: photos.hotelLobbyGrand,
    alt: "A grand hotel pool terrace at dusk",
  },
  {
    slug: "aviation-travel",
    label: "Aviation & Travel",
    category: "built",
    desc: "Airports, airlines and the passenger journey",
    image: photos.airportTerminal,
    alt: "An aircraft wing above cloud on a commercial route",
  },
  {
    slug: "banking-financial-services",
    label: "Banking & Financial Services",
    category: "finance",
    desc: "Balance sheet, distribution and control",
    image: photos.bankFacade,
    alt: "Financial documents and figures on a working desk",
  },
  {
    slug: "investment-private-equity",
    label: "Investment & Private Equity",
    category: "finance",
    desc: "Capital, ownership and the hold period",
    image: photos.towersUp,
    alt: "Glass towers of a financial district",
  },
  {
    slug: "insurance",
    label: "Insurance",
    category: "finance",
    desc: "Risk, claims and the underwriting engine",
    image: photos.insuranceTower,
    alt: "A financial-district tower used as the insurance setting",
  },
  {
    slug: "legal-compliance",
    label: "Legal & Compliance",
    category: "finance",
    desc: "Counsel, regulation and the file that holds",
    image: photos.lawLibrary,
    alt: "A law library of bound volumes",
  },
  {
    slug: "professional-services",
    label: "Professional Services",
    category: "finance",
    desc: "Advisory, audit, legal and consulting houses",
    image: photos.boardroom,
    alt: "A boardroom prepared for a professional-services session",
  },
  {
    slug: "technology-digital",
    label: "Technology & Digital",
    category: "consumer",
    desc: "Product, infrastructure and the operating model behind code",
    image: photos.datacentreAisle,
    alt: "A data-centre aisle of live infrastructure",
  },
  {
    slug: "retail-consumer",
    label: "Retail & Consumer",
    category: "consumer",
    desc: "The store, the brand and the last mile",
    image: photos.retailFloor,
    alt: "A working retail floor",
  },
  {
    slug: "luxury-lifestyle",
    label: "Luxury & Lifestyle",
    category: "consumer",
    desc: "Craft, clientele and the experience around the object",
    image: photos.luxuryFashion,
    alt: "A luxury fashion editorial environment",
  },
  {
    slug: "automotive",
    label: "Automotive",
    category: "consumer",
    desc: "Manufacture, dealer networks and the next powertrain",
    image: photos.autoAssembly,
    alt: "An automotive assembly environment",
  },
  {
    slug: "manufacturing",
    label: "Manufacturing",
    category: "consumer",
    desc: "Plant, yield and the people who hold the line",
    image: photos.factoryFloor,
    alt: "A manufacturing plant in production",
  },
  {
    slug: "logistics-supply-chain",
    label: "Logistics & Supply Chain",
    category: "consumer",
    desc: "Ports, warehouses and the clock the goods keep",
    image: photos.containerPort,
    alt: "A container port at working scale",
  },
  {
    slug: "media-communications",
    label: "Media & Communications",
    category: "consumer",
    desc: "Story, audience and the newsroom in motion",
    image: photos.newsroom,
    alt: "A newsroom floor",
  },
  {
    slug: "healthcare-life-sciences",
    label: "Healthcare & Life Sciences",
    category: "essential",
    desc: "Care, research and the system that holds patients",
    image: photos.hospitalCorridor,
    alt: "A hospital corridor in a working clinical environment",
  },
  {
    slug: "education",
    label: "Education",
    category: "essential",
    desc: "Campuses, faculty and the institutions that teach",
    image: photos.universityCampus,
    alt: "A university campus quadrangle",
  },
  {
    slug: "energy-utilities",
    label: "Energy & Utilities",
    category: "essential",
    desc: "Generation, networks and the transition already underway",
    image: photos.windFarm,
    alt: "A wind farm on open landscape",
  },
  {
    slug: "infrastructure-transport",
    label: "Infrastructure & Transport",
    category: "essential",
    desc: "Air, rail, ports and the corridors between cities",
    image: photos.railStation,
    alt: "A major rail station concourse",
  },
  {
    slug: "government-public-sector",
    label: "Government & Public Sector",
    category: "essential",
    desc: "Mandate, delivery and the institutions of the state",
    image: photos.civicBuilding,
    alt: "A civic building at institutional scale",
  },
  {
    slug: "sustainability-climate",
    label: "Sustainability & Climate",
    category: "essential",
    desc: "Transition, disclosure and the work that follows the pledge",
    image: photos.solarField,
    alt: "A solar field at working scale",
  },
  {
    slug: "social-impact-non-profit",
    label: "Social Impact & Non-Profit",
    category: "essential",
    desc: "Mission, governance and the organisations that hold public trust",
    image: photos.volunteerWork,
    alt: "Hands at work on a community programme",
  },
];

export const featuredSectorSlug = "technology-digital";

export function getSector(slug: string): SectorNav | undefined {
  return sectors.find((s) => s.slug === slug);
}

export function sectorsIn(category: SectorCategoryId): SectorNav[] {
  return sectors.filter((s) => s.category === category);
}

export function getCategory(id: SectorCategoryId): SectorCategory {
  return sectorCategories.find((c) => c.id === id)!;
}

export function relatedSectors(slug: string, n = 4): SectorNav[] {
  const current = getSector(slug);
  if (!current) return sectors.slice(0, n);
  const same = sectors.filter((s) => s.category === current.category && s.slug !== slug);
  const rest = sectors.filter((s) => s.category !== current.category);
  return [...same, ...rest].slice(0, n);
}

export const sectorPath = (slug: string) => `/sectors/${slug}` as const;
