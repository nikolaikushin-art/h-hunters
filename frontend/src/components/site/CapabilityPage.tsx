import { EngagementModels } from "@/components/site/modules";
import { OpeningSequence } from "@/components/site/opening-kit";
import { capVoice } from "@/lib/page-voice";
import type { ReactNode } from "react";
import { Layout } from "@/components/site/Layout";
import { Breadcrumbs } from "@/components/site/ui";
import { BurgundyCTA, WaveRule } from "@/components/site/firm-chrome";
import { capabilities, type Capability } from "@/lib/capabilities";
import { applyCapabilityVisuals, getCapabilityVisual } from "@/lib/page-visuals";
import { photoStem } from "@/lib/photos";
import { MonumentStats, MethodologySpine } from "@/components/site/visual";
import { CompactCardRow, FeatureSplitRows, ImpactStatCards, InsightArticleGrid, MediaTitleGrid, MetricStrip, PhotoBleedBand, PortraitCardGrid, PromoSplitBand, ReadyToTalk, StatementBlock, TaggedInsightRow, TopicChipGrid } from "@/components/site/institutional-panels";
import { ExecutivePass } from "@/components/site/executive";
import { HumanSlot } from "@/components/site/human";
import { CapabilityEvidence, CapabilityRelated } from "@/components/site/compositions";
import {
  FindingRows,
  FeaturedCollections,
  ClientImpact,
  RelatedExpertise,
  PracticeLibrary,
  CareersBand,
  NewsInsightsGrid,
  PromoBand,
  SplitPromo,
  FeaturePromo,
  TabletGrid,
  StatsTablet,
  CapabilityTriad,
  ResearchSplit,
  InstitutesGrid,
  InterviewList,
  ImpactBand,
} from "@/components/site/institution";
import {
  DossierPlate,
  OutcomeSpine,
  AskRegister,
  SignalStrip,
} from "@/components/site/publication";
import { photos } from "@/lib/photos";

/** Which engagement model normally carries each capability (0 retained, 1 contingent, 2 embedded). */
const RETAINED = new Set(["executive-search", "interim-management", "succession-planning", "leadership-development", "executive-coaching", "talent-mapping", "hr-strategy-advisory", "organisational-design"]);
const CONTINGENT = new Set(["permanent-recruitment", "volume-hiring", "contract-staffing", "international-recruitment"]);
function engagementFor(slug: string): 0 | 1 | 2 {
  return RETAINED.has(slug) ? 0 : CONTINGENT.has(slug) ? 1 : 2;
}

const bySlug = new Map(capabilities.map((c) => [c.slug, c]));

export function getCapability(slug: string): Capability | undefined {
  return bySlug.get(slug);
}

