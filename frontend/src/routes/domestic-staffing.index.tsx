import { StatementBlock, TaggedInsightRow, BrandNarrativeCta, CareerStoryBand, FeatureSplitRows } from "@/components/site/institutional-panels";
import { createFileRoute } from "@tanstack/react-router";
import { TwoPaths } from "@/components/site/editorials";
import { Layout, PageHero } from "@/components/site/Layout";
import { Section, SectionHeading, ButtonLink, CheckList, ImageBand } from "@/components/site/ui";
import { studio } from "@/lib/studio";
import { photos } from "@/lib/photos";
import {
  VisualStory,
  SceneStrip,
  FullBleedMoment,
  FineLineFramework,
} from "@/components/site/visual";
import { ArchStatement, BurgundyCTA } from "@/components/site/firm-chrome";
import {
  SplitFeature,
  DisciplineGrid,
  GeographicReach,
  ImageMosaic,
  PrincipleBand,
} from "@/components/site/frameworks";
import { geographicRegions } from "@/lib/recruitment";
import { domesticRoles, domesticCategories } from "@/lib/domestic-roles";
import { ExecutivePass } from "@/components/site/executive";
import { InsightIndex, RelatedLedger, PerspectiveSplit } from "@/components/site/editorial";
import { HumanSlot } from "@/components/site/human";
import {
  RoleLedger,
  DarkFindings,
  FolioMosaic,
  VettingBoard,
  FeaturedCollections,
  ClientImpact,
  CapabilityTriad,
  ResearchSplit,
  InstitutesGrid,
  ImpactBand,
  RelatedExpertise,
  PracticeLibrary,
  FeaturedInsightsBanner,
} from "@/components/site/institution";
import { DossierPlate, SignalStrip, ContrastPair } from "@/components/site/publication";

export const Route = createFileRoute("/domestic-staffing/")({
  component: DomesticStaffing,
  head: () => ({
    meta: [
      { title: "Domestic Staffing & Private Household Recruitment | H-Hunters" },
      {
        name: "description",
        content:
          "Discreet placement of estate managers, butlers, private chefs, nannies, housekeepers, chauffeurs and villa staff for private households in Dubai, the GCC and worldwide.",
      },
      { property: "og:title", content: "Private Household & Domestic Staffing — H-Hunters" },
      {
        property: "og:description",
        content:
          "Vetted, discreet household staff for principals and family offices: estate managers, butlers, private chefs, nannies, chauffeurs and more.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/domestic-staffing" }],
  }),
});

const process = [
  {
    step: "01",
    title: "Confidential consultation",
    body: "We meet the principal, the family office or the estate manager to understand the household, its rhythm, its standards and the personality that will fit within it.",
  },
  {
    step: "02",
    title: "Role definition",
    body: "We draft a precise role profile — duties, rota, travel expectations, accommodation, remuneration and reporting lines — so expectations are agreed before we search.",
  },
  {
    step: "03",
    title: "Discreet search",
    body: "We approach our private network of career household professionals across the GCC, Europe, Asia and the Americas. No public advertising unless you request it.",
  },
  {
    step: "04",
    title: "Vetting & verification",
    body: "Identity, right to work, qualifications, police clearance where permitted, and detailed verbal referencing with previous principals or their representatives.",
  },
  {
    step: "05",
    title: "Shortlist & trial",
    body: "You receive a concise shortlist with full dossiers. We coordinate interviews, cooking trials, driving assessments or working trial days as appropriate.",
  },
  {
    step: "06",
    title: "Offer, visa & aftercare",
    body: "We assist with contracts, UAE visa processing, relocation and onboarding, then follow up through the guarantee period to ensure the placement settles.",
  },
];

