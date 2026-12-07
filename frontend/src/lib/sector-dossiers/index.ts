import type { SectorMagazine } from "@/lib/sector-magazine-types";
import {
  aviationTravel,
  constructionInfrastructure,
  engineering,
  hospitalityHotels,
  realEstateProperty,
} from "./built";
import {
  bankingFinancial,
  insurance,
  investmentPrivateEquity,
  legalCompliance,
  professionalServices,
} from "./finance";
import {
  automotive,
  logisticsSupplyChain,
  luxuryLifestyle,
  manufacturing,
  mediaCommunications,
  retailConsumer,
  technologyDigital,
} from "./consumer";
import {
  education,
  energyUtilities,
  governmentPublicSector,
  healthcareLifeSciences,
  infrastructureTransport,
  socialImpactNonProfit,
  sustainabilityClimate,
} from "./essential";

export const sectorMagazines: Record<string, SectorMagazine> = {
  "real-estate-property": realEstateProperty,
  "construction-infrastructure": constructionInfrastructure,
  engineering,
  "hospitality-hotels": hospitalityHotels,
  "aviation-travel": aviationTravel,
  "banking-financial-services": bankingFinancial,
  "investment-private-equity": investmentPrivateEquity,
  insurance,
  "legal-compliance": legalCompliance,
  "professional-services": professionalServices,
  "technology-digital": technologyDigital,
  "retail-consumer": retailConsumer,
  "luxury-lifestyle": luxuryLifestyle,
  automotive,
  manufacturing,
  "logistics-supply-chain": logisticsSupplyChain,
  "media-communications": mediaCommunications,
  "healthcare-life-sciences": healthcareLifeSciences,
  education,
  "energy-utilities": energyUtilities,
  "infrastructure-transport": infrastructureTransport,
  "government-public-sector": governmentPublicSector,
  "sustainability-climate": sustainabilityClimate,
  "social-impact-non-profit": socialImpactNonProfit,
};

export function getSectorMagazine(slug: string): SectorMagazine | undefined {
  return sectorMagazines[slug];
}
