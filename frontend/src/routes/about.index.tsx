import { MediaTitleGrid, IndustryTalkForm } from "@/components/site/institutional-panels";

import { createFileRoute, Link } from "@tanstack/react-router";
import { OpeningSequence } from "@/components/site/opening-kit";
import { FieldNotes } from "@/components/site/editorials";
import { Layout } from "@/components/site/Layout";
import { photos } from "@/lib/photos";
import { aboutCategories, aboutPages, isBriefing } from "@/lib/firm-pages";
import { BurgundyCTA } from "@/components/site/firm-chrome";
import { PlatedSection } from "@/components/site/plated";
import { SeniorLeadershipRoster } from "@/components/site/Leadership";
import {
  FeaturedCollections,
  CareersBand,
  RelatedExpertise,
  ClientImpact,
  CapabilityTriad,
  ResearchSplit,
  InstitutesGrid,
  ImpactBand,
} from "@/components/site/institution";

export const Route = createFileRoute("/about/")({
  component: About,
  head: () => ({
    meta: [
      { title: "About H-Hunters | Institutional Profile" },
      {
        name: "description",
        content:
          "The institutional profile of H-Hunters: the firm, leadership, expertise and impact behind every appointment we will still defend.",
      },
      { property: "og:title", content: "About H-Hunters" },
      {
        property: "og:description",
        content:
          "A professional-services house across recruitment, consultancy, real estate and private households — judged in the room, by the quality of every appointment.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.londonStreet },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

const briefings = aboutPages.filter(isBriefing);

function About() {
  return (
    <Layout>
      <section className="relative min-h-[78vh] overflow-hidden">
        <img loading="lazy" decoding="async"
          src={photos.londonStreet}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-[100rem] flex-col justify-end px-5 md:px-8 lg:px-10 py-16">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-burgundy-bright">
            The house
          </p>
          <h1 className="font-display mt-5 max-w-[16ch] text-5xl text-white sm:text-7xl">
            A firm judged in the room, by the work.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/72">
            H-Hunters is a professional-services house: recruitment, consultancy, real estate talent
            and private households. Dubai holds the clock. London sits beside it. The method is constant across every city.
          </p>
        </div>
      </section>
      <OpeningSequence />


      <PlatedSection className="bg-background" seed="about.index.tsx:0" variant={0}>
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20">
          <p className="eyebrow">The register</p>
          <h2 className="font-display mt-4 max-w-[20ch] text-3xl sm:text-5xl">
            Four columns. One house.
          </h2>
          <div className="mt-14 grid gap-0 border-t border-foreground/10 md:grid-cols-4">
            {aboutCategories.map((cat) => {
              const items = briefings.filter((p) => p.category === cat.id);
              return (
                <article
                  key={cat.id}
                  className="border-foreground/10 px-0 py-10 md:border-l md:px-6 md:first:border-l-0"
                >
                  <p className="font-display text-3xl text-burgundy">{cat.numeral}</p>
                  <h3 className="mt-4 font-display text-2xl">{cat.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{cat.blurb}</p>
                  <ol className="mt-8 space-y-3">
                    {items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to="/about/$slug"
                          params={{ slug: item.slug }}
                          className="text-sm hover:text-burgundy"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ol>
                </article>
              );
            })}
          </div>
        </div>
      </PlatedSection>

      <PlatedSection className="surface-ink" seed="about.index.tsx:1" variant={1}>
        <div className="mx-auto grid max-w-[100rem] gap-12 px-5 md:px-8 lg:px-10 py-20 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <p className="eyebrow-invert">Judgement</p>
            <h2 className="font-display mt-4 text-3xl text-white sm:text-5xl">
              Consultants first. Recruiters second.
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="text-base leading-8 text-white/68">
              The product is a name someone will still defend in month twelve. Process safeguards that
              trust and judgement leads every decision. Each brief is staffed to that standard,
              and only briefs able to meet it are accepted.
            </p>
            <p className="mt-6 text-base leading-8 text-white/68">
              Hospitality and private households remain the proving ground — they reward precision.
              Consultancy exists because a hire supported by a system endures. Real
              estate is treated as an operating business.
            </p>
          </div>
        </div>
      </PlatedSection>

      <SeniorLeadershipRoster />

      <PlatedSection className="bg-background" seed="about.index.tsx:2" variant={2}>
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20">
          <p className="eyebrow">Practices</p>
          <h2 className="font-display mt-4 text-3xl sm:text-4xl">Where the work actually sits</h2>
          <table className="mt-12 w-full border-collapse text-left">
            <thead>
              <tr className="border-y border-foreground/15 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <th className="py-4 pr-6">Practice</th>
                <th className="py-4">Its place in the house</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Recruitment & search",
                  "Written briefs, off-list evidence, a named owner to day 100.",
                ],
                ["Consultancy", "Structure, policy and the system a hire has to survive."],
                ["Real estate talent", "The floor, the book and the licence of an operating business."],
                ["Private households", "Discretion as an operating system, institutional method."],
              ].map(([practice, why]) => (
                <tr key={practice} className="border-b border-foreground/10">
                  <td className="py-6 pr-6 font-display text-xl">{practice}</td>
                  <td className="py-6 text-sm leading-7 text-muted-foreground">{why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PlatedSection>

      <section className="bg-background">
        <div className="mx-auto grid max-w-[100rem] gap-0 px-5 md:px-8 lg:px-10 pb-20 md:grid-cols-2">
          <figure className="relative min-h-[22rem]">
            <img loading="lazy" decoding="async"
              src={photos.hrDubaiTowers}
              alt="Dubai business district at dusk — the headquarters city"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
          <div className="flex flex-col justify-center border border-foreground/10 p-8 md:p-12 rounded-[1.25rem]">
            <p className="eyebrow">The desks</p>
            <h2 className="font-display mt-4 text-3xl">
              Dubai holds the clock. London sits beside it.
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Port Saeed is headquarters. The second clock is London — retained search, European
              corridors, the same method. Write to the house; a consultant answers within one
              business day.
            </p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Office M05-27 · City Gate Building · Port Saeed · Dubai
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
            >
              Correspondence →
            </Link>
          </div>
        </div>
      </section>

      <FieldNotes
        eyebrow="Field notes"
        title="How we work, written down."
        dateline="H-Hunters · Practice standards"
        notes={[
          {
            tag: "Evidence",
            title: "We interview before we advertise.",
            body: "Every mandate opens with a confidential read of the organisation and its market, shaped into a brief that reflects the organisation.",
          },
          {
            tag: "Judgement",
            title: "A name we will defend in twelve months.",
            body: "A shortlist is a recommendation. We put forward people we would stand behind long after the invoice is paid.",
          },
          {
            tag: "Discretion",
            title: "The brief stays in the room.",
            body: "Retained work is confidential by default. Approaches are made personally by the consultant who owns the outcome.",
          },
          {
            tag: "Follow-through",
            title: "The work endures after the appointment.",
            body: "We stay through onboarding and the first months — the point at which most appointments are established.",
          },
        ]}
      />

      <FeaturedCollections
        kicker="About the firm · Rooms of the house"
        title="Story, purpose, leadership, capabilities and impact."
        items={[
          {
            tag: "Story",
            title: "How the firm was built",
            body: "A professional-services house organised around people, organisations and markets — from Dubai to the world.",
            image: photos.dubaiBurjDusk,
            alt: "Dubai skyline",
            href: { label: "Our story", to: "/about/$slug", params: { slug: "our-story" } },
            tone: "dark",
          },
          {
            tag: "Leadership",
            title: "The principals who own the work",
            body: "Named consultants who put a recommendation on the table and stay with it through the first months.",
            image: photos.execDiverseTeam,
            alt: "Leadership",
            href: { label: "Leadership", to: "/about/$slug", params: { slug: "leadership" } },
            tone: "burgundy",
          },
          {
            tag: "Purpose",
            title: "What we optimise for",
            body: "Judgement at the point of decision — appointments we will still defend twelve months later.",
            image: photos.strategySession,
            alt: "Purpose",
            href: { label: "Purpose", to: "/about/$slug", params: { slug: "purpose" } },
            tone: "dark",
          },
          {
            tag: "Impact",
            title: "Evidence in the room",
            body: "The outcomes clients measure — time-to-fill, retention, and the quality of the shortlist argument.",
            image: photos.interviewOverPaper,
            alt: "Impact",
            href: { label: "Impact", to: "/about/$slug", params: { slug: "impact" } },
            tone: "dark",
          },
        ]}
      />

      <ClientImpact
        kicker="The firm in practice"
        title="Where strategic clarity meets applied judgement"
        body="Every mandate is approached with the same analytical discipline — market first, evidence throughout, judgement at the point of decision. The work is a recommendation someone will still defend in twelve months."
        href={{ label: "See how we work", to: "/about/$slug", params: { slug: "our-story" } }}
        image={photos.execTeamMeeting}
        imageAlt="Leadership conversation"
        sideImage={photos.dubaiBurjDusk}
        sideAlt="Dubai"
      />

      <CapabilityTriad
        kicker="How the mandate is structured"
        title="Turn firm and method decisions into defensible moves."
        items={[
          {
            title: "Our method",
            body: "Market named first. Scorecards signed before approach. Off-list before recommendation.",
            href: { label: "Explore", to: "/about" },
            image: photos.strategySession,
            alt: "Method",
            elevated: true,
          },
          {
            title: "Practices",
            body: "Search, people systems, property talent and household under one standard.",
            href: { label: "Explore", to: "/services" },
            image: photos.execTeamMeeting,
            alt: "Practices",
          },
          {
            title: "Careers",
            body: "People energised by judgement under pressure and real impact.",
            href: { label: "Explore", to: "/about" },
            image: photos.execDiverseTeam,
            alt: "Careers",
          },
        ]}
      />

      <ResearchSplit
        kicker="Latest market research"
        tag="Brief"
        title="How H-Hunters works a mandate"
        body="Board briefing, market map, confidential approach, scorecarded assessment, off-list referencing, offer and first hundred days."
        href={{ label: "Discuss a mandate", to: "/contact" }}
        image={photos.execTeamMeeting}
        imageAlt="Team"
      />

      <InstitutesGrid
        kicker="Practice institutes"
        items={[
          {
            tag: "Report · Method",
            title: "The board writes the problem",
            body: "Remit, reporting line, deal-breakers and the politics of the appointment — on paper.",
            image: photos.strategySession,
            alt: "Method",
            href: { label: "Open", to: "/capabilities/executive-search" },
            cta: "Executive Search",
          },
          {
            tag: "Report · Guarantee",
            title: "Twelve months in force",
            body: "Every retained mandate carries a guarantee the partner stands behind.",
            image: photos.interviewOverPaper,
            alt: "Guarantee",
            href: { label: "Open", to: "/capabilities/executive-search" },
            cta: "Our guarantee",
          },
          {
            tag: "Report · Firm",
            title: "Four practices, one standard",
            body: "Search, consultancy, property and household — evidence before recommendation.",
            image: photos.execTeamMeeting,
            alt: "Firm",
            href: { label: "Open", to: "/about" },
            cta: "About H-Hunters",
          },
        ]}
      />

      <ImpactBand
        kicker="Client impact"
        title="Evidence that survives the first hundred days"
        items={[
          {
            title: "Search · Named partner",
            body: "A single consultant accountable from brief to first hundred days.",
            href: { label: "Explore", to: "/capabilities/executive-search" },
            image: photos.interviewOverPaper,
            alt: "Search",
          },
          {
            title: "Consultancy · Built to run",
            body: "Structures a board can fund without the consultant in the room.",
            href: { label: "Explore", to: "/consultancy" },
            image: photos.strategySession,
            alt: "Consultancy",
          },
          {
            title: "Household · Discretion as method",
            body: "Private roles under the same confidentiality standard.",
            href: { label: "Explore", to: "/domestic-staffing" },
            image: photos.interiorElegantResidence,
            alt: "Household",
          },
        ]}
      />

      <CareersBand
        kicker="H-Hunters careers"
        title="Go beyond the expected"
        body="We’re dedicated to helping our clients do exceptional work and unlocking the potential of those who advance organisations. Join us — and you can too."
        primary={{ label: "Careers at H-Hunters", to: "/about" }}
        secondary={{ label: "Apply today", to: "/contact" }}
        image={photos.execDiverseTeam}
        imageAlt="Colleagues"
      />

      <RelatedExpertise
        kicker="The firm"
        items={[
          {
            kind: "Practice",
            title: "Recruitment & executive search",
            image: photos.recPanelInterview,
            alt: "Search",
            href: { label: "Services", to: "/services" },
          },
          {
            kind: "Practice",
            title: "Consultancy & people systems",
            image: photos.strategySession,
            alt: "Consultancy",
            href: { label: "Consultancy", to: "/consultancy" },
          },
          {
            kind: "Practice",
            title: "Real estate & domestic",
            image: photos.villaWhiteModern,
            alt: "Property",
            href: { label: "Real Estate", to: "/real-estate" },
          },
        ]}
      />

      
      <BurgundyCTA
        eyebrow="The next page"
        title="Read the house as it is organised."
        body="Story, purpose, leadership, capabilities and impact — each page a different room."
        primaryLabel="Our story"
        primaryTo="/about/$slug"
        primaryParams={{ slug: "our-story" }}
        secondaryLabel="Write to the firm"
        secondaryTo="/contact"
      />
    <MediaTitleGrid eyebrow="Related" title="From the firm" items={[{ category: "Search", title: "Executive search", image: "/images/photos/exec-team-meeting.jpg", alt: "S", href: { label: "Open", to: "/capabilities/executive-search" } }, { category: "HR", title: "HR solutions", image: "/images/photos/strategy-session.jpg", alt: "H", href: { label: "Open", to: "/hr-solutions" } }, { category: "Sectors", title: "Sectors", image: "/images/photos/civic-building.jpg", alt: "Sec", href: { label: "Open", to: "/sectors" } }]} />
<IndustryTalkForm title="Discuss About" />
    </Layout>
  );
}
