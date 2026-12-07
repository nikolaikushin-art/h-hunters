import { KitMark } from "@/components/site/editorial-kit";
import { UniquePageTail } from "@/components/site/unique-page-tail";
import { OpeningSequence } from "@/components/site/opening-kit";

import { reCopy } from "@/lib/re-copy";
import { getPillarVoice } from "@/lib/page-voice";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Breadcrumbs, ButtonLink, StatBand, CheckList } from "@/components/site/ui";
import {
  BurgundyCTA,
  WaveRule,
} from "@/components/site/firm-chrome";
import { ExecutivePass } from "@/components/site/executive";
import { HumanSlot } from "@/components/site/human";
import { getRePillar, type RePillar } from "@/lib/real-estate";
import { getReStrategy } from "@/lib/strategy-real-estate";
import { applyReVisuals, getReVisual } from "@/lib/page-visuals";
import {
  VisualStory,
  MonumentStats,
  DarkPerspective,
} from "@/components/site/visual";
import {
  DecisionFramework,
  OpportunityMatrix,
  OperatingModel,
  ValueChain,
} from "@/components/site/insights";
import { ImageMosaic } from "@/components/site/frameworks";
import {
  PerspectiveSplit,
  CaptionFigure,
  PullStatement,
  ImageLedPanel,
} from "@/components/site/editorial";
import { PlatedSection } from "@/components/site/plated";
import { composeBlocks, type ComposeBlock } from "@/lib/compose";
import {
  CapabilityTriad,
  PromoBand,
  ImpactBand,
  SplitPromo,
  TabletGrid,
} from "@/components/site/institution";

