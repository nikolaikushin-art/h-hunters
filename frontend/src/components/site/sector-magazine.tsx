import { KitMark } from "@/components/site/editorial-kit";
import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { useState, type ReactNode } from "react";
import { pickPics, resolvePic, distinctPics } from "./pool";
import type { SectorNav } from "@/lib/sectors";

export type MagHref = {
  label: string;
  to: string;
  params?: Record<string, string>;
};

function MagLink({
  href,
  className,
  children,
}: {
  href: MagHref;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Link
      to={href.to}
      {...(href.params ? { params: href.params } : {})}
      resetScroll
      className={className}
    >
      {children ?? href.label}
    </Link>
  );
}

function MagButton({
  href,
  tone = "burgundy",
}: {
  href: MagHref;
  tone?: "burgundy" | "ink" | "paper";
}) {
  const styles =
    tone === "burgundy"
      ? "bg-burgundy text-burgundy-foreground hover:bg-burgundy-light"
      : tone === "ink"
        ? "bg-ink-foreground text-ink hover:bg-transparent hover:text-ink-foreground border border-ink-foreground"
        : "border border-foreground bg-foreground text-background hover:bg-background hover:text-foreground";
  return (
    <MagLink
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-colors ${styles}`}
    >
      {href.label}
    </MagLink>
  );
}

function TextLink({ href, invert = false }: { href: MagHref; invert?: boolean }) {
  return (
    <MagLink
      href={href}
      className={`group/t inline-flex items-center gap-2 font-label text-[0.72rem] font-semibold uppercase tracking-[0.14em] ${
        invert
          ? "text-burgundy-bright hover:text-ink-foreground"
          : "text-burgundy hover:text-foreground"
      }`}
    >
      {href.label}
    </MagLink>
  );
}

export type MagInsight = {
  kind: "paper" | "image" | "video";
  meta: string;
  title: string;
  excerpt?: string;
  tag?: string;
  image?: string;
  alt?: string;
  href: MagHref;
};

/** Four-up mixed insight rail — paper card + image overlays with glass panels. */
export function InsightRail({
  title,
  items,
  cta,
}: {
  title: string;
  items: MagInsight[];
  cta?: MagHref;
}) {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20">
        <h2 className="font-display text-3xl text-ink sm:text-5xl">{title}</h2>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((item) =>
            item.kind === "paper" ? (
              <PaperInsight key={item.title} item={item} />
            ) : (
              <ImageInsight key={item.title} item={item} />
            ),
          )}
        </div>
        {cta ? (
          <div className="mt-8 flex justify-end">
            <MagButton href={cta} />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function PaperInsight({ item }: { item: MagInsight }) {
  return (
    <article className="flex min-h-[28rem] flex-col justify-between bg-gradient-to-b from-secondary to-background p-6 sm:min-h-[32rem]">
      <div>
        <p className="font-label text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {item.meta}
        </p>
        <h3 className="mt-5 font-sans text-xl font-semibold leading-snug">{item.title}</h3>
        {item.excerpt ? (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.excerpt}</p>
        ) : null}
      </div>
      <div className="mt-8 flex justify-end">
        <MagButton href={item.href} />
      </div>
    </article>
  );
}

function ImageInsight({ item }: { item: MagInsight }) {
  return (
    <MagLink
      href={item.href}
      className="group relative block min-h-[28rem] overflow-hidden sm:min-h-[32rem]"
    >
      <img loading="lazy" decoding="async"
        src={item.image}
        alt={item.alt ?? item.title}
        className="no-reveal absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-ink/10"
        aria-hidden
      />
      {item.tag ? (
        <span className="absolute left-4 top-4 border border-white/70 bg-ink/35 px-3 py-1 font-label text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-white rounded-full">
          {item.tag}
        </span>
      ) : null}
      {item.kind === "video" ? (
        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-burgundy text-burgundy-foreground rounded-full">
          <Play className="h-3.5 w-3.5 fill-current" />
        </span>
      ) : null}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent p-5 pt-16">
        <p className="font-label text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-white/70">
          {item.meta}
        </p>
        <h3 className="mt-2 font-sans text-[0.98rem] font-semibold leading-snug text-white">{item.title}</h3>
      </div>
    </MagLink>
  );
}

export type MagFeature = {
  image: string;
  alt: string;
  kicker: string;
  title: string;
  body: string;
  href: MagHref;
  reverse?: boolean;
};

/** 50/50 editorial rows — image and serif statement, no card chrome. */
export function FeaturedRows({ kicker, rows }: { kicker: string; rows: MagFeature[] }) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20">
        <p className="text-center font-label text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
          {kicker}
        </p>
        <div className="mt-12 space-y-16">
          {rows.map((row) => (
            <article key={row.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <figure className={`overflow-hidden ${row.reverse ? "lg:order-2" : ""}`}>
                <img loading="lazy" decoding="async"
                  src={row.image}
                  alt={row.alt}
                  className="no-reveal h-[22rem] w-full object-cover object-[50%_0%] sm:h-[28rem]"
                />
              </figure>
              <div className={row.reverse ? "lg:order-1" : ""}>
                <h3 className="font-display text-3xl leading-tight sm:text-4xl">
                  {row.title}
                  <span className="ml-2 text-burgundy" aria-hidden>
                    ›
                  </span>
                </h3>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
                  {row.body}
                </p>
                <div className="mt-7">
                  <TextLink href={row.href} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Dark institutional band — serif statement, body, burgundy action. */
export function HowWeWorkBand({
  title,
  body,
  href,
  image,
  imageAlt,
}: {
  title: string;
  body: string;
  href: MagHref;
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="how-we-work-band">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-8 sm:py-12">
        <div className="surface-ink grid lg:grid-cols-12">
          <figure className="relative min-h-[14rem] lg:col-span-4">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="no-reveal absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent lg:bg-gradient-to-l"
              aria-hidden
            />
          </figure>
          <div className="grid gap-10 px-8 py-14 sm:px-14 sm:py-16 lg:col-span-8 lg:grid-cols-2 lg:items-end">
            <h2 className="font-display text-3xl leading-tight text-ink-foreground sm:text-4xl">
              {title}
            </h2>
            <div>
              <p className="text-base leading-relaxed text-ink-muted">{body}</p>
              <div className="mt-8 flex justify-end">
                <MagButton href={href} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export type MagHelp = {
  image: string;
  alt: string;
  title: string;
  body: string;
  href: MagHref;
};

/** Dark monument with three image-led capability columns. */
export function HelpClients({
  kicker,
  title,
  items,
}: {
  kicker: string;
  title: string;
  items: MagHelp[];
}) {
  return (
    <section className="surface-ink">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="text-center eyebrow-invert">{kicker}</p>
        <h2 className="mx-auto mt-5 max-w-4xl text-center font-display text-3xl leading-tight text-ink-foreground sm:text-5xl">
          {title}
        </h2>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <MagLink key={item.title} href={item.href} className="group relative block min-h-[20rem] overflow-hidden rounded-xl">
              <img loading="lazy" decoding="async"
                src={item.image}
                alt={item.alt}
                className="no-reveal absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" aria-hidden />
              <div className="relative flex h-full min-h-[20rem] flex-col justify-end p-6 pt-16">
                <h3 className="font-display text-xl text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{item.body}</p>
              </div>
            </MagLink>
          ))}
        </div>
      </div>
    </section>
  );
}

export type MagTab = {
  rail: string;
  meta: string;
  title: string;
  body: string;
  image: string;
  alt: string;
};

/** Tabbed executive feature — split white panel + chapter rails. */
export function ExecutiveTabs({ tabs }: { tabs: MagTab[] }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active] ?? tabs[0];
  if (!tab) return null;
  return (
    <section className="surface-ink-gradient">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <div className="grid bg-background lg:grid-cols-2">
          <div className="flex flex-col justify-center px-8 py-12 sm:px-12 sm:py-16">
            <p className="font-label text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
              {tab.meta}
            </p>
            <h3 className="mt-5 font-sans text-2xl font-semibold leading-snug sm:text-3xl">
              {tab.title}
              <span className="ml-1 text-burgundy">›</span>
            </h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{tab.body}</p>
          </div>
          <figure className="relative min-h-[20rem]">
            <img loading="lazy" decoding="async"
              src={tab.image}
              alt={tab.alt}
              className="no-reveal absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-white/80 text-white">
              <Play className="h-5 w-5 fill-current" />
            </span>
          </figure>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tabs.map((t, i) => (
            <button key={t.rail} type="button" onClick={() => setActive(i)} className="text-left">
              <span
                className={`block h-0.5 w-full ${i === active ? "bg-ink-foreground" : "bg-ink-muted/35"}`}
              />
              <span
                className={`mt-4 block text-sm leading-snug ${i === active ? "text-ink-foreground" : "text-ink-muted"}`}
              >
                {t.rail}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Cream pinstripe + large-format photograph hero. */
export function SplitHero({
  title,
  standfirst,
  image,
  alt,
  href,
}: {
  sector?: SectorNav;
  edition?: string;
  kicker?: string;
  title: string;
  standfirst: string;
  image: string;
  alt: string;
  href: MagHref;
}) {
  return (
    <section className="grid lg:grid-cols-2">
      <div className="paper-pinstripe flex flex-col justify-start pl-4 pr-4 min-[380px]:pl-5 min-[380px]:pr-5 lg:pl-[max(2rem,calc((100vw-100rem)/2+2rem))] lg:pr-8 pb-16 pt-10 sm:pt-12 lg:min-h-[88vh] lg:pt-14">
        <h1 className="font-display text-4xl leading-[1.02] sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">{standfirst}</p>
        <div className="mt-10">
          <MagButton href={href} />
        </div>
      </div>
      <figure className="relative min-h-[28rem] lg:min-h-[88vh]">
        <img loading="lazy" decoding="async"
          src={image}
          alt={alt}
          className="no-reveal absolute inset-0 h-full w-full object-cover"
        />
      </figure>
    </section>
  );
}

/** Full-bleed photographic monument. */
export function MonumentHero({
  title,
  standfirst,
  image,
  alt,
}: {
  sector?: SectorNav;
  edition?: string;
  title: string;
  standfirst: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="reveal-media relative min-h-[88vh] overflow-hidden">
      <img loading="lazy" decoding="async"
        src={image}
        alt={alt}
        className="no-reveal absolute inset-0 h-full w-full object-cover"
      />
      <div className="hero-scrim absolute inset-0" aria-hidden />
      <div className="relative mx-auto flex min-h-[88vh] max-w-[100rem] flex-col justify-end px-4 min-[380px]:px-5 lg:px-8 py-16 sm:py-24">
        <h1 className="max-w-4xl font-display text-4xl leading-[1.02] text-white sm:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/88">{standfirst}</p>
      </div>
    </section>
  );
}

/** Type-led report opener with a meta ledger. */
export function TypeHero({
  title,
  standfirst,
  meta,
}: {
  sector?: SectorNav;
  edition?: string;
  kicker?: string;
  title: string;
  standfirst: string;
  meta: [string, string][];
}) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-[100rem] gap-12 px-4 min-[380px]:px-5 lg:px-8 pb-16 pt-10 sm:pb-24 sm:pt-12 lg:grid-cols-12 lg:pt-14">
        <div className="lg:col-span-8">
          <h1 className="font-display text-4xl leading-[1.02] sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <span className="rule-gold mt-8" aria-hidden />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {standfirst}
          </p>
        </div>
        <aside className="flex flex-col justify-end border-t border-border pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <dl className="space-y-6">
            {meta.map(([k, v]) => (
              <div key={k} className="border-b border-border pb-5 last:border-b-0">
                <dt className="font-label text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {k}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

/** Offset colour block behind a large photograph — careers composition. */
export function CareersSplit({
  kicker,
  title,
  body,
  image,
  alt,
  href,
}: {
  kicker: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  href: MagHref;
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="text-center font-label text-[0.62rem] font-semibold uppercase tracking-[0.28em]">
          {kicker}
        </p>
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl leading-tight text-burgundy sm:text-5xl">
              {title}
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">{body}</p>
            <div className="mt-8">
              <MagButton href={href} />
            </div>
          </div>
          <div className="relative">
            <div
              className="absolute -right-4 -top-4 h-24 w-28 bg-burgundy sm:-right-6 sm:-top-6"
              aria-hidden
            />
            <img loading="lazy" decoding="async"
              src={image}
              alt={alt}
              className="no-reveal relative h-[22rem] w-full object-cover sm:h-[28rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Essay / podcast-style banner — large serif, body, action. */
export function EssayBanner({
  title,
  body,
  href,
  image,
  imageAlt,
}: {
  title: string;
  body: string;
  href: MagHref;
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-secondary" data-testid="essay-banner">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-14 sm:py-20">
        <div className="paper-pinstripe grid overflow-hidden rounded-[1.75rem] border border-border lg:grid-cols-12">
          <div className="grid gap-10 px-8 py-14 sm:px-14 lg:col-span-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <span className="inline-flex rounded-full bg-burgundy px-4 py-2 font-label text-[0.62rem] font-bold uppercase tracking-[0.16em] text-burgundy-foreground">The H-Hunters difference</span>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-5xl">
                {title}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-muted-foreground">{body}</p>
              <div className="mt-8 flex justify-end">
                <MagButton href={href} />
              </div>
            </div>
          </div>
          <figure className="relative min-h-[14rem] lg:col-span-4">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-4 top-4 h-[calc(100%-2rem)] w-1.5 rounded-full bg-burgundy" aria-hidden />
          </figure>
        </div>
      </div>
    </section>
  );
}

/** Dark subscribe / close invitation. */
export function SubscribeBand({
  title,
  body,
  href,
}: {
  title: string;
  body: string;
  href: MagHref;
}) {
  return (
    <section className="surface-ink">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-20">
        <h2 className="font-display text-3xl leading-tight text-ink-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="mt-5 text-base leading-relaxed text-ink-muted">{body}</p>
        <div className="mt-8 flex justify-center">
          <MagButton href={href} />
        </div>
      </div>
    </section>
  );
}

export type MagStage = { n: string; title: string; body: string; deliver: string };

/** Numbered industry value chain. */
export function ValueChain({
  kicker,
  title,
  body,
  stages,
  images,
}: {
  kicker: string;
  title: string;
  body: string;
  stages: MagStage[];
  images?: { image: string; alt: string }[];
}) {
  const pics = distinctPics(title, stages.length, images);
  return (
    <section className="bg-background" data-testid="mag-value-chain">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">{body}</p>
        <ol className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
          {stages.map((s, i) => {
            const p = pics[i % pics.length]!;
            return (
              <li key={s.n} className="group bg-background">
                <figure className="relative aspect-[4/3] overflow-hidden">
                  <img decoding="async"
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-burgundy px-3 py-1.5 font-display text-sm text-white rounded-full">
                    {s.n}
                  </span>
                </figure>
                <div className="p-6">
                  <h3 className="font-display text-lg">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  <p className="mt-5 border-t border-border pt-4 font-label text-[0.58rem] uppercase tracking-[0.16em] text-burgundy">
                    {s.deliver}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Editorial indicator ledger. */
export function DataLedger({
  kicker,
  title,
  rows,
  image,
  imageAlt,
}: {
  kicker: string;
  title: string;
  rows: { indicator: string; reading: string; implication: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-secondary" data-testid="data-ledger">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-gold">{kicker}</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
          </div>
          <figure className="relative aspect-[21/9] overflow-hidden lg:col-span-5">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 bg-burgundy px-4 py-2 font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white rounded-full">
              {rows.length} indicators
            </span>
          </figure>
        </div>
        <dl className="mt-12 border-t-2 border-foreground">
          {rows.map((r, i) => (
            <div key={r.indicator} className="grid gap-3 border-b border-border py-7 md:grid-cols-[4rem_1fr_1.4fr] md:gap-8">
              <dt className="font-display text-3xl leading-none text-burgundy"><KitMark /></dt>
              <dd>
                <p className="font-display text-xl">{r.indicator}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.reading}</p>
              </dd>
              <dd className="bg-background p-5 text-sm leading-relaxed md:border-l-4 md:border-burgundy">
                <span className="mb-1 block font-label text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Implication for the brief
                </span>
                {r.implication}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Capability matrix. */
export function ArchMatrix({
  kicker,
  title,
  columns,
  rows,
  image,
  imageAlt,
}: {
  kicker: string;
  title: string;
  columns: string[];
  rows: { fn: string; cells: string[] }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="arch-matrix">
      <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
        <figure className="relative min-h-[16rem] lg:col-span-3">
          <img decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-burgundy/80 to-transparent"
            aria-hidden
          />
          <figcaption className="absolute bottom-8 left-6 right-6">
            <span className="font-display text-6xl leading-none text-white">
              {String(rows.length).padStart(2, "0")}
            </span>
            <p className="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-white/80">
              {rows.length === 1 ? "function" : "functions"} mapped
            </p>
          </figcaption>
        </figure>
        <div className="px-5 py-16 sm:py-24 lg:col-span-9 lg:pl-12">
          <p className="eyebrow-gold">{kicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-t-2 border-foreground text-left">
              <thead>
                <tr className="font-label text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground">
                  <th className="py-4 pr-4 font-semibold">Function</th>
                  {columns.map((c) => (
                    <th key={c} className="py-4 pr-4 font-semibold">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr
                    key={r.fn}
                    className={`border-t border-border align-top ${i % 2 === 1 ? "bg-secondary/60" : ""}`}
                  >
                    <td className="py-5 pr-4 font-display text-lg">{r.fn}</td>
                    {r.cells.map((cell, j) => (
                      <td
                        key={`${r.fn}-${j}`}
                        className="py-5 pr-4 text-sm leading-relaxed text-muted-foreground"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Numbered analytical timeline. */
export function MandateTimeline({
  kicker,
  title,
  steps,
  images,
}: {
  kicker: string;
  title: string;
  steps: { n: string; title: string; body: string }[];
  images?: { image: string; alt: string }[];
}) {
  const pics = distinctPics(title, steps.length, images);
  return (
    <section className="surface-ink" data-testid="mandate-timeline">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
        <p className="eyebrow-invert">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl text-white sm:text-5xl">{title}</h2>
        <ol className="relative mt-16 space-y-14 before:absolute before:bottom-0 before:left-5 before:top-0 before:w-px before:bg-white/25 md:before:left-1/2">
          {steps.map((s, i) => {
            const p = pics[i % pics.length]!;
            return (
              <li key={s.n} className="relative grid items-center gap-6 pl-14 md:grid-cols-2 md:gap-16 md:pl-0">
                <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-burgundy font-display text-sm text-white md:left-1/2 md:-translate-x-1/2">
                  {s.n}
                </span>
                <div className={i % 2 ? "md:order-2 md:pl-12" : "md:pr-12 md:text-right"}>
                  <h3 className="font-display text-2xl text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{s.body}</p>
                </div>
                <figure className={`relative aspect-[16/9] overflow-hidden ${i % 2 ? "md:order-1 md:pr-12" : "md:pl-12"}`}>
                  <img decoding="async" src={p.image} alt={p.alt} loading="lazy" className="no-reveal absolute inset-0 h-full w-full object-cover" />
                </figure>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Comparison framework. */
export function CompareFrame({
  kicker,
  title,
  left,
  right,
}: {
  kicker: string;
  title: string;
  left: { heading: string; points: string[] };
  right: { heading: string; points: string[] };
}) {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-12 grid lg:grid-cols-2">
          {[left, right].map((col, i) => (
            <article
              key={col.heading}
              className={`border-t border-border py-10 ${i === 1 ? "lg:border-l lg:border-t-0 lg:pl-12" : "lg:pr-12"}`}
            >
              <p className="font-display text-sm text-burgundy"><KitMark /></p>
              <h3 className="mt-3 font-display text-2xl">{col.heading}</h3>
              <ul className="mt-6 space-y-3">
                {col.points.map((p) => (
                  <li
                    key={p}
                    className="border-l-2 border-burgundy/40 pl-4 text-sm leading-relaxed text-muted-foreground"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export type MagOutlook = {
  image: string;
  alt: string;
  type: string;
  title: string;
  body: string;
  href: MagHref;
};

/** institutional image-over-copy insight columns. */
export function OutlookGrid({
  kicker,
  title,
  items,
}: {
  kicker: string;
  title: string;
  items: MagOutlook[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {items[0] ? (
            <MagLink href={items[0].href} className="group relative block overflow-hidden rounded-xl lg:col-span-7">
              <div className="relative aspect-[16/10] min-h-[22rem] overflow-hidden">
                <img loading="lazy" decoding="async" src={items[0].image} alt={items[0].alt} className="no-reveal absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 p-6 pt-20 sm:p-8">
                  <span className="inline-block rounded bg-burgundy px-3 py-1 font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white">
                    {items[0].type}
                  </span>
                  <h3 className="mt-3 font-display text-2xl leading-snug text-white sm:text-3xl">
                    {items[0].title}
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-white/75">{items[0].body}</p>
                </div>
              </div>
            </MagLink>
          ) : null}
          <ul className="divide-y divide-border border-y border-border lg:col-span-5 lg:self-start">
            {items.slice(1).map((item) => (
              <li key={item.title}>
                <MagLink href={item.href} className="group grid grid-cols-[6.5rem_1fr] gap-5 py-6">
                  <img loading="lazy" decoding="async" src={item.image} alt={item.alt} className="no-reveal aspect-square w-full object-cover" />
                  <div>
                    <p className="font-label text-[0.58rem] uppercase tracking-[0.2em] text-burgundy">{item.type}</p>
                    <h3 className="mt-1 font-sans text-base font-semibold leading-snug">
                      {item.title}
                      <span className="ml-1 text-burgundy">›</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                </MagLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function PhotoPlate({
  image,
  alt,
  kicker,
  caption,
}: {
  image: string;
  alt: string;
  kicker: string;
  caption: string;
}) {
  return (
    <figure className="relative overflow-hidden">
      <img loading="lazy" decoding="async" src={image} alt={alt} className="no-reveal h-[28rem] w-full object-cover sm:h-[36rem]" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden />
      <figcaption className="absolute inset-x-0 bottom-0 mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 pb-8 pt-20">
        <p className="font-label text-[0.58rem] uppercase tracking-[0.18em] text-burgundy-bright">
          {kicker}
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/90">{caption}</p>
      </figcaption>
    </figure>
  );
}

export function CloseBand({
  title,
  body,
  primary,
  secondary,
  tone = "ink",
  image,
  imageAlt,
}: {
  title: string;
  body: string;
  primary: MagHref;
  secondary: MagHref;
  tone?: "ink" | "paper";
  image?: string;
  imageAlt?: string;
}) {
  const ink = tone === "ink";
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className={ink ? "surface-ink" : "bg-secondary"} data-testid="close-band">
      <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
        <figure className="relative min-h-[16rem] lg:col-span-5">
          <img decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className={`${ink ? "no-reveal " : ""}absolute inset-0 h-full w-full object-cover`}
          />
          <div
            className={`absolute inset-0 ${ink ? "bg-gradient-to-t from-ink via-transparent to-transparent lg:bg-gradient-to-r" : "bg-burgundy/20 mix-blend-multiply"}`}
            aria-hidden
          />
        </figure>
        <div className="px-5 py-16 sm:py-24 lg:col-span-7 lg:pl-14">
          <h2
            className={`max-w-3xl font-display text-3xl sm:text-5xl ${ink ? "text-ink-foreground" : ""}`}
          >
            {title}
          </h2>
          <p
            className={`mt-5 max-w-xl text-base leading-relaxed ${ink ? "text-ink-muted" : "text-muted-foreground"}`}
          >
            {body}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <MagButton href={primary} tone="burgundy" />
            <TextLink href={secondary} invert={ink} />
          </div>
        </div>
      </div>
    </section>
  );
}