/** Deterministic PRNG seeded by a stable string (SSR + client agree → no hydration drift). */
function seededRng(seed: string) {
  let s = 0;
  for (let i = 0; i < seed.length; i++) s = (Math.imul(s, 31) + seed.charCodeAt(i)) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleInPlace<T>(arr: T[], rng: () => number): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

type Block = { k: string; zone: "a" | "b" | "c"; node: ReactNode };

export function CapabilityPage({ cap: raw }: { cap: Capability }) {
  const cap = applyCapabilityVisuals(raw);
  const visual = getCapabilityVisual(cap.slug);
  const shown = new Set(
    [
      cap.hero,
      cap.split.image,
      cap.band.image,
      visual.outlook.image,
      ...visual.chapters.map((c) => c.image),
    ].map(photoStem),
  );
  const mosaic = cap.gallery.filter((item) => !shown.has(photoStem(item.image)));
  const centeredHero = cap.layout % 2 === 0;
  const related = cap.related.map((s) => bySlug.get(s)).filter((c): c is Capability => Boolean(c));

  /* ── Per-page composition engine ───────────────────────────────────────
     Every capability draws from the same component vocabulary, but the order
     (within three narrative zones: establish → argue → prove) and the exact
     section SET vary per slug, so no two capability pages read identically.
     Seeded by slug ⇒ stable across SSR + client. */
  const blocks: Block[] = [
    ...(visual.monument.length > 0
      ? ([
          {
            k: "monument",
            zone: "b",
            node: (
              <MonumentStats
                eyebrow={`${cap.pillar} · Performance indicators`}
                title={capVoice(cap.slug)?.measured ?? `What ${cap.nav} is measured on.`}
                items={visual.monument}
              />
            ),
          },
        ] as Block[])
      : []),
    {
      k: "methodology",
      zone: "b",
      node: (
        <MethodologySpine
          eyebrow={`${cap.nav} · Method`}
          title={capVoice(cap.slug)?.method ?? `How ${cap.nav} is run.`}
          steps={cap.process.map((p) => ({ index: p.step, title: p.title, body: p.body }))}
        />
      ),
    },
    {
      k: "findings",
      zone: "b",
      node: (
        <FindingRows
          kicker="What we do"
          title={capVoice(cap.slug)?.covers ?? `What ${cap.nav.toLowerCase()} covers.`}
          items={cap.offer.map((o) => ({ title: o.title, body: o.body }))}
          grid
          image={mosaic[0]?.image ?? cap.split.image}
          imageAlt={mosaic[0]?.alt ?? cap.split.imageAlt}
        />
      ),
    },
    { k: "evidence", zone: "c", node: <CapabilityEvidence cap={cap} mosaic={mosaic} /> },
    {
      k: "outcome",
      zone: "c",
      node: (
        <OutcomeSpine
          kicker="What you receive"
          title={capVoice(cap.slug)?.outcome ?? `What ${cap.nav} leaves you with.`}
          items={cap.outcomes}
          image={mosaic[0]?.image ?? cap.hero}
          alt={mosaic[0]?.alt ?? cap.heroAlt}
        />
      ),
    },
    {
      k: "ask",
      zone: "c",
      node: <AskRegister invert title={capVoice(cap.slug)?.faq ?? `Before you engage us on ${cap.nav}.`} items={cap.faqs} />,
    },
    /* ── Institutional layers (unique per capability) ─────────────────────── */
    {
      k: "collections",
      zone: "b",
      node: (
        <FeaturedCollections
          kicker={`${cap.pillar} · Collections`}
          title={`Perspectives and practices adjacent to ${cap.nav.toLowerCase()}.`}
          items={[
            {
              tag: "Capability",
              title: cap.nav,
              body: cap.tagline,
              image: cap.hero,
              alt: cap.heroAlt,
              href: { label: cap.nav, to: `/capabilities/${cap.slug}` },
              tone: "dark" as const,
            },
            {
              tag: "Method",
              title: "How the mandate is run",
              body: cap.process[0]?.body ?? "A defined, accountable method from briefing to appointment.",
              image: visual.chapters[0]?.image ?? mosaic[0]?.image ?? cap.split.image,
              alt: visual.chapters[0]?.alt ?? mosaic[0]?.alt ?? cap.split.imageAlt,
              href: { label: "Method", to: `/capabilities/${cap.slug}` },
              tone: "burgundy" as const,
            },
            {
              tag: "Related",
              title: related[0]?.nav ?? "Related practice",
              body: related[0]?.tagline ?? "Connected expertise under the same standard of evidence.",
              image: related[0]?.hero ?? mosaic[1]?.image ?? cap.band.image,
              alt: related[0]?.heroAlt ?? mosaic[1]?.alt ?? "Related practice",
              href: {
                label: related[0]?.nav ?? "Open",
                to: related[0] ? `/capabilities/${related[0].slug}` : "/services",
              },
              tone: "dark" as const,
            },
            {
              tag: "Outlook",
              title: visual.outlook.title,
              body: visual.outlook.body.slice(0, 140) + (visual.outlook.body.length > 140 ? "…" : ""),
              image: visual.outlook.image,
              alt: visual.outlook.alt,
              href: { label: "Discuss", to: "/contact" },
              tone: "dark" as const,
            },
          ]}
        />
      ),
    },
    {
      k: "client-impact",
      zone: "c",
      node: (
        <ClientImpact
          kicker="Client impact"
          title={`How ${cap.nav.toLowerCase()} changed an operating outcome`}
          body={
            cap.outcomes[0]
              ? `${cap.outcomes[0]}. Delivered under a named consultant with a defensible file.`
              : `A recent mandate in ${cap.nav.toLowerCase()} that left the organisation with a clearer market map and a durable appointment.`
          }
          href={{ label: "Discuss a similar mandate", to: "/contact" }}
          image={mosaic[0]?.image ?? cap.split.image}
          imageAlt={mosaic[0]?.alt ?? cap.split.imageAlt}
          sideImage={mosaic[1]?.image ?? visual.outlook.image}
          sideAlt={mosaic[1]?.alt ?? visual.outlook.alt}
        />
      ),
    },
    {
      k: "related-expertise",
      zone: "c",
      node: (
        <RelatedExpertise
          kicker="Related expertise"
          items={[
            {
              kind: "Capability",
              title: related[0]?.nav ?? "Executive Search",
              image: related[0]?.hero ?? photos.recPanelInterview,
              alt: related[0]?.heroAlt ?? "Related capability",
              href: {
                label: related[0]?.nav ?? "Open",
                to: related[0] ? `/capabilities/${related[0].slug}` : "/capabilities/executive-search",
              },
            },
            {
              kind: "Capability",
              title: related[1]?.nav ?? "HR Strategy & Advisory",
              image: related[1]?.hero ?? photos.strategySession,
              alt: related[1]?.heroAlt ?? "Related capability",
              href: {
                label: related[1]?.nav ?? "Open",
                to: related[1] ? `/capabilities/${related[1].slug}` : "/capabilities/hr-strategy-advisory",
              },
            },
            {
              kind: "Practice",
              title: cap.pillar,
              image: cap.band.image,
              alt: "Practice overview",
              href: { label: cap.pillar, to: cap.pillarHref },
            },
          ]}
        />
      ),
    },
    {
      k: "practice-library",
      zone: "b",
      node: (
        <PracticeLibrary
          kicker="Practice library"
          title={`${cap.nav} sits inside a wider system of mandates.`}
          body="Each practice is designed for high-stakes work — research-led, scorecarded and owned by a named consultant."
          cta={{ label: "All capabilities", to: "/services" }}
          items={[
            {
              title: cap.nav,
              image: cap.hero,
              alt: cap.heroAlt,
              href: { label: cap.nav, to: `/capabilities/${cap.slug}` },
            },
            {
              title: related[0]?.nav ?? "Related practice",
              image: related[0]?.hero ?? mosaic[0]?.image ?? cap.split.image,
              alt: related[0]?.heroAlt ?? "Related",
              href: {
                label: related[0]?.nav ?? "Open",
                to: related[0] ? `/capabilities/${related[0].slug}` : "/services",
              },
            },
            {
              title: related[1]?.nav ?? "Adjacent practice",
              image: related[1]?.hero ?? mosaic[1]?.image ?? visual.outlook.image,
              alt: related[1]?.heroAlt ?? "Adjacent",
              href: {
                label: related[1]?.nav ?? "Open",
                to: related[1] ? `/capabilities/${related[1].slug}` : "/consultancy",
              },
            },
            {
              title: "Discuss a mandate",
              image: photos.interviewOverPaper,
              alt: "Consultation",
              href: { label: "Contact", to: "/contact" },
            },
          ]}
        />
      ),
    },
    {
      k: "news-grid",
      zone: "c",
      node: (
        <NewsInsightsGrid
          kicker={`${cap.nav} · Perspectives`}
          intro={`Current ideas and evidence on the questions that sit around ${cap.nav.toLowerCase()} — for boards, founders and operating leaders.`}
          items={[
            {
              tag: cap.pillar,
              date: "Briefing",
              title: cap.blurb.slice(0, 72) + (cap.blurb.length > 72 ? "…" : ""),
              image: cap.hero,
              alt: cap.heroAlt,
              href: { label: "Read", to: `/capabilities/${cap.slug}` },
            },
            {
              tag: "Method",
              date: "Practice note",
              title: cap.process[1]?.title ?? "How the work is structured",
              ...(cap.process[1]?.body ? { body: cap.process[1].body.slice(0, 120) } : {}),
              image: visual.chapters[0]?.image ?? mosaic[0]?.image ?? cap.split.image,
              alt: visual.chapters[0]?.alt ?? "Method",
              href: { label: "Method", to: `/capabilities/${cap.slug}` },
            },
            {
              tag: "Outcome",
              date: "Client impact",
              title: cap.outcomes[0]?.slice(0, 64) ?? "What the mandate leaves behind",
              image: mosaic[1]?.image ?? visual.outlook.image,
              alt: mosaic[1]?.alt ?? visual.outlook.alt,
              href: { label: "Discuss", to: "/contact" },
            },
            {
              tag: "Related",
              date: "Capability",
              title: related[0]?.nav ?? "Connected practice",
              image: related[0]?.hero ?? photos.strategySession,
              alt: related[0]?.heroAlt ?? "Related",
              href: {
                label: "Open",
                to: related[0] ? `/capabilities/${related[0].slug}` : "/services",
              },
            },
          ]}
        />
      ),
    },
    {
      k: "promo-band",
      zone: "c",
      node: (
        <PromoBand
          kicker={`${cap.pillar} · ${cap.nav}`}
          title={`A named consultant. A named market. A file we can defend.`}
          body={`Every ${cap.nav.toLowerCase()} mandate is approached with the same standard — market first, evidence throughout, judgement at the point of decision.`}
          href={{ label: "Discuss this mandate", to: "/contact" }}
          image={visual.outlook.image}
          imageAlt={visual.outlook.alt}
        />
      ),
    },
    {
      k: "feature-promo",
      zone: "b",
      node: (
        <FeaturePromo
          eyebrow={`${cap.pillar} · Method`}
          title={cap.blurb.slice(0, 80) + (cap.blurb.length > 80 ? "…" : "")}
          body={cap.tagline}
          href={{ label: "Discuss this mandate", to: "/contact" }}
          image={cap.split.image}
          imageAlt={cap.split.imageAlt}
        />
      ),
    },
    {
      k: "tablet-grid",
      zone: "c",
      node: (
        <TabletGrid
          kicker={`${cap.nav} · Related tablets`}
          title="Adjacent practices under the same standard of evidence."
          items={[
            {
              tag: cap.pillar,
              title: cap.nav,
              body: cap.tagline.slice(0, 90),
              image: cap.hero,
              alt: cap.heroAlt,
              href: { label: "This practice", to: `/capabilities/${cap.slug}` },
            },
            {
              tag: related[0]?.pillar ?? "Related",
              title: related[0]?.nav ?? "Related practice",
              body: related[0]?.tagline?.slice(0, 90) ?? "Connected expertise.",
              image: related[0]?.hero ?? mosaic[0]?.image ?? cap.split.image,
              alt: related[0]?.heroAlt ?? "Related",
              href: {
                label: "Open",
                to: related[0] ? `/capabilities/${related[0].slug}` : "/services",
              },
            },
            {
              tag: related[1]?.pillar ?? "Adjacent",
              title: related[1]?.nav ?? "Adjacent practice",
              body: related[1]?.tagline?.slice(0, 90) ?? "Under the same standard.",
              image: related[1]?.hero ?? mosaic[1]?.image ?? visual.outlook.image,
              alt: related[1]?.heroAlt ?? "Adjacent",
              href: {
                label: "Open",
                to: related[1] ? `/capabilities/${related[1].slug}` : "/consultancy",
              },
            },
            {
              tag: "Engage",
              title: "Discuss a mandate",
              body: "A named consultant. A considered response.",
              image: photos.interviewOverPaper,
              alt: "Consultation",
              href: { label: "Contact", to: "/contact" },
            },
          ]}
        />
      ),
    },

    {
      k: "capability-triad",
      zone: "b",
      node: (
        <CapabilityTriad
          kicker={`${cap.pillar} · How we help`}
          title={`Turn ${cap.nav.toLowerCase()} into a defensible decision.`}
          items={[
            {
              title: cap.nav,
              body: cap.tagline.slice(0, 120),
              href: { label: "This practice", to: `/capabilities/${cap.slug}` },
              image: cap.hero,
              alt: cap.heroAlt,
              elevated: true,
            },
            {
              title: related[0]?.nav ?? "Related practice",
              body: (related[0]?.tagline ?? "Connected expertise under the same standard.").slice(0, 120),
              href: {
                label: "Open",
                to: related[0] ? `/capabilities/${related[0].slug}` : "/services",
              },
              image: related[0]?.hero ?? mosaic[0]?.image ?? cap.split.image,
              alt: related[0]?.heroAlt ?? "Related",
            },
            {
              title: "Discuss a mandate",
              body: "A named consultant. A considered response — usually within a working day.",
              href: { label: "Contact", to: "/contact" },
              image: photos.interviewOverPaper,
              alt: "Consultation",
            },
          ]}
        />
      ),
    },
    {
      k: "research-split",
      zone: "c",
      node: (
        <ResearchSplit
          kicker={`${cap.nav} · Research`}
          tag="Brief"
          title={cap.blurb.slice(0, 70) + (cap.blurb.length > 70 ? "…" : "")}
          body={cap.tagline}
          href={{ label: "Discuss this mandate", to: "/contact" }}
          image={visual.outlook.image}
          imageAlt={visual.outlook.alt}
        />
      ),
    },
    {
      k: "institutes-grid",
      zone: "c",
      node: (
        <InstitutesGrid
          kicker={`${cap.pillar} · Related reports`}
          items={[
            {
              tag: `Report · ${cap.nav}`,
              title: cap.nav,
              body: cap.tagline.slice(0, 100),
              image: cap.hero,
              alt: cap.heroAlt,
              href: { label: "Open", to: `/capabilities/${cap.slug}` },
              cta: `More from ${cap.nav}`,
            },
            {
              tag: `Report · ${related[0]?.nav ?? "Adjacent"}`,
              title: related[0]?.nav ?? "Adjacent practice",
              body: (related[0]?.tagline ?? "Under the same standard of evidence.").slice(0, 100),
              image: related[0]?.hero ?? mosaic[0]?.image ?? cap.split.image,
              alt: related[0]?.heroAlt ?? "Related",
              href: {
                label: "Open",
                to: related[0] ? `/capabilities/${related[0].slug}` : "/services",
              },
              cta: "Open the practice",
            },
            {
              tag: "Report · Method",
              title: "Scorecards before approach",
              body: "Market named first. Off-list references before recommendation.",
              image: photos.interviewOverPaper,
              alt: "Method",
              href: { label: "Open", to: "/about" },
              cta: "Our method",
            },
          ]}
        />
      ),
    },

    {
      k: "interview-list",
      zone: "c",
      node: (
        <InterviewList
          kicker={`${cap.nav} · Perspectives`}
          items={[
            {
              type: "Practice note",
              title: cap.nav,
              date: "2026",
              body: cap.tagline.slice(0, 110),
              image: cap.hero,
              alt: cap.heroAlt,
              href: { label: "Open", to: `/capabilities/${cap.slug}` },
            },
            {
              type: "Method",
              title: "Scorecards before approach",
              date: "2026",
              body: "Market named first. Off-list references before recommendation.",
              image: photos.interviewOverPaper,
              alt: "Assessment",
              href: { label: "Open", to: "/capabilities/executive-search" },
            },
            {
              type: "Sector",
              title: related[0]?.nav ?? "Adjacent practice",
              date: "2026",
              body: (related[0]?.tagline ?? "Under the same standard of evidence.").slice(0, 110),
              image: related[0]?.hero ?? mosaic[0]?.image ?? cap.split.image,
              alt: related[0]?.heroAlt ?? "Related",
              href: {
                label: "Open",
                to: related[0] ? `/capabilities/${related[0].slug}` : "/services",
              },
            },
          ]}
        />
      ),
    },
    {
      k: "impact-band",
      zone: "c",
      node: (
        <ImpactBand
          kicker="Client impact"
          title={`Evidence from ${cap.nav.toLowerCase()} mandates`}
          items={[
            {
              title: cap.nav,
              body: cap.tagline.slice(0, 100),
              href: { label: "Open", to: `/capabilities/${cap.slug}` },
              image: cap.hero,
              alt: cap.heroAlt,
            },
            {
              title: related[0]?.nav ?? "Related practice",
              body: (related[0]?.tagline ?? "Connected under one standard.").slice(0, 100),
              href: {
                label: "Open",
                to: related[0] ? `/capabilities/${related[0].slug}` : "/services",
              },
              image: related[0]?.hero ?? mosaic[0]?.image ?? cap.split.image,
              alt: related[0]?.heroAlt ?? "Related",
            },
            {
              title: "Discuss a mandate",
              body: "A named consultant. A considered response — usually within a working day.",
              href: { label: "Contact", to: "/contact" },
              image: photos.execTeamMeeting,
              alt: "Consultation",
            },
          ]}
        />
      ),
    },
    {
      k: "portrait-grid",
      zone: "c",
      node: (
        <PortraitCardGrid
          eyebrow={`${cap.pillar} · Expertise`}
          title={`Related ${cap.nav.toLowerCase()} expertise`}
          items={[
            {
              category: cap.pillar,
              title: cap.nav,
              description: cap.tagline.slice(0, 120),
              image: cap.hero,
              alt: cap.heroAlt,
              href: { label: "Open", to: `/capabilities/${cap.slug}` },
            },
            {
              category: "Practice",
              title: related[0]?.nav ?? "Related practice",
              description: (related[0]?.tagline ?? "Connected under one standard.").slice(0, 120),
              image: related[0]?.hero ?? mosaic[0]?.image ?? cap.split.image,
              alt: related[0]?.heroAlt ?? "Related",
              href: {
                label: "Open",
                to: related[0] ? `/capabilities/${related[0].slug}` : "/services",
              },
            },
            {
              category: "Engagement",
              title: "Discuss a mandate",
              description: "A named consultant. A considered response — usually within a working day.",
              image: mosaic[1]?.image ?? cap.band.image,
              alt: mosaic[1]?.alt ?? "Engagement",
              href: { label: "Contact", to: "/contact" },
            },
            {
              category: "Library",
              title: "Practice library",
              description: "Industry-grade approaches designed for high-stakes mandates.",
              image: mosaic[2]?.image ?? cap.split.image,
              alt: mosaic[2]?.alt ?? "Library",
              href: { label: "Services", to: "/services" },
            },
          ].filter((x) => x.image)}
        />
      ),
    },
    {
      k: "impact-stats",
      zone: "c",
      node: (
        <ImpactStatCards
          eyebrow={`${cap.nav} · Impact`}
          title="What clients measure"
          items={cap.stats.slice(0, 3).map((s, i) => ({
            value: s.value,
            label: s.label,
            type: "Outcome",
            headline: cap.outcomes[i] ?? s.label,
            image: (mosaic[i] ?? mosaic[0] ?? { image: cap.hero, alt: cap.heroAlt }).image,
            alt: (mosaic[i] ?? mosaic[0] ?? { image: cap.hero, alt: cap.heroAlt }).alt ?? cap.heroAlt,
            href: { label: "Discuss", to: "/contact" },
          }))}
        />
      ),
    },
    {
      k: "promo-split",
      zone: "a",
      node: (
        <PromoSplitBand
          eyebrow="New perspective"
          title={capVoice(cap.slug)?.method ?? `How ${cap.nav} is run.`}
          body={cap.overview[0] ?? cap.tagline}
          primary={{ label: "Discuss this mandate", to: "/contact" }}
          secondary={{ label: "All capabilities", to: cap.pillarHref }}
          image={cap.band.image}
          imageAlt={cap.band.alt}
          tone="secondary"
        />
      ),
    },
    {
      k: "media-title",
      zone: "c",
      node: (
        <MediaTitleGrid
          eyebrow={`${cap.pillar} · Capabilities`}
          title="Related capabilities"
          items={[
            {
              category: cap.pillar,
              title: related[0]?.nav ?? cap.nav,
              image: related[0]?.hero ?? mosaic[0]?.image ?? cap.hero,
              alt: related[0]?.heroAlt ?? cap.heroAlt,
              href: {
                label: "Open",
                to: related[0] ? `/capabilities/${related[0].slug}` : `/capabilities/${cap.slug}`,
              },
            },
            {
              category: "Practice",
              title: related[1]?.nav ?? "Practice library",
              image: related[1]?.hero ?? mosaic[1]?.image ?? cap.split.image,
              alt: related[1]?.heroAlt ?? "Practice",
              href: {
                label: "Open",
                to: related[1] ? `/capabilities/${related[1].slug}` : "/services",
              },
            },
            {
              category: "Engagement",
              title: "Start a mandate",
              image: mosaic[2]?.image ?? cap.band.image,
              alt: mosaic[2]?.alt ?? "Mandate",
              href: { label: "Contact", to: "/contact" },
            },
          ]}
        />
      ),
    },
    {
      k: "photo-bleed",
      zone: "a",
      node: (
        <PhotoBleedBand
          eyebrow={cap.pillar}
          title={cap.title}
          body={cap.tagline}
          primary={{ label: "Discuss", to: "/contact" }}
          image={cap.hero}
          imageAlt={cap.heroAlt}
        />
      ),
    },
    {
      k: "feature-rows",
      zone: "b",
      node: (
        <FeatureSplitRows
          eyebrow={`${cap.nav} · Features`}
          title="How the work is structured"
          items={cap.offer.slice(0, 3).map((o, i) => ({
            category: String(i + 1).padStart(2, "0"),
            title: o.title,
            body: o.body,
            image: (mosaic[i] ?? mosaic[0] ?? { image: cap.split.image, alt: "" }).image,
            alt: (mosaic[i] ?? mosaic[0] ?? { alt: o.title }).alt ?? o.title,
            href: { label: "Explore", to: `/capabilities/${cap.slug}` },
          }))}
        />
      ),
    },

    {
      k: "metric-strip",
      zone: "b",
      node: (
        <MetricStrip
          eyebrow={`${cap.nav} · Evidence`}
          title="What this practice measures"
          items={cap.stats.slice(0, 4).map((s) => ({ value: s.value, label: s.label }))}
        />
      ),
    },
    {
      k: "ready-talk",
      zone: "c",
      node: <ReadyToTalk title={`Discuss ${cap.nav.toLowerCase()}`} />,
    },
    {
      k: "topic-chips",
      zone: "c",
      node: (
        <TopicChipGrid
          eyebrow="Related"
          title="Connected practices"
          items={related.slice(0, 6).map((r) => ({
            label: r.nav,
            href: { label: r.nav, to: `/capabilities/${r.slug}` },
          }))}
        />
      ),
    },
    {
      k: "statement",
      zone: "a",
      node: (
        <StatementBlock
          statement={cap.blurb}
          body={cap.overview[0] ?? cap.tagline}
          primary={{ label: "Discuss this mandate", to: "/contact" }}
        />
      ),
    },

  ];

  const rng = seededRng(cap.slug);
  /* ── Aggressive uniqueness engine ────────────────────────────────────────
     Only four structural anchors are guaranteed on every capability page.
     Everything else is drawn from a 18-block pool: both the SET and the
     ORDER vary by slug, so no two capability pages share the same section
     composition. This is the primary defence against "same page, different
     title" across the 20+ capability routes. */
  const alwaysKeys = new Set(["human-open", "ask"]);
  const variableKeys = new Set([
    "monument",
    "findings",
    "outcome",
    "collections",
    "client-impact",
    "related-expertise",
    "practice-library",
    "news-grid",
    "promo-band",
    "feature-promo",
    "tablet-grid",
    "capability-triad",
    "research-split",
    "institutes-grid",
    "interview-list",
    "impact-band",
    "portrait-grid",
    "impact-stats",
    "promo-split",
    "media-title",
    "photo-bleed",
    "feature-rows",
    "statement",
    "metric-strip",
  ]);
  const alwaysBlocks = blocks.filter((b) => alwaysKeys.has(b.k));
  const variableBlocks = blocks.filter((b) => variableKeys.has(b.k));
  // 5–7 variable institutional layers per page → distinct section sets
  const pickCount = 4 + Math.floor(rng() * 5); // 4–8 variable layers — fewer shared anchors
  const pickedVariable = shuffleInPlace([...variableBlocks], rng).slice(0, pickCount);

  const allForCompose = [...alwaysBlocks, ...pickedVariable];
  const zoneA = shuffleInPlace(
    allForCompose.filter((b) => b.zone === "a"),
    rng,
  );
  const zoneB = shuffleInPlace(
    allForCompose.filter((b) => b.zone === "b"),
    rng,
  );
  const zoneC = shuffleInPlace(
    allForCompose.filter((b) => b.zone === "c"),
    rng,
  );
  const composed = [...zoneA, ...zoneB, ...zoneC];

  return (
    <Layout>
      {/* Hero — full-bleed relevant photography */}
      <section
        className="reveal-media surface-ink relative flex min-h-[72vh] overflow-hidden"
        tabIndex={0}
      >
        <img loading="lazy" decoding="async"
          src={cap.hero}
          alt={cap.heroAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
        <div
          className={`relative mx-auto flex w-full max-w-6xl flex-col justify-end px-5 py-20 sm:py-28 ${
            centeredHero ? "text-center" : ""
          }`}
        >
          <div className={centeredHero ? "flex justify-center" : ""}>
            <Breadcrumbs
              items={[{ label: "Capabilities", to: cap.pillarHref }, { label: cap.nav }]}
            />
          </div>
          <p className="eyebrow-invert mt-8">{cap.eyebrow}</p>
          <h1
            className={`mt-5 text-4xl font-bold leading-[1.04] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.55)] sm:text-6xl ${
              centeredHero ? "mx-auto max-w-4xl" : "max-w-4xl"
            }`}
          >
            {cap.title}
          </h1>
          <span className={`rule-gold mt-7 ${centeredHero ? "mx-auto" : ""}`} aria-hidden />
          <p
            className={`mt-6 text-lg leading-relaxed text-white/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)] ${
              centeredHero ? "mx-auto max-w-2xl" : "max-w-2xl"
            }`}
          >
            {cap.tagline}
          </p>
        </div>
      </section>

      <OpeningSequence />

      {/* Anchored head — overview + proof establish the page */}
      <DossierPlate
        kicker={`${cap.pillar} · Overview`}
        title={cap.blurb}
        body={cap.overview[0] ?? cap.tagline}
        points={cap.overview.slice(1, 4)}
        image={cap.split.image}
        alt={cap.split.imageAlt}
        href={{ label: "Discuss this mandate", to: "/contact" }}
        flip={centeredHero}
      />

      {/* Per-page composed body */}
      {composed.map((b) => (
        <div key={b.k}>{b.node}</div>
      ))}

      {/* Anchored tail — related + close are constant site chrome */}
      <CapabilityRelated cap={cap} related={related} />

      <WaveRule />
      <ExecutivePass
        id={cap.slug}
        includeOpen={false}
        includeModel={false}
        covered={["faq", "process"]}
      />
      <EngagementModels
        title={`How ${cap.nav} is commissioned`}
        highlight={engagementFor(cap.slug)}
        subject={cap.nav}
      />
<BurgundyCTA title={cap.cta.title} body={cap.cta.body} />
    </Layout>
  );
}
