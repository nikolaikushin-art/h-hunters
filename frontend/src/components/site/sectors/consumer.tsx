import { SectorBriefing } from "@/components/site/SectorBriefing";
import { getSectorMagazine } from "@/lib/sector-dossiers";

export function TechnologyDigitalPage() {
  return <SectorBriefing data={getSectorMagazine("technology-digital")!} />;
}

export function RetailConsumerPage() {
  return <SectorBriefing data={getSectorMagazine("retail-consumer")!} />;
}

export function LuxuryLifestylePage() {
  return <SectorBriefing data={getSectorMagazine("luxury-lifestyle")!} />;
}

export function AutomotivePage() {
  return <SectorBriefing data={getSectorMagazine("automotive")!} />;
}

export function ManufacturingPage() {
  return <SectorBriefing data={getSectorMagazine("manufacturing")!} />;
}

export function LogisticsSupplyChainPage() {
  return <SectorBriefing data={getSectorMagazine("logistics-supply-chain")!} />;
}

export function MediaCommunicationsPage() {
  return <SectorBriefing data={getSectorMagazine("media-communications")!} />;
}
