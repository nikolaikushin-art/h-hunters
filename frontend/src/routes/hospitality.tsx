import { ImpactStatCards, BrandNarrativeCta, FeatureSplitRows, StatementBlock } from "@/components/site/institutional-panels";
import { createFileRoute } from "@tanstack/react-router";
import { ButtonLink, ImageBand, Section, SectionHeading } from "@/components/site/ui";
import { Layout, PageHero } from "@/components/site/Layout";
import { studio } from "@/lib/studio";
import { photos } from "@/lib/photos";
import { VisualStory, FullBleedMoment, FineLineFramework } from "@/components/site/visual";
import { SplitFeature, DisciplineGrid, VerticalTimeline } from "@/components/site/frameworks";
import { ExecutivePass } from "@/components/site/executive";
import { HumanSlot } from "@/components/site/human";
import {
  PerspectiveSplit,
  CaptionFigure,
  InsightIndex,
  PullStatement,
  RelatedLedger,
  CaseVignette,
} from "@/components/site/editorial";
import { FindingsLedger } from "@/components/site/briefing";
import {
  FindingRows,
  RoleDirectory,
  DarkFindings,
  FolioMosaic,
  InkClose,
  FeaturedInsightsBanner,
} from "@/components/site/institution";
import { DossierPlate, ContrastPair, AskRegister, TypoRule } from "@/components/site/publication";

export const Route = createFileRoute("/hospitality")({
  component: Hospitality,
  head: () => ({
    meta: [
      { title: "Luxury Hospitality Recruitment | H-Hunters Dubai" },
      {
        name: "description",
        content:
          "H-Hunters places exceptional talent across luxury hotels, resorts, fine dining, beach clubs, yachts and private members' clubs across the UAE, GCC and worldwide.",
      },
      { property: "og:title", content: "Luxury Hospitality Recruitment | H-Hunters" },
      {
        property: "og:description",
        content:
          "Specialist recruitment for five-star hotels, resorts, restaurants, beach clubs and private clubs — from front-line service to executive leadership.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/hospitality" }],
  }),
});

const segments = [
  {
    title: "Luxury Hotels",
    image: photos.hotelSuite,
    body: "Five-star and boutique city hotels seeking department heads, guest experience specialists and dependable operational teams.",
  },
  {
    title: "Resorts & Island Retreats",
    image: photos.resortPool,
    body: "Beachfront and island properties requiring pre-opening teams, seasonal specialists and general management talent.",
  },
  {
    title: "Fine Dining & Michelin-Standard Restaurants",
    image: photos.fineDining,
    body: "Culinary brigades, sommeliers and front-of-house professionals for destination restaurants and celebrity chef concepts.",
  },
  {
    title: "Beach Clubs & Lounges",
    image: photos.poolLoungers,
    body: "High-energy day-to-night venues needing charismatic service teams, DJs' liaison staff and events specialists.",
  },
  {
    title: "Private Members' Clubs",
    image: photos.terraceRestaurant,
    body: "Discreet, relationship-led service for exclusive clubs where member recognition and confidentiality are paramount.",
  },
  {
    title: "Cruise & Yachting",
    image: photos.resortOcean,
    body: "Crew and hospitality officers for luxury cruise lines and superyacht operators, vetted for life at sea.",
  },
  {
    title: "Spa & Wellness",
    image: photos.bathroomWhite,
    body: "Therapists, wellness directors and recreation teams for five-star spa and wellness destinations.",
  },
  {
    title: "Catering & Events",
    image: photos.banquetHall,
    body: "Banqueting, MICE and off-premise catering teams capable of flawless execution at scale.",
  },
];

const departments = [
  {
    title: "Executive Leadership",
    roles: ["General Manager", "Hotel Manager", "Resident Manager", "Director of Operations"],
  },
  {
    title: "Front Office & Guest Relations",
    roles: ["Front Office Manager", "Guest Relations Officer", "Concierge", "Duty Manager"],
  },
  {
    title: "Housekeeping",
    roles: ["Executive Housekeeper", "Floor Supervisor", "Laundry Manager", "Room Attendant"],
  },
  {
    title: "Culinary Brigade",
    roles: ["Executive Chef", "Sous Chef", "Chef de Partie", "Pastry Chef"],
  },
  {
    title: "F&B Service",
    roles: ["F&B Director", "Restaurant Manager", "Head Waiter", "Banquet Captain"],
  },
  {
    title: "Sommeliers & Mixology",
    roles: ["Head Sommelier", "Beverage Manager", "Head Bartender", "Mixologist"],
  },
  {
    title: "Spa & Recreation",
    roles: ["Spa Director", "Senior Therapist", "Fitness Manager", "Lifeguard"],
  },
  {
    title: "Sales & Marketing",
    roles: ["Director of Sales", "Revenue Manager", "PR & Communications Manager"],
  },
  {
    title: "Engineering",
    roles: ["Chief Engineer", "Facilities Manager", "Maintenance Technician"],
  },
  {
    title: "Finance & HR",
    roles: ["Director of Finance", "Cost Controller", "HR Manager", "Training Manager"],
  },
];