function DomesticStaffing() {
  return (
    <Layout>
      <PageHero
        size="large"
        eyebrow="Private Household Division"
        title="Domestic staffing for households that expect the exceptional"
        intro="From single-residence housekeepers to full estate teams across multiple countries, H-Hunters places career household professionals with absolute discretion, rigorous vetting and a genuine understanding of private service."
        image={studio.domEstate}
        imageAlt="Household professional preparing a private residence"
        breadcrumbs={[{ label: "Domestic Staffing" }]}
        actions={
          <>
            <ButtonLink to="/contact" invert>
              Request household staff
            </ButtonLink>
            <ButtonLink to="/job-seekers" variant="outline" invert>
              Join our register
            </ButtonLink>
          </>
        }
      />

      

      

      

      <TwoPaths
        eyebrow="Two ways to staff a household"
        title="A job advert is not a household."
        left={{
          caption: "The default path",
          label: "Hired from an advert",
          points: [
            "A CV and a driving licence stand in for judgement",
            "No rota, travel or accommodation defined",
            "References taken on trust, not verified",
            "Turnover judged at the kerb — far too late",
          ],
        }}
        right={{
          caption: "The specified path",
          label: "Specified like a drawing",
          points: [
            "Rota, travel and temperament written before we approach anyone",
            "Discreet, referenced and background-verified",
            "Introduced by the consultant who owns the placement",
            "Standards that hold when the principal is watching",
          ],
        }}
      />

      <ImageBand
        image={photos.estateLawn}
        alt="Private estate grounds and gardens"
        title="Single residences, multi-property estates and travelling households"
        body="We staff homes in Dubai, Abu Dhabi, Riyadh, Doha, London, Geneva, the French Riviera and beyond — including families who move between them through the year."
        height="h-[480px]"
      />

      <RoleLedger
        images={[
          { image: photos.villaPoolModern, alt: "Private villa exterior" },
          { image: photos.kitchenLuxe, alt: "Private residence kitchen" },
          { image: photos.familyBeach, alt: "Family on the beach" },
          { image: photos.chauffeurBlackSedan, alt: "Chauffeur-driven sedan" },
          { image: photos.careHands, alt: "Care and companionship" },
          { image: photos.houseGarden, alt: "Residence garden" },
        ]}
        kicker="Roles we place"
        title="Every position a private household requires."
        body="Each role page sets out responsibilities, the profile we look for and how we vet for it — not a gallery of stock interiors."
        groups={domesticCategories
          .map((category) => ({
            label: category,
            rows: domesticRoles
              .filter((r) => r.category === category)
              .map((role) => ({
                title: role.title,
                line: role.tagline,
                href: {
                  label: role.title,
                  to: "/domestic-staffing/$slug",
                  params: { slug: role.slug },
                },
              })),
          }))
          .filter((g) => g.rows.length > 0)}
      />

      <DarkFindings
        kicker="How we work"
        title="A six-stage search built around discretion."
        image={photos.suiteWarm}
        imageAlt="Elegant private residence interior"
        items={process.map((p) => ({ title: p.title, body: p.body }))}
      />

      <VettingBoard
        kicker="Standards"
        title="What every candidate passes before you meet them"
        body="Vetting is where a household agency earns its place. Ours is deliberately slow, personal and documented — and we will always tell you what we could not verify as readily as what we could."
        image={photos.housekeeping}
        imageAlt="Housekeeper preparing a private residence"
        items={[
          "In-person or video competency interview with a specialist consultant",
          "Identity, passport and right-to-work verification",
          "Minimum two verbal references taken directly from previous principals or house managers",
          "Employment history gap analysis and clarification",
          "Police clearance or certificate of good conduct where jurisdiction allows",
          "Qualification checks — culinary, childcare, first aid, defensive driving, STCW",
          "Signed confidentiality undertaking before any introduction",
          "Discussion of discretion, social media conduct and household etiquette",
        ]}
      />

      <FolioMosaic
        kicker="Inside the homes we staff"
        title="Service standards that hold up in the finest residences."
        plates={[
          {
            image: photos.mmHospA,
            alt: "Formal private dining prepared before service",
            caption: "Formal service",
          },
          {
            image: studio.domChef,
            alt: "Private chef plating in a residence kitchen",
            caption: "Private kitchens",
          },
          {
            image: studio.domHousekeeper,
            alt: "Housekeeper preparing a private suite",
            caption: "Housekeeping",
          },
          {
            image: studio.domGarden,
            alt: "Landscaped private garden",
            caption: "Grounds & estates",
          },
        ]}
      />

      <ContrastPair
        left={{
          kicker: "Guarantee",
          title: "Placements that are meant to last.",
          body: "We are not a volume agency. We would rather present three genuinely right candidates than thirty plausible ones. If the appointment does not work within the agreed period, we restart the search at no additional professional fee.",
          items: [
            "Replacement guarantee on every permanent placement",
            "Contact with principal and candidate through the first eight weeks",
            "Most failures are small misunderstandings — caught early, they hold",
          ],
        }}
        right={{
          kicker: "Discretion",
          title: "Confidentiality as an instinct, not a clause.",
          body: "Household searches are unbranded unless you ask otherwise. Principals, family offices and estate managers are briefed in private — never through a public advert.",
          items: [
            "NDA before any introduction",
            "No public advertising unless requested",
            "Social-media and household-etiquette discussion as standard",
          ],
        }}
      />

      <SplitFeature
        eyebrow="Executive mobility"
        title="A chauffeur is judged at the kerb, in the cabin and at the terminal."
        body="Private movement is a security, privacy and hospitality standard. We place chauffeurs against licence, record, presence and a supervised route trial — not against a photograph of a car."
        points={[
          "Airport collections timed to the flight, with luggage custody",
          "Routes chosen for privacy, not only speed",
          "Luxury and armoured platforms where the brief requires them",
          "NDA as a condition of employment, not a courtesy",
        ]}
        image={photos.chauffeurCityNight}
        imageAlt="Chauffeur collection at a premium airport kerb"
      />
      <SplitFeature
        ink
        eyebrow="Private culinary"
        title="A private chef is judged at every meal, not every quarter."
        body="Private and estate chefs work to a standard that never resets. We place culinary professionals who can move between an intimate family dinner and a formal function for forty without a change in execution — and who understand that discretion is part of the dish."
        flip
        points={[
          "Private, estate and yacht chefs with verifiable pedigree",
          "Dietary, cultural and religious requirements handled with fluency",
          "Cooking trials arranged as a standard part of selection",
          "Full kitchen teams for larger residences and travelling households",
        ]}
        image={photos.chefFinishing}
        imageAlt="Private chef finishing a plated dish"
      />

<FineLineFramework
        eyebrow="Household operating model"
        title="Who is actually in charge of the house."
        columns={[
          {
            heading: "Principal",
            body: "Sets privacy, budget and the non-negotiables. Should not become the operations desk.",
          },
          {
            heading: "Estate / house manager",
            body: "Runs staff, vendors and the daily standard. One throat to choke.",
          },
          {
            heading: "Specialists",
            body: "Chef, chauffeur, nanny, security — crafts that report in, not around.",
          },
          {
            heading: "H-Hunters",
            body: "Search, referencing, trial and replacement cover through the guarantee.",
          },
        ]}
      />

      <FullBleedMoment
        image={photos.mmY1}
        alt="Private yacht aft deck at dusk"
        eyebrow="Travelling households"
        title="Some families move. The staff map has to move with them."
        body="Seasonal residences, yachts and rotating pairs are a different search from a single Dubai villa. We write that brief first."
      />

      {/* Service disciplines across the household */}
{/* Discreet residence mosaic */}
<PrincipleBand
        kicker="Our standard"
        statement="We would rather present three genuinely right candidates than thirty plausible ones. In a private home, fit is everything."
      />

      <ArchStatement
        image={photos.modernHouse}
        alt="Contemporary private residence at dawn"
        eyebrow="Household placement journey · Discretion by design"
        title="Discretion is a professional instinct, not a clause in a contract."
        body="Every candidate is interviewed, referenced and bound by confidentiality before you ever meet them."
      />

<FeaturedCollections
        kicker="Private household · Featured roles"
        title="Estate managers, chefs, nannies and chauffeurs — specified like a drawing."
        items={[
          {
            tag: "Estate",
            title: "Estate & household managers",
            body: "The spine of a private residence — rota, vendors, travel and discretion held by one accountable person.",
            image: photos.villaWhiteModern,
            alt: "Private residence",
            href: { label: "Estate managers", to: "/domestic-staffing" },
            tone: "dark",
          },
          {
            tag: "Kitchen",
            title: "Private chefs & culinary teams",
            body: "Chefs who understand preference, timing and the standard of a private table.",
            image: photos.interiorElegantResidence,
            alt: "Elegant interior",
            href: { label: "Chefs", to: "/domestic-staffing" },
            tone: "burgundy",
          },
          {
            tag: "Family",
            title: "Nannies & childcare",
            body: "Care roles specified with temperament, language and lifestyle alignment before any approach.",
            image: photos.residenceLounge,
            alt: "Residence lounge",
            href: { label: "Childcare", to: "/domestic-staffing" },
            tone: "dark",
          },
          {
            tag: "Movement",
            title: "Chauffeurs & private drivers",
            body: "Judged at the kerb — protocol, routes and presence that match the household.",
            image: photos.modernHouse,
            alt: "Residence exterior",
            href: { label: "Drivers", to: "/domestic-staffing" },
            tone: "dark",
          },
        ]}
      />

      <ClientImpact
        kicker="Client impact"
        title="How a multi-residence household stabilised its core team"
        body="A private principal engaged H-Hunters to specify and appoint an estate manager, chef and rotational care team — with full referencing and a written service standard before anyone crossed the threshold."
        href={{ label: "Request household staff", to: "/contact" }}
        image={photos.interiorElegantResidence}
        imageAlt="Private interior"
        sideImage={photos.villaWhiteModern}
        sideAlt="Modern villa"
      />

      <CapabilityTriad
        kicker="How the mandate is structured"
        title="Turn household and private staffing decisions into defensible moves."
        items={[
          {
            title: "Household leadership",
            body: "House managers and estate directors specified like a drawing.",
            href: { label: "Explore", to: "/domestic-staffing" },
            image: photos.interiorElegantResidence,
            alt: "Household",
            elevated: true,
          },
          {
            title: "Private chefs & service",
            body: "Roles written to the family's standard of discretion.",
            href: { label: "Explore", to: "/domestic-staffing" },
            image: photos.interiorLounge,
            alt: "Service",
          },
          {
            title: "Nannies & education support",
            body: "Care roles approached with the same confidentiality as the C-suite.",
            href: { label: "Explore", to: "/domestic-staffing" },
            image: photos.interiorMarbleFireplace,
            alt: "Care",
          },
        ]}
      />

      <ResearchSplit
        kicker="Latest market research"
        tag="Brief"
        title="Private household standards, 2026"
        body="Specified like a drawing. Discreet by method. The standard that holds when the family is watching."
        href={{ label: "Discuss a mandate", to: "/contact" }}
        image={photos.interiorElegantResidence}
        imageAlt="Residence"
      />

      <InstitutesGrid
        kicker="Practice institutes"
        items={[
          {
            tag: "Report · Household",
            title: "Judged at the kerb",
            body: "Roles written like drawings. Candidates approached with C-suite confidentiality.",
            image: photos.interiorElegantResidence,
            alt: "Household",
            href: { label: "Open", to: "/domestic-staffing" },
            cta: "More from Household",
          },
          {
            tag: "Report · Service",
            title: "Discretion is a method",
            body: "Not a slogan — a process from brief to placement.",
            image: photos.interiorLounge,
            alt: "Service",
            href: { label: "Open", to: "/domestic-staffing" },
            cta: "More from Service",
          },
          {
            tag: "Report · Method",
            title: "The same standard as search",
            body: "Scorecards and off-list references for private roles.",
            image: photos.interviewOverPaper,
            alt: "Method",
            href: { label: "Open", to: "/about" },
            cta: "Our method",
          },
        ]}
      />

      <ImpactBand
        kicker="Client impact"
        title="Evidence that survives the first hundred days"
        items={[
          {
            title: "Household · Specified",
            body: "House managers and estate directors written like drawings.",
            href: { label: "Explore", to: "/domestic-staffing" },
            image: photos.interiorElegantResidence,
            alt: "Household",
          },
          {
            title: "Service · Discreet by method",
            body: "Private chefs and service roles under family confidentiality.",
            href: { label: "Explore", to: "/domestic-staffing" },
            image: photos.interiorLounge,
            alt: "Service",
          },
          {
            title: "Care · Same standard",
            body: "Nanny and education support approached like retained search.",
            href: { label: "Explore", to: "/domestic-staffing" },
            image: photos.interiorMarbleFireplace,
            alt: "Care",
          },
        ]}
      />

      <PracticeLibrary
        kicker="Household practice library"
        title="Roles drawn up before search — discretion as method."
        body="Every candidate is interviewed, referenced and bound by confidentiality before you meet them."
        cta={{ label: "Domestic practice", to: "/domestic-staffing" }}
        items={[
          {
            title: "Estate managers",
            image: photos.villaWhiteModern,
            alt: "Villa",
            href: { label: "Estate", to: "/domestic-staffing" },
          },
          {
            title: "Private chefs",
            image: photos.interiorElegantResidence,
            alt: "Interior",
            href: { label: "Chefs", to: "/domestic-staffing" },
          },
          {
            title: "Childcare & nannies",
            image: photos.residenceLounge,
            alt: "Lounge",
            href: { label: "Childcare", to: "/domestic-staffing" },
          },
          {
            title: "Join the private register",
            image: photos.modernHouse,
            alt: "Residence",
            href: { label: "Register", to: "/job-seekers" },
          },
        ]}
      />

      <RelatedExpertise
        kicker="Related expertise"
        items={[
          {
            kind: "Practice",
            title: "Executive search for family offices",
            image: photos.recPanelInterview,
            alt: "Search",
            href: { label: "Executive Search", to: "/capabilities/executive-search" },
          },
          {
            kind: "Practice",
            title: "Hospitality leadership",
            image: studio.hospLobby,
            alt: "Hospitality",
            href: { label: "Hospitality", to: "/hospitality" },
          },
          {
            kind: "Capability",
            title: "Interim household coverage",
            image: photos.recCandidateWalk,
            alt: "Interim",
            href: { label: "Interim", to: "/capabilities/interim-management" },
          },
        ]}
      />

      <ExecutivePass id="domestic-staffing" includeOpen={false} includeModel={false} />
      <FeaturedInsightsBanner />
      <BurgundyCTA
        eyebrow="Speak with our private household team"
        title="Staff your household with absolute confidence."
        body="A confidential, no-obligation conversation about the people your home needs — permanent, rotational or travelling."
        primaryLabel="Request household staff"
        primaryTo="/contact"
        secondaryLabel="Join our private register"
        secondaryTo="/job-seekers"
      />
    <StatementBlock statement="Domestic Staffing." body="Named accountability and durable process." primary={{ label: "Contact", to: "/contact" }} />
<TaggedInsightRow title="Briefings" items={[{ tag: "Talent", title: "How boards read a shortlist", excerpt: "Scorecards that survive.", image: "/images/photos/strategy-session.jpg", alt: "T", href: { label: "Open", to: "/services" } }, { tag: "Process", title: "Systems that outlast projects", excerpt: "Design after handover.", image: "/images/photos/workshop-wall.jpg", alt: "P", href: { label: "Open", to: "/hr-solutions" } }, { tag: "Markets", title: "GCC appointments", excerpt: "Roles that moved a P&L.", image: "/images/photos/civic-building.jpg", alt: "M", href: { label: "Open", to: "/sectors" } }]} />
    </Layout>
  );
}
