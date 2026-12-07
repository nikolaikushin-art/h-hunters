import { UniquePageTail } from "@/components/site/unique-page-tail";

import { getRoleVoice } from "@/lib/page-voice";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import {
  WaveRule,
} from "@/components/site/firm-chrome";
import {
  DecisionFramework,
  ValueChain,
} from "@/components/site/insights";
import { SplitFeature, ImageMosaic } from "@/components/site/frameworks";
import { getDomesticRole } from "@/lib/domestic-roles";
import { getDomesticStrategy, domesticStrategy } from "@/lib/strategy-domestic";
import { getDomesticVisual, chauffeurScenes } from "@/lib/page-visuals";
import {
  VisualStory,
  SceneStrip,
  FullBleedMoment,
  FineLineFramework,
  DarkPerspective,
} from "@/components/site/visual";
import { ExecutivePass } from "@/components/site/executive";
import { HumanSlot } from "@/components/site/human";
import type { DomesticRole } from "@/lib/domestic-types";
import { VettingBoard } from "@/components/site/institution";
import {
  CaptionFigure,
  InsightIndex,
  TwoColEditorial,
  ImageLedPanel,
  PullStatement,
  CaseVignette,
} from "@/components/site/editorial";
import { ContrastPair } from "@/components/site/publication";
import { composeBlocks, type ComposeBlock } from "@/lib/compose";

export const Route = createFileRoute("/domestic-staffing/$slug")({
  loader: ({ params }) => {
    const role = getDomesticRole(params.slug);
    if (!role) throw notFound();
    return role;
  },
  component: RolePage,
  head: ({ loaderData, params }) => {
    const title = loaderData?.title ?? "Domestic Role";
    const desc =
      loaderData?.tagline ?? "Discreet private household recruitment by H-Hunters, Dubai.";
    return {
      meta: [
        { title: `${title} Recruitment in Dubai & Worldwide | H-Hunters` },
        { name: "description", content: desc.slice(0, 155) },
        { property: "og:title", content: `${title} Recruitment — H-Hunters` },
        { property: "og:description", content: desc.slice(0, 155) },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData?.heroImage
          ? [
              { property: "og:image", content: loaderData.heroImage },
              { name: "twitter:image", content: loaderData.heroImage },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: `/domestic-staffing/${params.slug}` }],
    };
  },
});

function heroFor(role: DomesticRole, visual: ReturnType<typeof getDomesticVisual>) {
  return { image: visual.hero, alt: visual.heroAlt };
}

