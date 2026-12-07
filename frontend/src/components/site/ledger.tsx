import { KitMark } from "@/components/site/editorial-kit";
import { Link } from "@tanstack/react-router";
import { pickPics, resolvePic, distinctPics } from "./pool";
import {
  OverlayCards,
  ImpactSplit,
  PioneerDuo,
  AnswerFeature,
  MazeFeature,
  DualImpact,
  LocationEditorial,
  MarketOutlook,
  NumberedFindings,
  BeigeServices,
  QuoteRule,
  InsightsHero,
  ColorField,
  RegionIntro,
  ImageQuad,
  CinemaBanner,
  FramedBanner,
  InsightStrip,
  hashKey,
  type Nav,
} from "./atelier";

type Pic = { image: string; alt: string; caption?: string };
type Overlay = {
  tag: string;
  kind?: string;
  date?: string;
  title: string;
  image: string;
  imageAlt: string;
  to: string;
  params?: Record<string, string>;
};

const talk: Nav = { to: "/contact", label: "Speak with a consultant" };

function g(images: Pic[], i: number, fallback: Pic): Pic {
  return images[i] ?? images[0] ?? fallback;
}

function mix(id: string, salt: string): number {
  return hashKey(`${id}::${salt}::${id.length}`);
}

function clean(items: Overlay[]): Overlay[] {
  return items.map(({ params, kind, date, ...rest }) => ({
    ...rest,
    ...(kind ? { kind } : {}),
    ...(date ? { date } : {}),
    ...(params ? { params } : {}),
  }));
}

function navOf(item: Overlay): Nav {
  return {
    to: item.to,
    label: item.title,
    ...(item.params ? { params: item.params } : {}),
  };
}

