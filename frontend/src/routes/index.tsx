import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { FirmStrip, HomeSequence } from "@/components/site/home-sequence";
import { HeroCarousel } from "@/components/site/HeroCarousel";
import {
  ArchStatement,
  BurgundyCTA,
  NumberedFramework,
} from "@/components/site/firm-chrome";
import { photos } from "@/lib/photos";
import { studio } from "@/lib/studio";
import { HumanSlot } from "@/components/site/human";
import {
  InsightRail,
  FeaturedRows,
  EssayBanner,
  ExecutiveTabs,
} from "@/components/site/sector-magazine";
import {
  CheckerPractices,
  FolioMosaic,
  FeaturedCollections,
  ClientImpact,
  RelatedExpertise,
  CareersBand,
  PracticeLibrary,
  FeaturedInsightsBanner,
  NewsInsightsGrid,
  PromoBand,
  SplitPromo,
  FeaturePromo,
  TabletGrid,
  CapabilityTriad,
  ResearchSplit,
  InterviewList,
  InstitutesGrid,
  ImpactBand,
  CareersSplit,
} from "@/components/site/institution";
import { HelpCascade } from "@/components/site/publication";
import { FeaturedInsight, InsightsCarousel } from "@/components/site/signature";

const dubaiDusk =
  "https://images.unsplash.com/photo-1543579596-2c11997c7706?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwxfHxEdWJhaSUyMG1lZ2Fwcm9qZWN0JTIwY29uc3RydWN0aW9uJTIwc2t5bGluZSUyMGR1c2t8ZW58MHx8fHwxNzg4NTQ0ODUxfDA&ixlib=rb-4.1.0&w=1400&q=70";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "H-Hunters | Recruitment, Executive Search, Real Estate & Domestic" },
      {
        name: "description",
        content:
          "H-Hunters is an international professional-services firm across recruitment, executive search, human resources, management consultancy, real estate and private household staffing — from Dubai to the world.",
      },
      { property: "og:title", content: "H-Hunters | International Professional Services" },
      {
        property: "og:description",
        content:
          "Recruitment, executive search, HR, management consultancy, real estate and domestic staffing across the UAE, GCC and worldwide.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: photos.heroSkyline },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Home() {
  return (
    <Layout register>
      <HeroCarousel />
      <FirmStrip />
      <div data-home="bcg">
      <HomeSequence />


      <HelpCascade
        kicker="How the mandate is structured"
        title="Appointments that hold under the conditions that actually apply."
        feature={{
          image: photos.londonWestminster,
          alt: "Dubai institutional architecture — judgement as the product",
          title: "Industry expertise",
          body: "Specialist consultants who have run kitchens, estates, brokerages and HR functions — so briefs are shorter and shortlists tighter.",
          href: { label: "Industry expertise", to: "/about" },
        }}
        chapters={[
          {
            image: photos.execConversation,
            alt: "Two senior professionals in conversation — capabilities expressed through judgement",
            title: "Capabilities",
            body: "Search, HR, consultancy, real estate and private household staffing — one standard of evidence across every practice.",
            href: { label: "Capabilities", to: "/services" },
          },
          {
            image: photos.nvFourProfessionals,
            alt: "Four professionals reviewing a workforce model together",
            title: "Talent & operating model",
            body: "Workforce planning, volume hiring and leadership search for organisations whose work is being rewritten by technology.",
            href: { label: "Talent & operating model", to: "/digital-transformation" },
          },
        ]}
      />

      <FolioMosaic
        kicker="The rooms the work happens in"
        title="Kitchens, suites, floors and files: specialist talent for specialist settings."
        plates={[
          {
            image: studio.hospLobby,
            alt: "A hotel lobby",
            caption: "Hospitality · a sector we actually know",
          },
          {
            image: photos.recOfferSigning,
            alt: "An offer conversation",
            caption: "Search · the recommendation",
          },
          {
            image: photos.nkMarina,
            alt: "A waterfront development",
            caption: "Property · the asset in use",
          },
          {
            image: photos.mmCityC,
            alt: "Airport collection",
            caption: "Household · judged at the kerb",
          },
        ]}
      />

      <TabletGrid
        kicker="Practice tablets"
        title="Four rooms where the work is decided."
        items={[
          {
            tag: "Search",
            title: "Executive search",
            body: "Retained, confidential, mapped end to end.",
            image: photos.recPanelInterview,
            alt: "Search panel",
            href: { label: "View practice", to: "/capabilities/executive-search" },
          },
          {
            tag: "Consultancy",
            title: "People systems",
            body: "Structure a board can fund and a team can run.",
            image: photos.strategySession,
            alt: "Strategy",
            href: { label: "View practice", to: "/consultancy" },
          },
          {
            tag: "Property",
            title: "Real estate talent",
            body: "Floor, occupancy and launch as one system.",
            image: photos.reTeamSofa,
            alt: "Property team",
            href: { label: "View practice", to: "/real-estate" },
          },
          {
            tag: "Household",
            title: "Private staffing",
            body: "Specified like a drawing. Discreet by method.",
            image: photos.interiorElegantResidence,
            alt: "Residence",
            href: { label: "View practice", to: "/domestic-staffing" },
          },
        ]}
      />

      <CapabilityTriad
        kicker="How the mandate is structured"
        title="Turn the hardest people decisions into the next defensible move."
        items={[
          {
            title: "Sector depth",
            body: "Hospitality, property, family office and private households — markets we have worked inside, not only researched.",
            href: { label: "Sectors", to: "/services" },
            image: photos.strategySession,
            alt: "Sector work",
          },
          {
            title: "Capabilities",
            body: "Retained search, people systems, real-estate talent and household staffing under one standard of evidence.",
            href: { label: "Capabilities", to: "/capabilities/executive-search" },
            image: photos.interviewOverPaper,
            alt: "Capability work",
            elevated: true,
          },
          {
            title: "Method & judgement",
            body: "Market named first. Scorecards signed before approach. Off-list references before recommendation.",
            href: { label: "Our method", to: "/about" },
            image: photos.execTeamMeeting,
            alt: "Method",
          },
        ]}
      />

      <ResearchSplit
        kicker="Our latest market research"
        tag="Brief"
        title="GCC leadership mobility, Autumn 2026"
        body="Boards remain cautious on external appointments while internal pipelines thin. What the last six months of retained mandates tell us about movement likelihood and compensation realism."
        href={{ label: "Read the brief", to: "/about" }}
        image={photos.dubaiBurjDusk}
        imageAlt="Dubai skyline"
      />

      <ImpactBand
        kicker="Client impact"
        title="Evidence that survives the first hundred days"
        items={[
          {
            title: "Retained search · Guarantee in force",
            body: "A named consultant, a named market, and a twelve-month guarantee on every retained mandate.",
            href: { label: "View practice", to: "/capabilities/executive-search" },
            image: photos.interviewOverPaper,
            alt: "Search impact",
          },
          {
            title: "People systems · Built to run",
            body: "Structures a board can fund and a second line can operate without the consultant in the room.",
            href: { label: "View practice", to: "/consultancy" },
            image: photos.strategySession,
            alt: "Systems impact",
          },
          {
            title: "Household · Specified and discreet",
            body: "Roles written like drawings. Candidates approached with the same confidentiality standard as the C-suite.",
            href: { label: "View practice", to: "/domestic-staffing" },
            image: photos.interiorElegantResidence,
            alt: "Household impact",
          },
        ]}
      />

      <EssayBanner
        title="Anyone can send a CV. We are in the business of fit."
        body="Our consultants have run kitchens, managed estates, built HR functions and structured brokerages. That is why briefs are shorter, shortlists tighter and placements more durable."
        href={{ label: "Our story", to: "/about" }}
      />

      <BurgundyCTA
        eyebrow="Start a conversation"
        title="Let’s find the person you have been looking for."
        body="Share your brief with our consultants and receive a considered, confidential response — usually within a working day."
        primaryLabel="Discuss your requirement"
        primaryTo="/contact"
        secondaryLabel="Submit a recruitment brief"
        secondaryTo="/employers"
      />

      </div>
    </Layout>
  );
}
