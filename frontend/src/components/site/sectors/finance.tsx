import { SectorBriefing } from "@/components/site/SectorBriefing";
import { getSectorMagazine } from "@/lib/sector-dossiers";

export function BankingFinancialPage() {
  return <SectorBriefing data={getSectorMagazine("banking-financial-services")!} />;
}

export function InvestmentPrivateEquityPage() {
  return <SectorBriefing data={getSectorMagazine("investment-private-equity")!} />;
}

export function InsurancePage() {
  return <SectorBriefing data={getSectorMagazine("insurance")!} />;
}

export function LegalCompliancePage() {
  return <SectorBriefing data={getSectorMagazine("legal-compliance")!} />;
}

export function ProfessionalServicesPage() {
  return <SectorBriefing data={getSectorMagazine("professional-services")!} />;
}
