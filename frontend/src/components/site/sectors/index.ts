import type { ComponentType } from "react";
import {
  RealEstatePropertyPage,
  ConstructionInfrastructurePage,
  EngineeringPage,
  HospitalityHotelsPage,
  AviationTravelPage,
} from "./built";
import {
  BankingFinancialPage,
  InvestmentPrivateEquityPage,
  InsurancePage,
  LegalCompliancePage,
  ProfessionalServicesPage,
} from "./finance";
import {
  TechnologyDigitalPage,
  RetailConsumerPage,
  LuxuryLifestylePage,
  AutomotivePage,
  ManufacturingPage,
  LogisticsSupplyChainPage,
  MediaCommunicationsPage,
} from "./consumer";
import {
  HealthcareLifeSciencesPage,
  EducationPage,
  EnergyUtilitiesPage,
  InfrastructureTransportPage,
  GovernmentPublicSectorPage,
  SustainabilityClimatePage,
  SocialImpactNonProfitPage,
} from "./essential";

export const sectorPages: Record<string, ComponentType> = {
  "real-estate-property": RealEstatePropertyPage,
  "construction-infrastructure": ConstructionInfrastructurePage,
  engineering: EngineeringPage,
  "hospitality-hotels": HospitalityHotelsPage,
  "aviation-travel": AviationTravelPage,
  "banking-financial-services": BankingFinancialPage,
  "investment-private-equity": InvestmentPrivateEquityPage,
  insurance: InsurancePage,
  "legal-compliance": LegalCompliancePage,
  "professional-services": ProfessionalServicesPage,
  "technology-digital": TechnologyDigitalPage,
  "retail-consumer": RetailConsumerPage,
  "luxury-lifestyle": LuxuryLifestylePage,
  automotive: AutomotivePage,
  manufacturing: ManufacturingPage,
  "logistics-supply-chain": LogisticsSupplyChainPage,
  "media-communications": MediaCommunicationsPage,
  "healthcare-life-sciences": HealthcareLifeSciencesPage,
  education: EducationPage,
  "energy-utilities": EnergyUtilitiesPage,
  "infrastructure-transport": InfrastructureTransportPage,
  "government-public-sector": GovernmentPublicSectorPage,
  "sustainability-climate": SustainabilityClimatePage,
  "social-impact-non-profit": SocialImpactNonProfitPage,
};