const process = [
  {
    step: "01",
    title: "Brief & Benchmarking",
    body: "We meet ownership and operational leadership to define the role, culture fit and market rate before search begins.",
  },
  {
    step: "02",
    title: "Global Sourcing",
    body: "We draw on our proprietary hospitality talent network, direct approaches and our GCC and international candidate base.",
  },
  {
    step: "03",
    title: "Screening & Trade Testing",
    body: "Structured interviews, competency assessment and, where relevant, culinary or service trade tests confirm technical ability.",
  },
  {
    step: "04",
    title: "Reference & Background Verification",
    body: "Employment history, qualifications and character references are verified before any candidate is presented.",
  },
  {
    step: "05",
    title: "Presentation & Interview Coordination",
    body: "We manage shortlists, interview logistics — including video panels for overseas candidates — and offer negotiation.",
  },
  {
    step: "06",
    title: "Mobilisation & Aftercare",
    body: "Visa, relocation and onboarding support, followed by structured check-ins during the probation period.",
  },
];

const faqs = [
  {
    q: "Do you support pre-opening hotels and resorts?",
    a: "Yes. We run dedicated mass-mobilisation campaigns for pre-openings, building complete departmental teams to an agreed ramp-up schedule ahead of launch.",
  },
  {
    q: "Can you source candidates already based overseas?",
    a: "Yes. Our sourcing network extends across Europe, Africa, South Asia and the Americas, and we coordinate visa and relocation logistics for successful candidates.",
  },
  {
    q: "Do you place seasonal and contract staff as well as permanent roles?",
    a: "We support permanent, seasonal and project-based mobilisation, tailoring the sourcing model to occupancy patterns and opening timelines.",
  },
  {
    q: "How do you assess culinary and service-critical skills?",
    a: "Where a role demands demonstrable technical skill, we arrange trade tests, tasting panels or live service assessments alongside standard interviews.",
  },
  {
    q: "What is included in candidate vetting?",
    a: "Identity verification, employment reference checks, qualification checks and, for senior roles, structured competency and psychometric assessment.",
  },
  {
    q: "Which markets do you recruit for?",
    a: "We recruit across the UAE and wider GCC, with additional coverage across the Middle East, Africa and international leisure destinations.",
  },
];

