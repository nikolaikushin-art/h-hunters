import { SectorBriefing } from "@/components/site/SectorBriefing";
import { getSectorMagazine } from "@/lib/sector-dossiers";

export function HealthcareLifeSciencesPage() {
  return <SectorBriefing data={getSectorMagazine("healthcare-life-sciences")!} />;
}

export function EducationPage() {
  return <SectorBriefing data={getSectorMagazine("education")!} />;
}

export function EnergyUtilitiesPage() {
  return <SectorBriefing data={getSectorMagazine("energy-utilities")!} />;
}

export function InfrastructureTransportPage() {
  return <SectorBriefing data={getSectorMagazine("infrastructure-transport")!} />;
}

export function GovernmentPublicSectorPage() {
  return <SectorBriefing data={getSectorMagazine("government-public-sector")!} />;
}

export function SustainabilityClimatePage() {
  return <SectorBriefing data={getSectorMagazine("sustainability-climate")!} />;
}

export function SocialImpactNonProfitPage() {
  return <SectorBriefing data={getSectorMagazine("social-impact-non-profit")!} />;
}
