import type { ReactNode } from "react";
import { Children, Fragment, isValidElement } from "react";
import { OpeningSequence } from "@/components/site/opening-kit";
import { FolioImageHero } from "./shared";
import { Layout } from "../Layout";
import type { FirmBriefingData } from "@/lib/firm-pages";
import { OurStoryFolio, OurPurposeFolio, OurValuesFolio, OurApproachFolio } from "./about-firm";
import {
  LeadershipFolio,
  OurPeopleFolio,
  AboutNetworkFolio,
  GovernanceFolio,
  AdvisoryBoardFolio,
} from "./about-org";
import {
  CapabilitiesFolio,
  IndustryExpertiseFolio,
  MarketIntelligenceFolio,
  ResearchInsightsFolio,
  ThoughtLeadershipFolio,
} from "./about-intel";
import {
  ClientImpactFolio,
  PartnershipsFolio,
  SustainabilityFolio,
  CareersFolio,
} from "./about-impact";
import {
  BusinessEnquiriesFolio,
  ClientEnquiriesFolio,
  MediaEnquiriesFolio,
  PartnershipEnquiriesFolio,
} from "./contact-connect";
import {
  DubaiOfficeFolio,
  LondonOfficeFolio,
  InternationalFolio,
  RegionalOfficesFolio,
  ContactNetworkFolio,
} from "./contact-offices";
import {
  HireTalentFolio,
  FindTalentFolio,
  ConsultancyEnquiryFolio,
  BusinessPartnershipFolio,
  RealEstateEnquiryFolio,
} from "./contact-start";
import {
  CandidateEnquiriesFolio,
  ClientSupportFolio,
  SubmitCvFolio,
  RequestConsultationFolio,
  FaqFolio,
} from "./contact-support";

const aboutFolios: Record<string, (page: FirmBriefingData) => ReactNode> = {
  "our-story": (p) => <OurStoryFolio page={p} />,
  "our-purpose": (p) => <OurPurposeFolio page={p} />,
  "our-values": (p) => <OurValuesFolio page={p} />,
  "our-approach": (p) => <OurApproachFolio page={p} />,
  leadership: (p) => <LeadershipFolio page={p} />,
  "our-people": (p) => <OurPeopleFolio page={p} />,
  "global-network": (p) => <AboutNetworkFolio page={p} />,
  governance: (p) => <GovernanceFolio page={p} />,
  "advisory-board": (p) => <AdvisoryBoardFolio page={p} />,
  "our-capabilities": (p) => <CapabilitiesFolio page={p} />,
  "industry-expertise": (p) => <IndustryExpertiseFolio page={p} />,
  "market-intelligence": (p) => <MarketIntelligenceFolio page={p} />,
  "research-insights": (p) => <ResearchInsightsFolio page={p} />,
  "thought-leadership": (p) => <ThoughtLeadershipFolio page={p} />,
  "client-impact": (p) => <ClientImpactFolio page={p} />,
  partnerships: (p) => <PartnershipsFolio page={p} />,
  sustainability: (p) => <SustainabilityFolio page={p} />,
  careers: (p) => <CareersFolio page={p} />,
};

const contactFolios: Record<string, (page: FirmBriefingData) => ReactNode> = {
  "business-enquiries": (p) => <BusinessEnquiriesFolio page={p} />,
  "client-enquiries": (p) => <ClientEnquiriesFolio page={p} />,
  "media-enquiries": (p) => <MediaEnquiriesFolio page={p} />,
  "partnership-enquiries": (p) => <PartnershipEnquiriesFolio page={p} />,
  dubai: (p) => <DubaiOfficeFolio page={p} />,
  london: (p) => <LondonOfficeFolio page={p} />,
  international: (p) => <InternationalFolio page={p} />,
  "regional-offices": (p) => <RegionalOfficesFolio page={p} />,
  "global-network": (p) => <ContactNetworkFolio page={p} />,
  "hire-talent": (p) => <HireTalentFolio page={p} />,
  "find-talent": (p) => <FindTalentFolio page={p} />,
  "consultancy-enquiry": (p) => <ConsultancyEnquiryFolio page={p} />,
  "business-partnership": (p) => <BusinessPartnershipFolio page={p} />,
  "real-estate-enquiry": (p) => <RealEstateEnquiryFolio page={p} />,
  "candidate-enquiries": (p) => <CandidateEnquiriesFolio page={p} />,
  "client-support": (p) => <ClientSupportFolio page={p} />,
  "submit-a-cv": (p) => <SubmitCvFolio page={p} />,
  "request-consultation": (p) => <RequestConsultationFolio page={p} />,
  "frequently-asked-questions": (p) => <FaqFolio page={p} />,
};

/** Folios with a bespoke hero (not FolioImageHero) get the shared opening sequence after their first block. */
function withOpening(node: ReactNode): ReactNode {
  if (isValidElement(node) && node.type === Fragment) {
    const kids = Children.toArray((node.props as { children?: ReactNode }).children);
    const first = kids[0];
    if (!first || (isValidElement(first) && first.type === FolioImageHero)) return node;
    return (
      <>
        {first}
        <OpeningSequence />
        {kids.slice(1)}
      </>
    );
  }
  return node;
}

/** Unwraps a folio component so its first block can be inspected. Keyed per slug by the caller. */
function FolioBody({ node }: { node: ReactNode }) {
  const out =
    isValidElement(node) && typeof node.type === "function"
      ? (node.type as (props: unknown) => ReactNode)(node.props)
      : node;
  return <>{withOpening(out)}</>;
}

export function AboutFolio({ page }: { page: FirmBriefingData }) {
  const render = aboutFolios[page.slug];
  return (
    <Layout>
      <FolioBody key={page.slug} node={render ? render(page) : <OurStoryFolio page={page} />} />
    </Layout>
  );
}

export function ContactFolio({ page }: { page: FirmBriefingData }) {
  const render = contactFolios[page.slug];
  return (
    <Layout>
      <FolioBody
        key={page.slug}
        node={render ? render(page) : <BusinessEnquiriesFolio page={page} />}
      />
    </Layout>
  );
}