function Hospitality() {
  return (
    <Layout>
      <PageHero
        eyebrow="Hospitality Division"
        title="Luxury Hospitality Recruitment"
        intro="From five-star hotels and island resorts to fine dining rooms, beach clubs and private members' clubs — we place the people who define exceptional guest experience."
        image={photos.hostSmiling}
        imageAlt="Hospitality professional welcoming guests"
        breadcrumbs={[{ label: "Hospitality" }]}
        size="large"
        actions={
          <>
            <ButtonLink to="/employers" invert>
              Hire hospitality talent
            </ButtonLink>
            <ButtonLink to="/job-seekers" variant="outline" invert>
              Explore roles
            </ButtonLink>
          </>
        }
      />

      

      <VisualStory
        chapters={[
          {
            eyebrow: "Rooms and doors",
            title: "Hospitality is judged in the corridor, not in a brochure.",
            body: "We recruit for the work as it is: quiet lobbies, service corridors, kitchens and the guest who must not wait.",
            image: studio.hospCorridor,
            alt: "Hotel corridor with linen cart",
          },
          {
            eyebrow: "The table",
            title: "Fine dining is a brigade, not a vibe.",
            body: "Culinary and front-of-house placements are trialled. Pedigree is verified. Discretion is part of the dish.",
            image: studio.hospDining,
            alt: "Fine-dining room before service",
            flip: true,
          },
        ]}
      />

      <FineLineFramework
        eyebrow="Capability architecture"
        title="The house is a system of crafts."
        columns={[
          {
            heading: "Leadership",
            body: "GMs and department heads who can run a P&L and a culture.",
          },
          {
            heading: "Rooms",
            body: "Housekeeping, front office and the standard a guest never has to ask for.",
          },
          { heading: "F&B", body: "Brigades and service teams who survive a Friday night." },
          { heading: "Yacht & club", body: "Confined, watched, relationship-led service." },
        ]}
      />

      <FullBleedMoment
        image={studio.domYacht}
        alt="Private yacht aft deck"
        eyebrow="Cruise & yachting"
        title="A vessel is a household that moves."
        body="Papers, temperament and the ability to work in a watched space. We recruit that, not a lifestyle photograph."
      />

      

      <FolioMosaic
        kicker="The landscape"
        title="The houses, kitchens and decks we actually hire into."
        plates={[
          {
            image: photos.hotelSuite,
            alt: "A five-star suite prepared for arrival",
            caption: "Luxury hotels",
          },
          {
            image: photos.fineDining,
            alt: "A destination restaurant set for service",
            caption: "Fine dining",
          },
          { image: photos.resortPool, alt: "Resort pool deck before service", caption: "Resorts" },
          {
            image: photos.terraceRestaurant,
            alt: "A members' terrace at dusk",
            caption: "Private clubs",
          },
        ]}
      />

      <FindingRows
        kicker="Segments we serve"
        title="Every corner of the luxury hospitality landscape."
        items={segments.map((s) => ({ title: s.title, body: s.body }))}
      />

      <RoleDirectory
        image={photos.hospitalityRestaurant}
        imageAlt="Restaurant service floor before opening"
        kicker="Departments & roles"
        title="Talent across every department."
        body="From the general manager's office to the pass and the pool deck — the full organisational chart, written as a register."
        groups={departments.map((d) => ({ label: d.title, roles: d.roles }))}
      />

      <ImageBand
        image={photos.banquetHall}
        alt="Banqueting hall set for a large event"
        title="Built for scale, from a single hire to a full opening team"
        body="Our hospitality consultants routinely mobilise 50 to 300 roles for a single property launch, without compromising on quality of vetting."
      />

      <ContrastPair
        left={{
          kicker: "Pre-opening support",
          title: "Mass mobilisation for new openings.",
          body: "Opening a hotel, resort or restaurant is a race against a fixed date. We sequence leadership first, then department heads, then line teams — so induction can start on time.",
          items: [
            "Dedicated project team and a single point of contact",
            "Hiring plan aligned to the pre-opening calendar",
            "Regional sourcing missions and video interview panels",
            "Visa, relocation and onboarding coordinated end to end",
          ],
        }}
        right={{
          kicker: "Quality standards",
          title: "Vetting built for guest-facing roles.",
          body: "Every candidate is assessed against the standards a live house depends on: grooming, language, verified history and, where relevant, a trade test.",
          items: [
            "Structured competency interviews by sector specialists",
            "References taken from named previous employers",
            "Trade tests and tasting panels for culinary and bar roles",
            "Language, grooming and guest-interaction assessment",
          ],
        }}
      />

      <DarkFindings
        kicker="Our process"
        title="A disciplined six-stage search."
        image={photos.chefPlating}
        imageAlt="Chef plating in a professional kitchen"
        items={process.map((p) => ({ title: p.title, body: p.body }))}
      />

      <FindingsLedger
        eyebrow="The partnership case"
        title="Trusted by operators who cannot afford to get hiring wrong"
        image={photos.hotelLobby}
        imageAlt="Grand hotel lobby at dusk"
        items={[
          {
            title: "Sector-native consultants",
            body: "Our team has operated inside hospitality, not just recruited for it.",
          },
          {
            title: "Regional & global reach",
            body: "Candidate networks spanning the GCC, Europe, Africa and Asia.",
          },
          {
            title: "Speed at scale",
            body: "Structured processes built to mobilise large teams to fixed deadlines.",
          },
          {
            title: "Discretion as standard",
            body: "Confidential handling of sensitive leadership and ownership-level searches.",
          },
        ]}
      />

      <AskRegister invert title="Hospitality recruitment, answered." items={faqs} />

      <TypoRule
        kicker="The house"
        statement="Hospitality lives or dies on its people. We staff the visible service and the back of house that makes it repeatable."
        attrib="H-Hunters · Hospitality division"
      />

      <SplitFeature
        eyebrow="Front and back of house"
        title="The people guests remember, and the ones who make it run."
        body="Hospitality lives or dies on its people. We staff both the visible service that defines the guest experience and the disciplined back-of-house operation that makes it repeatable, night after night."
        image={photos.diningStemware}
        imageAlt="Refined restaurant interior set for service"
      />

      <DisciplineGrid
        eyebrow="Venue types we staff"
        title="Across every format in the hospitality landscape."
        items={[
          {
            label: "Luxury & five-star hotels",
            body: "Rooms, F&B, spa and leadership for flagship properties.",
          },
          {
            label: "Fine dining",
            body: "Chefs, sommeliers and front-of-house for signature restaurants.",
          },
          {
            label: "Casual & high-volume",
            body: "Reliable, scalable teams for busy, fast-moving concepts.",
          },
          {
            label: "Bars & lounges",
            body: "Mixologists, hosts and venue managers for nightlife brands.",
          },
          {
            label: "Catering & events",
            body: "Flexible teams that mobilise around one-off and seasonal demand.",
          },
          {
            label: "Resorts & leisure",
            body: "Full operating teams for destination and leisure properties.",
          },
        ]}
      />

      <VerticalTimeline
        eyebrow="Pre-opening mobilisation"
        title="A new opening, staffed in the right order."
        body="Openings fail when hiring runs out of sequence. We mobilise from the leadership down, so every layer is ready before the doors do."
        invert
        milestones={[
          {
            code: "01",
            title: "Concept & structure",
            body: "Org design, headcount and the operating model for the property.",
          },
          {
            code: "02",
            title: "Leadership hires",
            body: "GM, executive chef and heads of department appointed first.",
          },
          {
            code: "03",
            title: "Department heads",
            body: "Section and outlet leaders who will build their own teams.",
          },
          {
            code: "04",
            title: "Mass mobilisation",
            body: "Line and service teams recruited and processed at pace.",
          },
          {
            code: "05",
            title: "Training & standards",
            body: "Onboarding to brand standard before the first cover.",
          },
          {
            code: "06",
            title: "Soft opening",
            body: "A staffed, rehearsed team ready for a controlled launch.",
          },
        ]}
      />

      <PerspectiveSplit
        kicker="Our perspective"
        title="Hospitality hiring is a service standard, not a vacancy list."
        body="Guests do not experience a department. They experience whether the house was briefed as one operation. We recruit against that standard — leadership first, then the brigade that can keep it."
        help={[
          {
            n: "01",
            title: "Leadership before volume",
            body: "GM, executive chef and heads of department set the culture the rest of the house will copy.",
          },
          {
            n: "02",
            title: "Trade-tested service",
            body: "Culinary, bar and rooms talent is assessed in the work, not only on a CV.",
          },
          {
            n: "03",
            title: "Pre-opening sequence",
            body: "Openings fail when hiring runs out of order. We staff the layers that must exist before the door.",
          },
          {
            n: "04",
            title: "Confidential ownership searches",
            body: "Sensitive GM and culinary appointments are run as retained work, not advertised hope.",
          },
        ]}
      />

      <CaptionFigure
        image={photos.kitchenBrigade}
        alt="A brigade briefing before the room fills"
        kicker="In the house"
        caption="The people guests remember, and the ones who make it run. We staff both."
        credit="Hospitality practice"
        tall
      />

      <PullStatement
        text="Hospitality lives or dies on its people. Recruit as if the guest will meet the process."
        attrib="H-Hunters · Hospitality practice"
      />

      <ExecutivePass id="hospitality" includeOpen={false} />
      <InkClose
        title="Ready to build the hospitality team the house actually needs?"
        body="Tell us about the property, concept or club. We will design a sourcing plan against the opening date — not a stack of CVs."
        primary={{ label: "Brief a hospitality search", to: "/contact" }}
        secondary={{ label: "Recruitment models", to: "/services" }}
      />
          <FeaturedInsightsBanner />
    <ImpactStatCards items={[{ value: "48h", label: "Response", image: "/images/photos/strategy-session.jpg", alt: "R" }, { value: "12mo", label: "Guarantee", image: "/images/photos/exec-team-meeting.jpg", alt: "G" }, { value: "1", label: "Named lead", image: "/images/photos/workshop-wall.jpg", alt: "L" }]} />
<BrandNarrativeCta />
    </Layout>
  );
}
