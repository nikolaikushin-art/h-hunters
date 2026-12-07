import { SectorBriefing } from "@/components/site/SectorBriefing";
import { getSectorMagazine } from "@/lib/sector-dossiers";

export function RealEstatePropertyPage() {
  return <SectorBriefing data={getSectorMagazine("real-estate-property")!} />;
}

export function ConstructionInfrastructurePage() {
  return <SectorBriefing data={getSectorMagazine("construction-infrastructure")!} />;
}

export function EngineeringPage() {
  return <SectorBriefing data={getSectorMagazine("engineering")!} />;
}

export function HospitalityHotelsPage() {
  return <SectorBriefing data={getSectorMagazine("hospitality-hotels")!} />;
}

export function AviationTravelPage() {
  return <SectorBriefing data={getSectorMagazine("aviation-travel")!} />;
}