/* ── ExploreMore — large next-section panel + two stacked capability cards ── */
export function ExploreMore({
  title = "Open the practice",
  feature,
  cards,
}: {
  title?: string;
  feature: { kicker?: string; title: string; body?: string; cta?: Nav };
  cards: {
    kicker?: string;
    title: string;
    image: string;
    imageAlt: string;
    to: string;
    params?: Record<string, string>;
  }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20">
        <h2 className="font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-5">
          <article className="flex min-h-[340px] flex-col justify-between bg-burgundy p-8 text-burgundy-foreground sm:p-10 lg:col-span-3 rounded-[1.25rem] overflow-hidden">
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.22em] text-burgundy-foreground/60">
                {feature.kicker ?? "Next section"}
              </p>
              <h3 className="mt-6 max-w-lg font-display text-3xl leading-[1.1] sm:text-4xl">
                {feature.title}
              </h3>
              {feature.body ? (
                <p className="mt-5 max-w-md text-sm leading-relaxed text-burgundy-foreground/75">
                  {feature.body}
                </p>
              ) : null}
            </div>
            {feature.cta ? (
              <Link
                to={feature.cta.to}
                {...(feature.cta.params ? { params: feature.cta.params } : {})}
                className="mt-10 inline-flex w-fit items-center gap-2 bg-burgundy-foreground px-7 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy rounded-full"
              >
                {feature.cta.label} →
              </Link>
            ) : null}
          </article>
          <div className="flex flex-col gap-5 lg:col-span-2">
            {cards.slice(0, 2).map((c) => (
              <Link
                key={c.title}
                to={c.to}
                {...(c.params ? { params: c.params } : {})}
                className="grid min-h-[160px] flex-1 grid-cols-2 overflow-hidden bg-secondary"
              >
                <div className="flex flex-col justify-center p-6">
                  <p className="text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {c.kicker ?? "Capability"}
                  </p>
                  <h3 className="mt-2 font-display text-lg leading-snug">{c.title}</h3>
                </div>
                <img decoding="async"
                  src={c.image}
                  alt={c.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── StripePlaybook — dark pinstripe field, serif + photo CTA ── */
export function StripePlaybook({
  title,
  body,
  image,
  imageAlt,
  cta,
}: {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  cta?: Nav;
}) {
  return (
    <section className="bg-ink">
      <div
        className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, transparent, transparent 12px, rgba(255,255,255,0.03) 12px, rgba(255,255,255,0.03) 13px)",
        }}
      >
        <div className="grid gap-10 lg:grid-cols-2">
          <h2 className="font-display text-3xl leading-[1.08] text-white sm:text-5xl">{title}</h2>
          <p className="text-base leading-relaxed text-white/70">{body}</p>
        </div>
        <div className="mt-12 grid min-h-[220px] md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-burgundy lg:col-span-2" />
          <div className="relative min-h-[220px] overflow-hidden">
            <img decoding="async"
              src={image}
              alt={imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {cta ? (
              <Link
                to={cta.to}
                {...(cta.params ? { params: cta.params } : {})}
                className="absolute bottom-6 right-6 inline-flex items-center gap-2 bg-burgundy px-6 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-burgundy-foreground rounded-full"
              >
                {cta.label} →
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── CenterSplit — serif title, burgundy panel | photography ── */
export function CenterSplit({
  kicker,
  title,
  panelTitle,
  body,
  image,
  imageAlt,
  cta,
}: {
  kicker?: string;
  title: string;
  panelTitle: string;
  body: string;
  image: string;
  imageAlt: string;
  cta?: Nav;
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20">
        <p className="eyebrow-gold">{kicker ?? "Centre of practice"}</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-10 grid overflow-hidden lg:grid-cols-2">
          <div className="flex flex-col justify-between bg-burgundy px-8 py-14 text-burgundy-foreground sm:px-12 rounded-[1.25rem]">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl">{panelTitle}</h3>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-burgundy-foreground/80">
                {body}
              </p>
            </div>
            {cta ? (
              <Link
                to={cta.to}
                {...(cta.params ? { params: cta.params } : {})}
                className="mt-10 inline-flex w-fit items-center gap-2 bg-burgundy-foreground px-7 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy rounded-full"
              >
                {cta.label} →
              </Link>
            ) : null}
          </div>
          <div className="relative min-h-[320px]">
            <img decoding="async"
              src={image}
              alt={imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── ProcessRail — numbered horizontal framework ── */
export function ProcessRail({
  kicker = "How the work moves",
  title,
  steps,
  images,
}: {
  kicker?: string;
  title: string;
  steps: { title: string; body: string }[];
  images?: { image: string; alt: string }[];
}) {
  const four = steps.slice(0, 4);
  const pics = distinctPics(title, 4, images);
  return (
    <section className="bg-background" data-testid="process-rail">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl">{title}</h2>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {four.map((s, i) => {
            const p = pics[i % pics.length]!;
            return (
              <li key={s.title} className="group">
                <figure className="relative aspect-[4/3] overflow-hidden">
                  <img decoding="async"
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 bg-burgundy px-3 py-1.5 font-display text-lg text-white rounded-full">
                    <KitMark />
                  </span>
                </figure>
                <h3 className="mt-5 border-t-2 border-burgundy pt-4 font-display text-xl">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ── CompareMatrix — 2×2 strategic grid ── */
export function CompareMatrix({
  kicker = "How to choose",
  title,
  cells,
  image,
  imageAlt,
}: {
  kicker?: string;
  title: string;
  cells: { label: string; body: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-secondary" data-testid="compare-matrix">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl">{title}</h2>
        <div className="mt-10 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
          {cells.slice(0, 2).map((c, i) => (
            <article key={c.label} className="bg-background p-8 sm:p-10 rounded-[1.25rem]">
              <span className="font-display text-3xl text-burgundy">
                <KitMark />
              </span>
              <h3 className="mt-4 font-display text-2xl">{c.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </article>
          ))}
          <figure className="relative min-h-[16rem] lg:row-span-2">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-1/2 top-0 h-full w-px bg-white/70" aria-hidden />
            <span className="absolute left-0 top-1/2 h-px w-full bg-white/70" aria-hidden />
          </figure>
          {cells.slice(2, 4).map((c, i) => (
            <article
              key={c.label}
              className={`p-8 sm:p-10 ${i === 1 ? "bg-burgundy text-white" : "bg-background"} rounded-[1.25rem]`}
            >
              <span
                className={`font-display text-3xl ${i === 1 ? "text-white/70" : "text-burgundy"}`}
              >
                {String(i + 3).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-2xl">{c.label}</h3>
              <p
                className={`mt-3 text-sm leading-relaxed ${i === 1 ? "text-white/85" : "text-muted-foreground"}`}
              >
                {c.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── ExecBand — large typographic statement + four markers ── */
export function ExecBand({
  statement,
  attrib,
  stats,
  image,
  imageAlt,
}: {
  statement: string;
  attrib?: string;
  stats: { value: string; label: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(statement, image, imageAlt);
  return (
    <section className="bg-background" data-testid="exec-band">
      <div className="mx-auto grid max-w-[100rem] gap-12 px-5 md:px-8 lg:px-10 py-20 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="rule-gold" aria-hidden />
          <blockquote className="mt-10 max-w-4xl font-display text-3xl leading-[1.12] sm:text-5xl">
            {statement}
          </blockquote>
          {attrib ? (
            <p className="mt-6 text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
              {attrib}
            </p>
          ) : null}
          <dl className="mt-14 grid grid-cols-2 gap-px bg-border">
            {stats.slice(0, 4).map((s) => (
              <div key={s.label} className="bg-background p-6 rounded-[1.25rem]">
                <dt className="font-display text-3xl text-burgundy sm:text-4xl">{s.value}</dt>
                <dd className="mt-2 text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="relative min-h-[20rem] lg:col-span-5">
          <img decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span
            className="absolute -left-3 top-12 hidden h-32 w-1 bg-burgundy lg:block"
            aria-hidden
          />
        </figure>
      </div>
    </section>
  );
}

/* ── HorizonBanner — full-bleed photograph, serif overlay, gold rule ── */
export function HorizonBanner({
  image,
  imageAlt,
  kicker,
  title,
  body,
  cta,
}: {
  image: string;
  imageAlt: string;
  kicker: string;
  title: string;
  body: string;
  cta?: Nav;
}) {
  return (
    <section className="reveal-media relative min-h-[72vh] overflow-hidden">
      <img loading="lazy" decoding="async" src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/50" aria-hidden />
      <div className="relative mx-auto flex min-h-[72vh] max-w-[100rem] flex-col justify-end px-5 md:px-8 lg:px-10 py-16 sm:py-20">
        <p className="eyebrow-invert">{kicker}</p>
        <span className="rule-gold mt-6" aria-hidden />
        <h2 className="mt-8 max-w-3xl font-display text-4xl leading-[1.06] text-white sm:text-6xl">
          {title}
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80">{body}</p>
        {cta ? (
          <Link
            to={cta.to}
            {...(cta.params ? { params: cta.params } : {})}
            className="mt-10 inline-flex w-fit items-center gap-2 bg-burgundy px-7 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy-foreground rounded-full"
          >
            {cta.label} →
          </Link>
        ) : null}
      </div>
    </section>
  );
}

/* ── ChapterSpine — numbered editorial chapters with a connecting rule ── */
export function ChapterSpine({
  kicker = "The argument",
  title,
  chapters,
  images,
}: {
  kicker?: string;
  title: string;
  chapters: { title: string; body: string }[];
  images?: { image: string; alt: string }[];
}) {
  const four = chapters.slice(0, 4);
  const pics = distinctPics(title, 4, images);
  return (
    <section className="bg-secondary" data-testid="chapter-spine">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <span
            className="pointer-events-none absolute left-0 right-0 top-5 hidden h-px bg-burgundy/30 lg:block"
            aria-hidden
          />
          {four.map((c, i) => {
            const p = pics[i % pics.length]!;
            return (
              <li key={c.title} className="relative">
                <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center bg-burgundy font-display text-sm text-burgundy-foreground rounded-full">
                  <KitMark />
                </span>
                <figure
                  className={`relative mt-6 overflow-hidden ${i % 2 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}
                >
                  <img decoding="async"
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </figure>
                <h3 className="mt-6 font-display text-xl">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ── PerspectivePull — monument quote beside three findings ── */
export function PerspectivePull({
  quote,
  attrib,
  findings,
}: {
  quote: string;
  attrib: string;
  findings: { title: string; body: string }[];
}) {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto grid max-w-[100rem] gap-14 px-5 md:px-8 lg:px-10 py-20 lg:grid-cols-12 sm:py-24">
        <div className="lg:col-span-6">
          <span className="rule-gold" aria-hidden />
          <blockquote className="mt-8 font-display text-3xl leading-[1.12] sm:text-4xl">
            {quote}
          </blockquote>
          <p className="mt-6 text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
            {attrib}
          </p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-1 lg:col-span-6">
          {findings.slice(0, 3).map((f, i) => (
            <li key={f.title} className="rounded-lg border border-border bg-background p-6 shadow-sm">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                Finding <KitMark />
              </p>
              <h3 className="mt-2 font-display text-xl">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── GlassMonument — single image-led case with frosted overlay ── */
export function GlassMonument({
  kicker = "In the field",
  title,
  body,
  image,
  imageAlt,
  cta,
}: {
  kicker?: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  cta?: Nav;
}) {
  return (
    <section className="px-5 py-10 sm:px-8">
      <div className="relative mx-auto min-h-[520px] max-w-[100rem] overflow-hidden">
        <img loading="lazy" decoding="async" src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/25 to-transparent"
          aria-hidden
        />
        <div className="relative flex min-h-[520px] items-end p-6 sm:p-10">
          <div className="max-w-lg border border-white/15 bg-ink/85 p-8 backdrop-blur-md sm:p-10 rounded-[1.25rem]">
            <p className="text-[0.62rem] uppercase tracking-[0.22em] text-burgundy-bright">
              {kicker}
            </p>
            <h2 className="mt-4 font-display text-3xl leading-snug text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">{body}</p>
            {cta ? (
              <Link
                to={cta.to}
                {...(cta.params ? { params: cta.params } : {})}
                className="mt-8 inline-flex items-center gap-2 bg-burgundy px-7 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-burgundy-foreground rounded-full"
              >
                {cta.label} →
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── BriefOverlap — split field with overlapping request bar ── */
export function BriefOverlap({
  kicker,
  title,
  image,
  imageAlt,
}: {
  kicker: string;
  title: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative pb-16">
      <div className="grid lg:grid-cols-5">
        <div className="flex flex-col justify-center bg-burgundy px-8 py-20 text-burgundy-foreground sm:px-14 lg:col-span-2 rounded-[1.25rem]">
          <p className="text-[0.62rem] uppercase tracking-[0.22em] text-burgundy-foreground/60">
            {kicker}
          </p>
          <h2 className="mt-6 font-display text-3xl leading-[1.1] sm:text-4xl">{title}</h2>
        </div>
        <div className="relative min-h-[280px] lg:col-span-3">
          <img decoding="async"
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/20" aria-hidden />
        </div>
      </div>
      <div className="mx-auto -mt-10 max-w-5xl px-5">
        <form
          action="mailto:info@h-hunters.com"
          method="get"
          className="flex flex-col gap-4 border border-border bg-background px-6 py-5 shadow-sm sm:flex-row sm:items-center rounded-[1.25rem]"
        >
          <p className="flex-1 text-sm text-muted-foreground">
            A useful first message names the role, the owner and the date.
          </p>
          <input type="hidden" name="subject" value="H-Hunters briefing request" />
          <input
            name="body"
            type="email"
            required
            placeholder="Your email"
            className="h-12 flex-1 border border-border bg-background px-4 text-sm outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-12 items-center bg-burgundy px-6 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy-foreground rounded-full"
          >
            Request a briefing →
          </button>
        </form>
      </div>
    </section>
  );
}

/* ── InkStats — dark monument numbers with a serif argument ── */
export function InkStats({
  kicker,
  title,
  body,
  stats,
}: {
  kicker: string;
  title: string;
  body: string;
  stats: { value: string; label: string }[];
}) {
  return (
    <section className="surface-ink">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow-invert">{kicker}</p>
            <h2 className="mt-5 font-display text-3xl text-white sm:text-4xl">{title}</h2>
            <p className="mt-5 text-sm leading-relaxed text-white/70">{body}</p>
          </div>
          <dl className="grid grid-cols-2 gap-px bg-white/10 lg:col-span-7">
            {stats.slice(0, 4).map((s) => (
              <div key={s.label} className="bg-ink p-8 rounded-[1.25rem]">
                <dt className="font-display text-3xl text-white sm:text-4xl">{s.value}</dt>
                <dd className="mt-3 text-[0.62rem] uppercase tracking-[0.2em] text-white/55">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/**
 * Guaranteed seven-section institutional ledger. Opening, navigation, image,
 * data, editorial extra, case and close are each hashed independently so two
 * neighbouring pages never share a visual rhythm.
 */
export function VisualLedger({
  id,
  kicker,
  title,
  body,
  images,
  cards,
  links,
  steps,
  cells,
  stats,
}: {
  id: string;
  kicker: string;
  title: string;
  body: string;
  images: Pic[];
  cards?: Overlay[];
  links?: Nav[];
  steps?: { title: string; body: string }[];
  cells?: { label: string; body: string }[];
  stats?: { value: string; label: string }[];
}) {
  const img = (i: number) => g(images, i, { image: "", alt: title, caption: title });
  const overlay = clean(
    cards?.slice(0, 4) ??
      images.slice(0, 4).map((p, i) => ({
        tag: kicker,
        kind: "Brief",
        title: p.caption ?? title,
        image: p.image,
        imageAlt: p.alt,
        to: links?.[i]?.to ?? "/contact",
        ...(links?.[i]?.params ? { params: links[i].params } : {}),
      })),
  );
  const related = overlay.slice(0, 2).map((c) => ({
    kicker: c.tag,
    title: c.title,
    image: c.image,
    imageAlt: c.imageAlt,
    to: c.to,
    ...(c.params ? { params: c.params } : {}),
  }));
  const process = steps?.slice(0, 4) ?? [
    {
      title: "Specify",
      body: "Write the decision, the owner and the date before anyone is approached.",
    },
    {
      title: "Map",
      body: "Name the market as it actually sits — incumbents, movers, and what would shift them.",
    },
    { title: "Recommend", body: "A shortlist that is an argument, not a folder of CVs." },
    { title: "Land", body: "Stay on the file through the first hundred days." },
  ];
  const matrix = cells?.slice(0, 4) ?? [
    {
      label: "Retained",
      body: "When the people you want are performing and will not answer an advertisement.",
    },
    {
      label: "Permanent",
      body: "When the seat is specified, the owner can close, and tenure is the product.",
    },
    { label: "Volume", body: "When a date, not a personality, is the constraint." },
    {
      label: "Decline",
      body: "When the brief cannot survive a named partner putting a name on the table.",
    },
  ];
  const markers = stats?.slice(0, 4) ?? [
    { value: "Owner", label: "Named on the file" },
    { value: "Date", label: "When it must land" },
    { value: "Evidence", label: "Before chemistry" },
    { value: "Tenure", label: "The actual product" },
  ];
  const beige = overlay.slice(0, 3).map((c) => ({
    image: c.image,
    imageAlt: c.imageAlt,
    label: c.title,
    to: c.to,
    ...(c.params ? { params: c.params } : {}),
  }));
  const strip = overlay.slice(0, 4).map((c) => ({
    kind: c.tag,
    title: c.title,
    image: c.image,
    imageAlt: c.imageAlt,
    to: c.to,
    ...(c.params ? { params: c.params } : {}),
  }));
  const exploreTitles = [
    "Open the practice",
    "Continue this practice",
    "Related work",
    "Adjacent briefs",
  ] as const;
  const secondCta = overlay[1]
    ? {
        to: overlay[1].to,
        label: "Read the brief",
        ...(overlay[1].params ? { params: overlay[1].params } : {}),
      }
    : talk;

  const insight = mix(id, "insight") % 3;
  const nav = mix(id, "nav") % 3;
  const imageLed = mix(id, "image") % 6;
  const dataLed = mix(id, "data") % 6;
  const extra = mix(id, "extra") % 5;
  const caseLed = mix(id, "case") % 4;
  const closeLed = mix(id, "close") % 5;

  return (
    <>
      {insight === 0 ? (
        <OverlayCards kicker={`${kicker} · Insights`} items={overlay} />
      ) : insight === 1 ? (
        <InsightsHero
          kicker={`${kicker} · Briefing`}
          title={title}
          image={img(0).image}
          imageAlt={img(0).alt}
        />
      ) : (
        <ImageQuad kicker={`${kicker} · Field notes`} title={title} images={images.slice(0, 4)} />
      )}

      {nav === 0 ? (
        <ExploreMore
          title={exploreTitles[mix(id, "explore") % exploreTitles.length] ?? "Open the practice"}
          feature={{ kicker: "Next section", title, body, cta: talk }}
          cards={related}
        />
      ) : nav === 1 ? (
        <BeigeServices title={`How ${kicker.toLowerCase()} is usually specified.`} items={beige} />
      ) : (
        <InsightStrip
          eyebrow={`${kicker} · Related`}
          title="Adjacent work we are often briefed on next."
          items={strip}
          more={talk}
        />
      )}

      {imageLed === 0 ? (
        <MazeFeature
          image={img(0).image}
          imageAlt={img(0).alt}
          title={title}
          body={body}
          cta={talk}
        />
      ) : imageLed === 1 ? (
        <StripePlaybook
          title={title}
          body={body}
          image={img(1).image}
          imageAlt={img(1).alt}
          cta={talk}
        />
      ) : imageLed === 2 ? (
        <CenterSplit
          kicker={kicker}
          title={`A centre of practice for ${kicker.toLowerCase()}.`}
          panelTitle={title}
          body={body}
          image={img(2).image}
          imageAlt={img(2).alt}
          cta={talk}
        />
      ) : imageLed === 3 ? (
        <PioneerDuo
          photo={{ image: img(0).image, alt: img(0).alt }}
          panel={{ kicker, title, body, cta: { to: "/contact", label: "Open" } }}
        />
      ) : imageLed === 4 ? (
        <CinemaBanner
          image={img(1).image}
          imageAlt={img(1).alt}
          title={title}
          body={body}
          cta={talk}
        />
      ) : (
        <HorizonBanner
          image={img(0).image}
          imageAlt={img(0).alt}
          kicker={kicker}
          title={title}
          body={body}
          cta={talk}
        />
      )}

      {dataLed === 0 ? (
        <ExecBand statement={title} attrib={kicker} stats={markers} />
      ) : dataLed === 1 ? (
        <ProcessRail title="How the engagement actually moves." steps={process} />
      ) : dataLed === 2 ? (
        <CompareMatrix title="The choices this brief usually forces." cells={matrix} />
      ) : dataLed === 3 ? (
        <MarketOutlook title={title} body={body} stats={markers} />
      ) : dataLed === 4 ? (
        <NumberedFindings title="What we typically find before the work starts." items={process} />
      ) : (
        <ChapterSpine title="The sequence the work has to survive." chapters={process} />
      )}

      {extra === 0 ? (
        <QuoteRule text={title} attrib={kicker} />
      ) : extra === 1 ? (
        <BriefOverlap kicker={kicker} title={title} image={img(2).image} imageAlt={img(2).alt} />
      ) : extra === 2 ? (
        <PerspectivePull quote={title} attrib={kicker} findings={process.slice(0, 3)} />
      ) : extra === 3 ? (
        <ColorField title={title} body={body} cta={talk} />
      ) : (
        <RegionIntro
          welcome={kicker}
          title={title}
          body={body}
          image={img(3).image}
          imageAlt={img(3).alt}
          hrefLabel={talk.label}
          hrefTo={talk.to}
        />
      )}

      {caseLed === 0 ? (
        <DualImpact
          kicker="In the field"
          items={[
            { image: img(0).image, imageAlt: img(0).alt, title, body, cta: talk },
            {
              image: img(1).image,
              imageAlt: img(1).alt,
              title: overlay[1]?.title ?? title,
              body,
              cta: secondCta,
            },
          ]}
        />
      ) : caseLed === 1 ? (
        <ImpactSplit
          title={title}
          body={body}
          cta={{ to: "/contact", label: "Explore client stories" }}
        />
      ) : caseLed === 2 ? (
        <GlassMonument
          kicker={kicker}
          title={title}
          body={body}
          image={img(0).image}
          imageAlt={img(0).alt}
          cta={talk}
        />
      ) : (
        <FramedBanner
          title={title}
          body={body}
          image={img(1).image}
          imageAlt={img(1).alt}
          overlay={kicker}
          cta={talk}
        />
      )}

      {closeLed === 0 ? (
        <LocationEditorial
          kicker={kicker}
          title={title}
          body={body}
          image={img(0).image}
          imageAlt={img(0).alt}
          cta={talk}
        />
      ) : closeLed === 1 ? (
        <AnswerFeature
          kicker={kicker}
          title={title}
          body={body}
          image={img(1).image}
          imageAlt={img(1).alt}
          prompt="What should be true before we open this market?"
          cta={talk}
        />
      ) : closeLed === 2 ? (
        <InkStats kicker={kicker} title={title} body={body} stats={markers} />
      ) : closeLed === 3 ? (
        <ExploreMore
          title="Where to go next"
          feature={{
            kicker: "Related practice",
            title: overlay[0]?.title ?? title,
            body,
            cta: overlay[0] ? navOf(overlay[0]) : talk,
          }}
          cards={related}
        />
      ) : (
        <BeigeServices title="Continue across the practice." items={beige} />
      )}
    </>
  );
}