function RolePage() {
  const role = Route.useLoaderData();
  const strategy = getDomesticStrategy(role.slug, role.title);
  const rv = getRoleVoice(role.slug);
  const visual = getDomesticVisual(role);
  const hero = heroFor(role, visual);
  const isMobility = strategy.visual === "mobility" || role.slug === "chauffeur";
  const isCulinary = strategy.visual === "culinary";
  const isChild = strategy.visual === "childcare";
  const isChauffeur = role.slug === "chauffeur";
  // Roles without a bespoke strategy would only render template copy — those sections are omitted.
  const hasCustom = Boolean(domesticStrategy[role.slug]);

  /* Each role uses the same vocabulary but the exact module for each beat depends on the
     craft (culinary / childcare / mobility / estate), and the order + section set are then
     shuffled per slug so no two household pages read the same. */
  const perspective =
    role.slug.length % 2 === 0 ? (
      <TwoColEditorial
        kicker="Our perspective"
        title={strategy.problem}
        left={strategy.audience}
        right={role.overview[0] ?? role.tagline}
        caption={`Private household · ${role.category}`}
      />
    ) : (
      <PullStatement text={role.tagline} attrib={`H-Hunters · ${role.title}`} />
    );

  const insight = isCulinary ? (
    <CaptionFigure
      image={visual.gallery[1]?.image ?? visual.secondary}
      alt={visual.gallery[1]?.alt ?? visual.secondaryAlt}
      kicker="Kitchen to table"
      caption="A private kitchen is judged on the Tuesday meal, not the tasting-menu fantasy."
      credit="Culinary practice"
      tall
    />
  ) : isChild && hasCustom ? (
    <InsightIndex
      eyebrow="Safeguarding insights"
      title={rv?.brief ?? "What a serious brief must make explicit."}
      items={strategy.findings.slice(0, 4).map((f) => ({
        kicker: "Finding",
        title: f.label,
        body: f.body,
      }))}
    />
  ) : isMobility ? (
    <ImageLedPanel
      image={visual.gallery[2]?.image ?? visual.secondary}
      alt={visual.gallery[2]?.alt ?? visual.secondaryAlt}
      kicker="Movement as a system"
      title="Airport, corporate, events and private are different crafts."
      body={strategy.problem}
    />
  ) : (
    <CaseVignette
      kicker={`${role.title} · how it is judged`}
      title={rv?.judged ?? "How the seat is judged."}
      body={strategy.findings[0] ? `${strategy.findings[0].label}. ${strategy.findings[0].body}` : role.whyTrust}
      image={visual.gallery[0]?.image ?? visual.hero}
      alt={visual.gallery[0]?.alt ?? visual.heroAlt}
      facts={[
        { label: "Referencing", value: "Direct" },
        { label: "Search", value: "Discreet" },
        { label: "Reach", value: "Global" },
        { label: "File", value: "Named" },
      ]}
      flip={role.slug.length % 3 === 0}
    />
  );

  const story = isChauffeur ? (
    <SceneStrip
      eyebrow="Executive mobility · Visual language"
      title="The chauffeur is judged in the places movement actually happens."
      scenes={chauffeurScenes}
    />
  ) : (
    <VisualStory chapters={visual.chapters} />
  );

  const framework = isChauffeur ? (
    <FineLineFramework
      eyebrow="Corporate mobility framework"
      title="Five movement problems, one professional."
      columns={[
        {
          heading: "Airport",
          body: "Flight tracking, kerb timing, luggage custody, overflow car when the diary has no slack.",
        },
        {
          heading: "Corporate",
          body: "Tower collections, cabin silence, devices, routing that protects the meeting.",
        },
        {
          heading: "Events",
          body: "Night work, venue kerbs, wardrobe, the wait that does not announce itself.",
        },
        {
          heading: "Private",
          body: "Estate driveways, family movements, guests who must never be discussed.",
        },
      ]}
    />
  ) : isMobility ? (
    <DecisionFramework
      eyebrow="Corporate mobility framework"
      title="The chauffeur is a mobility system, not a driver on a rota."
      body="We specify the movement problem first — airports, schools, night work, armoured platforms, close-protection interface — then search."
      columns={strategy.framework}
    />
  ) : isCulinary ? (
    <ValueChain
      eyebrow="Kitchen to table"
      title="How a private culinary operation actually runs."
      links={strategy.framework.map((f) => ({ label: f.heading, body: f.points.join(" · ") }))}
    />
  ) : (
    <DecisionFramework
      eyebrow={`${role.category} · the seat`}
      title={rv?.seat ?? "How we think about the seat."}
      columns={strategy.framework}
    />
  );

  const split = isMobility ? (
    <SplitFeature
      eyebrow="Passenger experience"
      title="Cabin, kerb, terminal — the journey as a standard."
      body="Punctuality, silence, luggage custody and vehicle presentation are specified, trained and referenced. We do not treat them as personality."
      points={[
        "Airport collections timed to flight, not to a hopeful average",
        "Cabin prepared: climate, water, devices, privacy screen if fitted",
        "Defensive routing when the diary is sensitive",
        "A second driver or overflow car when the plan has no slack",
      ]}
      image={visual.secondary}
      imageAlt={visual.secondaryAlt}
    />
  ) : (
    <SplitFeature
      eyebrow="In the residence"
      title="The work is judged in the rooms where it happens."
      body={strategy.findings[1] ? `${strategy.findings[1].label}. ${strategy.findings[1].body}` : role.tagline}
      points={role.benefits.slice(0, 4)}
      image={visual.gallery[0]?.image ?? role.image}
      imageAlt={visual.gallery[0]?.alt ?? role.title}
      flip={strategy.visual === "estate"}
    />
  );

  const blocks: ComposeBlock[] = [
    { k: "perspective", zone: "a", opt: true, node: perspective },
    { k: "insight", zone: "a", opt: true, node: insight },
    { k: "story", zone: "b", opt: true, node: story },
    ...(hasCustom ? ([{ k: "framework", zone: "b", node: framework }] as ComposeBlock[]) : []),
    {
      k: "contrast",
      zone: "b",
      opt: true,
      node: (
        <ContrastPair
          left={{
            kicker: "Scope",
            title: rv?.scope ?? "What the role is responsible for.",
            items: role.responsibilities.slice(0, 6),
          }}
          right={{
            kicker: "Selection",
            title: rv?.profile ?? "The profile we look for.",
            items: role.idealProfile.slice(0, 6),
          }}
        />
      ),
    },
    ...(isChauffeur
      ? ([
          {
            k: "fullbleed",
            zone: "c",
            node: (
              <FullBleedMoment
                image={visual.gallery[4]?.image ?? visual.hero}
                alt={visual.gallery[4]?.alt ?? visual.heroAlt}
                eyebrow="Long distance"
                title="A six-hour sector is a different craft from a city hop."
                body="Fatigue, vehicle preparation and a cabin that stays calm when the road does not."
              />
            ),
          },
        ] as ComposeBlock[])
      : []),
    ...(isMobility ? ([{ k: "split", zone: "c", node: split }] as ComposeBlock[]) : []),
    {
      k: "mosaic",
      zone: "c",
      opt: true,
      node: (
        <ImageMosaic
          eyebrow={`${role.title} · where it is done`}
          title={
            isChauffeur
              ? "Executive mobility, photographed as the work."
              : (rv?.settings ?? "The settings the role works in.")
          }
          images={visual.gallery.slice(0, 4)}
        />
      ),
    },
    {
      k: "vetting",
      zone: "c",
      node: (
        <VettingBoard
          kicker={`${role.category} · our standard`}
          title={rv?.hiring ?? "Hiring through us"}
          body={role.whyTrust}
          image={visual.gallery[3]?.image ?? visual.secondary}
          imageAlt={visual.gallery[3]?.alt ?? visual.secondaryAlt}
          items={role.benefits}
          cta={
            <ButtonLink to="/contact" invert>
              Start a confidential search
            </ButtonLink>
          }
        />
      ),
    },
    ...(isMobility ? ([{
      k: "outlook",
      zone: "c",
      node: (
        <DarkPerspective
          image={visual.gallery[visual.gallery.length - 1]?.image ?? visual.hero}
          alt={visual.gallery[visual.gallery.length - 1]?.alt ?? visual.heroAlt}
          eyebrow="Strategic outlook"
          title={
            isChauffeur
              ? "Mobility is a household system."
              : `The ${role.title.toLowerCase()} is judged in the work, not the interview.`
          }
          body={
            isChauffeur
              ? "Airport, corporate, events, private clients and long distance are different crafts sharing one standard of discretion. We specify the movement problem first."
              : role.whyTrust
          }
        />
      ),
    }] as ComposeBlock[]) : []),
  ];

  const composed = composeBlocks(`domestic:${role.slug}`, blocks, 1);

  return (
    <Layout>
      <PageHero
        size="large"
        eyebrow={isMobility ? "Private household · Executive mobility" : role.category}
        title={`${role.title} Recruitment`}
        intro={strategy.positioning}
        image={hero.image}
        imageAlt={hero.alt}
        breadcrumbs={[
          { label: "Domestic Staffing", to: "/domestic-staffing" },
          { label: role.title },
        ]}
        actions={
          <>
            <ButtonLink to="/contact" invert>
              Request a {role.title.toLowerCase()}
            </ButtonLink>
            <ButtonLink to="/domestic-staffing" variant="outline" invert>
              All domestic roles
            </ButtonLink>
          </>
        }
      />

      <section className="bg-burgundy text-burgundy-foreground">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-center bg-background px-8 py-12 text-foreground sm:px-12 sm:py-16 lg:col-span-5 rounded-[1.25rem]">
              <p className="eyebrow-gold">{role.category}</p>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                {rv?.intro ?? "Who the seat is for"}
              </h2>
              <span className="rule-gold mt-6" aria-hidden />
              <p className="mt-6 leading-relaxed text-muted-foreground">{strategy.audience}</p>
              <div className="mt-6 space-y-4">
                {role.overview.map((p: string) => (
                  <p key={p.slice(0, 32)} className="text-sm leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <figure className="relative min-h-[22rem] lg:col-span-7">
              <img loading="lazy" decoding="async"
                src={visual.secondary}
                alt={visual.secondaryAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      

      {composed.map((b) => (
        <div key={b.k}>{b.node}</div>
      ))}

      <WaveRule />
      <ExecutivePass id={`domestic-${role.slug}`} includeOpen={false} includeModel={false} covered={["perspective"]} />
                      <UniquePageTail seed={Route.useParams().slug} />
    </Layout>
  );
}