export const Route = createFileRoute("/real-estate/$slug")({
  loader: ({ params }) => {
    const pillar = getRePillar(params.slug);
    if (!pillar) throw notFound();
    return { pillar };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Real Estate Solution Not Found | H-Hunters" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const p = loaderData.pillar;
    const title = `${p.title} | Real Estate | H-Hunters`;
    return {
      meta: [
        { title },
        { name: "description", content: p.blurb },
        { property: "og:title", content: title },
        { property: "og:description", content: p.blurb },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/real-estate/${p.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/real-estate/${p.slug}` }],
    };
  },
  notFoundComponent: PillarNotFound,
  component: PillarPage,
});

function PillarNotFound() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-5 py-32 text-center">
        <h1 className="text-4xl font-bold">Solution not found</h1>
        <p className="mt-4 text-muted-foreground">
          That real estate solution does not exist. Browse the full division instead.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink to="/real-estate">All real estate solutions</ButtonLink>
        </div>
      </div>
                      <UniquePageTail seed={Route.useParams().slug} />
    </Layout>
  );
}

/* ---------- shared small parts ---------- */

function Hero({ p }: { p: RePillar }) {
  const centered = p.layout === 3 || p.layout === 7;
  return (
    <section
      className="reveal-media surface-ink relative flex min-h-[72vh] overflow-hidden"
      tabIndex={0}
    >
      <img loading="lazy" decoding="async" src={p.hero} alt={p.heroAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col justify-end px-5 py-24 sm:py-32 ${
          centered ? "text-center" : ""
        }`}
      >
        <div className={centered ? "flex justify-center" : ""}>
          <Breadcrumbs items={[{ label: "Real Estate", to: "/real-estate" }, { label: p.nav }]} />
        </div>
        <p className="eyebrow-invert mt-8">{p.eyebrow}</p>
        <h1
          className={`mt-5 text-4xl font-bold leading-[1.04] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.55)] sm:text-6xl ${
            centered ? "mx-auto max-w-4xl" : "max-w-4xl"
          }`}
        >
          {p.title}
        </h1>
        <span className={`rule-gold mt-7 ${centered ? "mx-auto" : ""}`} aria-hidden />
        <p
          className={`mt-6 text-lg leading-relaxed text-white/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)] ${
            centered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {p.tagline}
        </p>
      </div>
    </section>
  );
}

function Overview({ p }: { p: RePillar }) {
  return (
    <PlatedSection
      className="bg-burgundy text-burgundy-foreground"
      seed="real-estate.$slug.tsx:0"
      variant={0}
    >
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <div className="grid bg-background text-foreground lg:grid-cols-12">
          <div className="px-8 py-12 sm:px-12 sm:py-16 lg:col-span-5">
            <p className="eyebrow-gold">{p.nav}</p>
            <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">{p.blurb}</h2>
            <span className="rule-gold mt-6" aria-hidden />
          </div>
          <div className="space-y-5 px-8 py-12 sm:px-12 sm:py-16 lg:col-span-7">
            {p.overview.map((o) => (
              <p key={o.slice(0, 24)} className="leading-relaxed text-muted-foreground">
                {o}
              </p>
            ))}
          </div>
        </div>
      </div>
    </PlatedSection>
  );
}

/* ---------- eight distinct service layouts ---------- */

function ServicesLayout({ p }: { p: RePillar }) {
  const items = p.services;

  if (p.layout === 1) {
    return (
      <PlatedSection
        className="bg-background"
        seed="real-estate.$slug.tsx:1"
        variant={1}
      >
        <div className="mx-auto max-w-[100rem] px-5 py-16 lg:px-8 sm:py-20">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow-gold">What we recruit</p>
              <h2 className="mt-4 max-w-[18ch] font-display text-3xl leading-[1.08] sm:text-5xl">
                {p.nav}: every desk on the floor.
              </h2>
            </div>
            {p.gallery[0] ? (
              <figure className="relative aspect-[16/10] overflow-hidden rounded-xl lg:col-span-5">
                <img loading="lazy" decoding="async" src={p.gallery[0].image} alt={p.gallery[0].alt} className="absolute inset-0 h-full w-full object-cover" />
              </figure>
            ) : null}
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((sv, i) => {
              const g = p.gallery[i % Math.max(p.gallery.length, 1)];
              return (
              <article
                key={sv.slug}
                id={sv.slug}
                className="group scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-background"
              >
                {g ? (
                  <figure className="relative aspect-[16/10] overflow-hidden">
                    <img loading="lazy" decoding="async" src={g.image} alt={g.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" aria-hidden />
                    <span className="absolute left-4 top-4 rounded bg-burgundy px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white">
                      <KitMark />
                    </span>
                  </figure>
                ) : null}
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-xl leading-snug text-foreground sm:text-2xl">{sv.name}</h3>
                  <p className="mt-3 text-[14px] leading-7 text-muted-foreground">{sv.body}</p>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </PlatedSection>
    );
  }

  if (p.layout === 2) {
    return (
      <PlatedSection
        className="bg-secondary/30"
        seed="real-estate.$slug.tsx:2"
        variant={2}
      >
        <div className="mx-auto max-w-[100rem] px-5 py-16 lg:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow-gold">Workstreams</p>
                <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
                  {p.nav}: the operating spine.
                </h2>
                <span className="rule-gold mt-6" aria-hidden />
                {p.gallery[1] ? (
                  <figure className="relative mt-8 aspect-[4/5] overflow-hidden rounded-xl">
                    <img loading="lazy" decoding="async" src={p.gallery[1].image} alt={p.gallery[1].alt} className="absolute inset-0 h-full w-full object-cover" />
                  </figure>
                ) : null}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {items.map((sv, i) => {
                const g = p.gallery[(i + 1) % Math.max(p.gallery.length, 1)];
                return (
                <article
                  key={sv.slug}
                  id={sv.slug}
                  className="group scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-background"
                >
                  {g ? (
                    <figure className="relative aspect-[16/9] overflow-hidden">
                      <img loading="lazy" decoding="async" src={g.image} alt={g.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" aria-hidden />
                      <span className="absolute left-3 top-3 rounded bg-burgundy px-2 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-white">
                        <KitMark />
                      </span>
                    </figure>
                  ) : null}
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">{sv.name}</h3>
                    <p className="mt-2.5 text-[14px] leading-7 text-muted-foreground">{sv.body}</p>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        </div>
      </PlatedSection>
    );
  }

  if (p.layout === 3) {
    return (
      <PlatedSection className="surface-ink" seed="real-estate.$slug.tsx:3" variant={3}>
        <div className="mx-auto max-w-[100rem] px-5 py-16 lg:px-8 sm:py-20">
          <div className="max-w-3xl">
            <p className="eyebrow-invert">The arc</p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-ink-foreground sm:text-5xl">
              {p.nav}: strategy to growth.
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((sv, i) => {
              const g = p.gallery[i % Math.max(p.gallery.length, 1)];
              return (
              <article
                key={sv.slug}
                id={sv.slug}
                className="group scroll-mt-28 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]"
              >
                {g ? (
                  <figure className="relative aspect-[16/10] overflow-hidden">
                    <img loading="lazy" decoding="async" src={g.image} alt={g.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" aria-hidden />
                    <span className="absolute left-4 top-4 rounded bg-burgundy px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white">
                      <KitMark />
                    </span>
                  </figure>
                ) : null}
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-xl text-ink-foreground">{sv.name}</h3>
                  <p className="mt-3 text-[14px] leading-7 text-ink-muted">{sv.body}</p>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </PlatedSection>
    );
  }

  if (p.layout === 4) {
    return (
      <PlatedSection className="bg-background" seed="real-estate.$slug.tsx:4" variant={4}>
        <div className="mx-auto max-w-[100rem] px-5 py-16 lg:px-8 sm:py-20">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow-gold">The funnel</p>
              <h2 className="mt-4 font-display text-3xl leading-tight sm:text-5xl">
                {p.nav}: enquiry to signature.
              </h2>
              <span className="rule-gold mt-6" aria-hidden />
            </div>
            {p.gallery[0] ? (
              <figure className="relative aspect-[16/10] overflow-hidden rounded-xl lg:col-span-5">
                <img loading="lazy" decoding="async" src={p.gallery[0].image} alt={p.gallery[0].alt} className="absolute inset-0 h-full w-full object-cover" />
              </figure>
            ) : null}
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {items.map((sv, i) => (
              <article
                key={sv.slug}
                id={sv.slug}
                className="scroll-mt-28 grid gap-4 rounded-xl border border-border bg-secondary/40 p-6 sm:grid-cols-[3.5rem_1fr]"
              >
                <p className="font-display text-2xl text-burgundy"><KitMark /></p>
                <div>
                  <h3 className="font-display text-lg font-semibold">{sv.name}</h3>
                  <p className="mt-2 text-[14px] leading-7 text-muted-foreground">{sv.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </PlatedSection>
    );
  }

  if (p.layout === 5) {
    return (
      <PlatedSection className="bg-secondary/40" seed="real-estate.$slug.tsx:5" variant={5}>
        <div className="mx-auto max-w-[100rem] px-5 py-16 lg:px-8 sm:py-20">
          <p className="eyebrow-gold">Practice map</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-tight sm:text-5xl">
            {p.nav}: where the work sits.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((sv, i) => {
              const g = p.gallery[i % Math.max(p.gallery.length, 1)];
              return (
                <article
                  key={sv.slug}
                  id={sv.slug}
                  className="scroll-mt-28 overflow-hidden rounded-xl border border-border bg-background"
                >
                  {g ? (
                    <figure className="relative aspect-[16/9] overflow-hidden">
                      <img loading="lazy" decoding="async" src={g.image} alt={g.alt} className="absolute inset-0 h-full w-full object-cover" />
                      <span className="absolute left-3 top-3 bg-burgundy px-3 py-1.5 font-display text-sm text-white rounded-full">
                        <KitMark />
                      </span>
                    </figure>
                  ) : null}
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold">{sv.name}</h3>
                    <p className="mt-2 text-[14px] leading-7 text-muted-foreground">{sv.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </PlatedSection>
    );
  }

  if (p.layout === 6) {
    return (
      <PlatedSection className="surface-ink" seed="real-estate.$slug.tsx:6" variant={6}>
        <div className="mx-auto max-w-[100rem] px-5 py-16 lg:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow-invert">Operating model</p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-ink-foreground sm:text-4xl">
                {p.nav}: the machinery under the floor.
              </h2>
              <span className="rule-gold mt-6" aria-hidden />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {items.map((sv, i) => {
                const g = p.gallery[i % Math.max(p.gallery.length, 1)];
                return (
                <article
                  key={sv.slug}
                  id={sv.slug}
                  className="group scroll-mt-28 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]"
                >
                  {g ? (
                    <figure className="relative aspect-[16/9] overflow-hidden">
                      <img loading="lazy" decoding="async" src={g.image} alt={g.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" aria-hidden />
                      <span className="absolute left-3 top-3 rounded bg-burgundy px-2 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-white">
                        <KitMark />
                      </span>
                    </figure>
                  ) : null}
                  <div className="p-6">
                    <h3 className="font-display text-lg text-ink-foreground">{sv.name}</h3>
                    <p className="mt-2 text-[14px] leading-7 text-ink-muted">{sv.body}</p>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        </div>
      </PlatedSection>
    );
  }

  if (p.layout === 7) {
    return (
      <PlatedSection className="bg-background" seed="real-estate.$slug.tsx:7" variant={7}>
        <div className="mx-auto max-w-[100rem] px-5 py-16 lg:px-8 sm:py-20">
          <p className="eyebrow-gold">Mandate sequence</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-tight sm:text-5xl">
            {p.nav}: from brief to first listing.
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {items.map((sv, i) => {
              const g = p.gallery[i % Math.max(p.gallery.length, 1)];
              return (
              <article
                key={sv.slug}
                id={sv.slug}
                className="group scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-background"
              >
                {g ? (
                  <figure className="relative aspect-[16/9] overflow-hidden">
                    <img loading="lazy" decoding="async" src={g.image} alt={g.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" aria-hidden />
                    <span className="absolute left-4 top-4 rounded bg-burgundy px-2.5 py-1 font-display text-sm text-white">
                      <KitMark />
                    </span>
                  </figure>
                ) : null}
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold">{sv.name}</h3>
                  <p className="mt-2 text-[14px] leading-7 text-muted-foreground">{sv.body}</p>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </PlatedSection>
    );
  }

  return (
    <PlatedSection className="bg-secondary/30" seed="real-estate.$slug.tsx:8" variant={8}>
      <div className="mx-auto max-w-[100rem] px-5 py-16 lg:px-8 sm:py-20">
        <p className="eyebrow-gold">Curriculum</p>
        <h2 className="mt-4 font-display text-3xl leading-tight sm:text-5xl">The syllabus.</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {items.map((sv, i) => {
            const g = p.gallery[i % Math.max(p.gallery.length, 1)];
            return (
            <article
              key={sv.slug}
              id={sv.slug}
              className="group scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-background"
            >
              {g ? (
                <figure className="relative aspect-[16/9] overflow-hidden">
                  <img loading="lazy" decoding="async" src={g.image} alt={g.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" aria-hidden />
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-burgundy font-display text-sm font-semibold text-white">
                    <KitMark />
                  </span>
                </figure>
              ) : null}
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold">{sv.name}</h3>
                <p className="mt-2 text-[14px] leading-7 text-muted-foreground">{sv.body}</p>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </PlatedSection>
  );
}


/* ---------- page ---------- */

function PillarPage() {
  const { pillar: raw } = Route.useLoaderData();
  const p = applyReVisuals(raw);
  const visual = getReVisual(p.slug);
  const s = getReStrategy(p.slug);
  const pv = getPillarVoice(p.slug);
  const rc = reCopy[p.slug] ?? { pull: p.nav, lede: p.overview[0] ?? p.blurb, caption: p.nav, closing: p.overview[1] ?? p.blurb, cta: p.blurb };

  const strategyExtra =
    p.layout === 1 || p.layout === 5 ? (
      <DecisionFramework
        eyebrow="Acquisition criteria"
        title={pv?.criteria ?? "What must be true before we start."}
        body={s.thesis}
        columns={s.criteria}
      />
    ) : p.layout === 2 || p.layout === 6 ? (
      <OperatingModel
        eyebrow="Operating model"
        title={pv?.operating ?? "How it sits inside a property business."}
        layers={[
          { layer: "Board", owner: "Owner / director", body: s.audience },
          { layer: "Practice", owner: "H-Hunters", body: s.thesis },
          {
            layer: "Floor",
            owner: "Managers & producers",
            body: `${p.nav} only counts when the floor uses it without a consultant in the room.`,
          },
        ]}
      />
    ) : p.layout === 3 || p.layout === 7 ? (
      <ValueChain
        eyebrow="Value creation model"
        title={pv?.value ?? "Where value is created."}
        invert
        links={s.valueCreation}
      />
    ) : (
      <OpportunityMatrix
        eyebrow="Investment thesis"
        title={pv?.risks ?? "The risks this work absorbs."}
        rows={s.considerations.map((c) => ({ risk: c.q, opportunity: c.a }))}
      />
    );

  const headEditorial =
    p.layout <= 4 ? (
      <PerspectiveSplit
        title={rc.pull}
        body={rc.lede}
        help={p.services.slice(0, 5).map((sv, i) => ({
          n: String(i + 1).padStart(2, "0"),
          title: sv.name,
          body: sv.body,
        }))}
        flip={p.layout === 3 || p.layout === 4}
      />
    ) : (
      <PullStatement text={rc.pull} attrib={`H-Hunters · ${p.eyebrow}`} />
    );

  const figureBlock =
    p.layout % 2 === 1 ? (
      <CaptionFigure
        image={visual.band}
        alt={visual.bandAlt}
        kicker={`Real Estate · ${p.eyebrow}`}
        caption={rc.caption}
        credit="Practice photography"
        tall={p.layout === 1 || p.layout === 5}
      />
    ) : (
      <ImageLedPanel
        image={visual.split}
        alt={visual.splitAlt}
        kicker="How we help"
        title={rc.caption}
        body={rc.closing}
        flip={p.layout === 6}
      />
    );

  const blocks: ComposeBlock[] = [
    { k: "head-editorial", zone: "a", opt: true, node: headEditorial },
    { k: "figure", zone: "a", opt: true, node: figureBlock },
    { k: "services", zone: "b", node: <ServicesLayout p={p} /> },
    { k: "extra", zone: "b", opt: true, node: strategyExtra },
    {
      k: "monument",
      zone: "b",
      node: (
        <MonumentStats
          eyebrow={`Real Estate · ${p.eyebrow}`}
          title={pv?.move ?? "What this work moves."}
          items={visual.monument}
        />
      ),
    },
    { k: "visualstory", zone: "c", opt: true, node: <VisualStory chapters={visual.chapters} /> },
    {
      k: "mosaic",
      zone: "c",
      opt: true,
      node: (
        <ImageMosaic
          eyebrow="Market context"
          title={pv?.visual ?? "The market in view."}
          images={visual.gallery}
        />
      ),
    },
    {
      k: "outcomes",
      zone: "c",
      node: (
        <section className="border-t border-border" data-testid="outcomes-split">
          <div className="mx-auto grid max-w-[100rem] gap-x-16 gap-y-12 px-5 md:px-8 lg:px-10 py-24 lg:grid-cols-2">
            <div>
              <p className="eyebrow-gold">What you receive</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                {pv?.receive ?? "What you receive."}
              </h2>
              <span className="rule-gold mt-6" aria-hidden />
              <div className="mt-8">
                <CheckList items={p.outcomes} />
              </div>
            </div>
            <div className="lg:border-l lg:border-border lg:pl-16">
              <StatBand stats={p.stats} />
            </div>
          </div>
        </section>
      ),
    },
    {
      k: "darkperspective",
      zone: "c",
      node: (
        <DarkPerspective
          image={visual.outlook.image}
          alt={visual.outlook.alt}
          eyebrow="Strategic outlook"
          title={visual.outlook.title}
          body={visual.outlook.body}
        />
      ),
    },
  ];

  const composed = composeBlocks(`real-estate:${p.slug}`, blocks, 1);

  return (
    <Layout>
      <Hero p={p} />
      <OpeningSequence />

      <Overview p={p} />
      

      {composed.map((b) => (
        <div key={b.k}>{b.node}</div>
      ))}

      {/* ── Homepage-grade institutional density ───────────────────────── */}
      <CapabilityTriad
        kicker={`${p.nav} · how the work is held`}
        title={`${p.nav}: three disciplines that decide whether a desk produces.`}
        items={[
          {
            title: "Evidence before chemistry",
            body: "Named transactions, segment match and self-sourced ratio are verified before anyone sits in front of your hiring manager.",
            href: { label: "Explore", to: "/contact" },
            image: visual.gallery[0]?.image ?? visual.band,
            alt: visual.gallery[0]?.alt ?? visual.bandAlt,
            elevated: true,
          },
          {
            title: "Floor economics, not headcount",
            body: "We weight ninety-day survival and listing gravity over occupancy. A desk that cannot bill is a cost centre with a title.",
            href: { label: "Explore", to: `/real-estate/${p.slug}` },
            image: visual.gallery[1]?.image ?? visual.split,
            alt: visual.gallery[1]?.alt ?? visual.splitAlt,
          },
          {
            title: "Leadership as a separate search",
            body: "Player-coaches and floor managers are appointed on the second line they build — not on personal billing alone.",
            href: { label: "Explore", to: "/real-estate/sales-leadership" },
            image: visual.gallery[2]?.image ?? visual.band,
            alt: visual.gallery[2]?.alt ?? visual.bandAlt,
          },
        ]}
      />

      <SplitPromo
        items={[
          {
            kicker: "Practice depth",
            title: `${p.nav} across the desks that actually move revenue.`,
            href: { label: "Explore", to: "/contact" },
            image: visual.band,
            alt: visual.bandAlt,
            tone: "burgundy" as const,
          },
          {
            kicker: p.eyebrow,
            title: p.tagline,
            href: { label: "Explore", to: `/real-estate/${p.slug}` },
            image: visual.split,
            alt: visual.splitAlt,
            tone: "dark" as const,
          },
          {
            kicker: "Evidence pack",
            title: "Verified closings before the shortlist is opened.",
            href: { label: "Explore", to: "/contact" },
            image: visual.gallery[0]?.image ?? visual.band,
            alt: visual.gallery[0]?.alt ?? visual.bandAlt,
            tone: "light" as const,
          },
        ]}
      />

      <TabletGrid
        kicker="What the mandate settles"
        title={`${p.nav}: before a single approach is made.`}
        items={[
          {
            tag: "01",
            title: "Segment and community",
            body: "Off-plan is not secondary. Secondary is not commercial. The map is named people, not portals.",
            image: visual.gallery[0]?.image ?? visual.band,
            alt: visual.gallery[0]?.alt ?? "Segment",
            href: { label: "Explore", to: "/contact" },
          },
          {
            tag: "02",
            title: "Evidence pack",
            body: "Verified closings, self-sourced ratio, compliance reality and the reason they left.",
            image: visual.gallery[1]?.image ?? visual.split,
            alt: visual.gallery[1]?.alt ?? "Evidence",
            href: { label: "Explore", to: "/contact" },
          },
          {
            tag: "03",
            title: "Ninety-day frame",
            body: "First viewing, first listing and first bill are written into the placement — not left to hope.",
            image: visual.gallery[2]?.image ?? visual.band,
            alt: visual.gallery[2]?.alt ?? "Ninety days",
            href: { label: "Explore", to: "/contact" },
          },
          {
            tag: "04",
            title: "Guarantee terms",
            body: "Replacement cover on the same scorecard. No soft landings for desks that never produce.",
            image: visual.gallery[3]?.image ?? visual.split,
            alt: visual.gallery[3]?.alt ?? "Guarantee",
            href: { label: "Explore", to: "/contact" },
          },
        ]}
      />

      <ImpactBand
        kicker="Client impact"
        title={`What a completed ${p.nav.toLowerCase()} mandate leaves on the floor.`}
        items={[
          {
            title: "Producers on the desk",
            body: "Verified transaction history and community fluency before the hire — not after the first missed quarter.",
            href: { label: "Explore", to: "/contact" },
            image: visual.gallery[0]?.image ?? visual.band,
            alt: visual.gallery[0]?.alt ?? visual.bandAlt,
          },
          {
            title: "Managers who raise the floor",
            body: "Leadership appointed on the second line they build, with forecast honesty written into the brief.",
            href: { label: "Explore", to: "/real-estate/sales-leadership" },
            image: visual.gallery[1]?.image ?? visual.split,
            alt: visual.gallery[1]?.alt ?? visual.splitAlt,
          },
          {
            title: "Onboarding that shows",
            body: "First viewing and first listing milestones form part of the search — the guarantee made visible.",
            href: { label: "Explore", to: "/contact" },
            image: visual.gallery[2]?.image ?? visual.band,
            alt: visual.gallery[2]?.alt ?? visual.bandAlt,
          },
        ]}
      />

      <PromoBand
        kicker={`Speak with the ${p.nav} practice`}
        title={pv?.close ?? `${p.nav} — specified properly, delivered on evidence.`}
        body={rc.cta}
        href={{ label: "Contact the practice", to: "/contact" }}
        image={visual.band}
        imageAlt={visual.bandAlt}
      />

      <WaveRule />
      <ExecutivePass id={`re-${p.slug}`} includeOpen={false} includeModel={false} covered={["perspective"]} />
      <BurgundyCTA
        eyebrow={`Speak with the ${p.nav} team`}
        title={pv?.close ?? `${p.nav}, delivered properly.`}
        body={rc.cta}
        primaryLabel="Request a consultation"
        primaryTo="/contact"
        secondaryLabel="All real estate solutions"
        secondaryTo="/real-estate"
      />
    </Layout>
  );
}
