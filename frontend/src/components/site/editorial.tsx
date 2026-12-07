import { KitMark } from "@/components/site/editorial-kit";
import { Link } from "@tanstack/react-router";
import { capabilities, type Capability } from "@/lib/capabilities";
import { BurgundyWaves } from "./firm-chrome";
import { pickPic, resolvePic } from "./pool";
import { CapabilityAtelier } from "./compositions";

/**
 * institutional editorial modules used to deepen pages without repeating
 * the same card grid. Typography, thin rules, numbered markers, two-column
 * argument, captions and restrained CTAs — not rounded SaaS chrome.
 */

export function PerspectiveSplit({
  kicker = "Our perspective",
  title,
  body,
  helpKicker = "How we help",
  help,
  flip = false,
  image,
  imageAlt,
}: {
  kicker?: string;
  title: string;
  body: string;
  helpKicker?: string;
  help: { n: string; title: string; body: string }[];
  flip?: boolean;
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="perspective-split">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-20 sm:py-28">
        <div
          className={`grid gap-16 lg:grid-cols-12 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}
        >
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow-gold">{kicker}</p>
              <h2 className="mt-5 font-display text-3xl leading-[1.08] sm:text-4xl">{title}</h2>
              <span className="rule-gold mt-7" aria-hidden />
              <p className="mt-7 text-lg leading-relaxed text-muted-foreground">{body}</p>
              <figure className="relative mt-10 aspect-[16/10] overflow-hidden">
                <img decoding="async"
                  src={pic.image}
                  alt={pic.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute -bottom-3 left-8 h-6 w-32 bg-burgundy" aria-hidden />
              </figure>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow-gold">{helpKicker}</p>
            <ol className="mt-8">
              {help.map((h, i) => (
                <li
                  key={h.n}
                  className={`grid grid-cols-[4rem_1fr] gap-6 border-t border-border py-7 last:border-b ${i % 2 === 1 ? "bg-secondary/60 px-4" : ""}`}
                >
                  <span className="font-display text-3xl leading-none text-burgundy">{h.n}</span>
                  <div>
                    <h3 className="font-display text-xl">{h.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function InsightIndex({
  eyebrow = "Key insights",
  title,
  items,
  invert = false,
}: {
  eyebrow?: string;
  title: string;
  items: { kicker: string; title: string; body: string }[];
  invert?: boolean;
}) {
  return (
    <section className={invert ? "surface-ink" : "bg-secondary"}>
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-20 sm:py-28">
        <p className={invert ? "eyebrow-invert" : "eyebrow-gold"}>{eyebrow}</p>
        <h2
          className={`mt-4 max-w-3xl font-display text-3xl leading-[1.08] sm:text-4xl ${
            invert ? "text-ink-foreground" : ""
          }`}
        >
          {title}
        </h2>
        <span className="rule-gold mt-7" aria-hidden />
        <ol className="mt-14 grid gap-px bg-border sm:grid-cols-2">
          {items.map((item, i) => (
            <li key={item.title} className={`rounded-[1.25rem] ${invert ? "bg-ink p-8" : "bg-card p-8"}`}>
              <div className="flex items-baseline justify-between gap-4">
                <p className={invert ? "eyebrow-invert" : "eyebrow-gold"}>{item.kicker}</p>
                <span
                  className={`font-display text-sm ${invert ? "text-ink-muted" : "text-burgundy"}`}
                >
                  <KitMark />
                </span>
              </div>
              <h3
                className={`mt-5 font-display text-xl font-semibold ${invert ? "text-ink-foreground" : ""}`}
              >
                {item.title}
              </h3>
              <p
                className={`mt-3 text-sm leading-relaxed ${invert ? "text-ink-muted" : "text-muted-foreground"}`}
              >
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function TwoColEditorial({
  kicker,
  title,
  left,
  right,
  caption,
  image,
  imageAlt,
}: {
  kicker: string;
  title: string;
  left: string;
  right: string;
  caption?: string;
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="two-col-editorial">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-gold">{kicker}</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.08] sm:text-5xl">
              {title}
            </h2>
            <span className="rule-gold mt-7" aria-hidden />
          </div>
          <figure className="relative aspect-[16/9] overflow-hidden lg:col-span-5">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
        </div>
        <div className="mt-12 grid gap-12 border-t border-border pt-12 lg:grid-cols-2">
          <p className="text-lg leading-relaxed text-muted-foreground first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-burgundy">
            {left}
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground lg:border-l lg:border-border lg:pl-12">
            {right}
          </p>
        </div>
        {caption ? (
          <p className="mt-10 text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
            {caption}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export function CaptionFigure({
  image,
  alt,
  kicker,
  caption,
  credit,
  tall = false,
}: {
  image: string;
  alt: string;
  kicker?: string;
  caption: string;
  credit?: string;
  tall?: boolean;
}) {
  return (
    <figure className="relative mx-auto max-w-[100rem] overflow-hidden px-5 lg:px-8 py-10 sm:py-16">
      {kicker ? <p className="eyebrow-gold mb-4">{kicker}</p> : null}
      <div className="relative overflow-hidden">
        <img decoding="async"
          src={image}
          alt={alt}
          loading="lazy"
          className={`w-full object-cover ${tall ? "h-[72vh] min-h-[420px]" : "h-[480px]"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" aria-hidden />
        <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-baseline justify-between gap-3 p-6 pt-20 sm:p-8">
          <span className="max-w-2xl text-sm leading-relaxed text-white/90">{caption}</span>
          {credit ? (
            <span className="text-[0.62rem] uppercase tracking-[0.24em] text-white/60">
              {credit}
            </span>
          ) : null}
        </figcaption>
      </div>
    </figure>
  );
}

export function ImageLedPanel({
  image,
  alt,
  kicker,
  title,
  body,
  points,
  flip = false,
}: {
  image: string;
  alt: string;
  kicker: string;
  title: string;
  body: string;
  points?: string[];
  flip?: boolean;
}) {
  return (
    <section className="border-y border-border">
      <div className={`grid lg:grid-cols-12 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="reveal-media relative min-h-[360px] overflow-hidden lg:col-span-7 lg:min-h-[640px]">
          <img loading="lazy" decoding="async" src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center bg-secondary px-6 py-16 sm:px-10 lg:col-span-5 lg:px-14 lg:py-14 sm:py-16 rounded-[1.25rem]">
          <p className="eyebrow-gold">{kicker}</p>
          <h2 className="mt-5 font-display text-3xl leading-[1.08] sm:text-4xl">{title}</h2>
          <span className="rule-gold mt-7" aria-hidden />
          <p className="mt-7 leading-relaxed text-muted-foreground">{body}</p>
          {points && points.length > 0 ? (
            <ul className="mt-8 space-y-3">
              {points.map((p) => (
                <li
                  key={p}
                  className="border-l border-burgundy pl-4 text-sm leading-relaxed text-muted-foreground"
                >
                  {p}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function ServiceMatrix({
  eyebrow = "What we do",
  title,
  items,
  image,
  imageAlt,
}: {
  eyebrow?: string;
  title: string;
  items: { label: string; body: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="relative overflow-hidden bg-background" data-testid="service-matrix">
      <BurgundyWaves tone="light" density={8} className="opacity-30" />
      <div className="relative mx-auto max-w-[100rem] px-5 lg:px-8 py-20 sm:py-28">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{title}</h2>
        <span className="rule-gold mt-7" aria-hidden />
        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <figure className="relative aspect-[3/4] overflow-hidden lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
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
            <figcaption className="absolute bottom-6 left-6 font-display text-6xl leading-none text-white">
              {String(items.length).padStart(2, "0")}
            </figcaption>
          </figure>
          <ol className="lg:col-span-8">
            {items.map((it, i) => (
              <li
                key={it.label}
                className="grid gap-4 border-t border-border py-8 last:border-b sm:grid-cols-[4.5rem_16rem_1fr] sm:items-baseline"
              >
                <span className="font-display text-2xl text-burgundy">
                  <KitMark />
                </span>
                <h3 className="font-display text-xl">{it.label}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{it.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function PullStatement({
  kicker = "Strategic statement",
  text,
  attrib,
  image,
  imageAlt,
}: {
  kicker?: string;
  text: string;
  attrib?: string;
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(text, image, imageAlt);
  return (
    <section className="bg-secondary" data-testid="pull-statement">
      <div className="mx-auto grid max-w-[100rem] gap-10 px-5 lg:px-8 py-20 sm:py-28 lg:grid-cols-12 lg:items-center">
        <figure className="relative aspect-[1/1] overflow-hidden lg:col-span-4">
          <img decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute bottom-3 left-3 bg-burgundy px-4 py-2 font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white rounded-full">
            {kicker}
          </span>
        </figure>
        <blockquote className="lg:col-span-8 lg:pl-8">
          <p className="font-display text-3xl leading-[1.15] sm:text-5xl">
            <span className="mr-2 text-burgundy">“</span>
            {text}
          </p>
          {attrib ? (
            <footer className="mt-8 border-l-2 border-burgundy pl-4 text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
              {attrib}
            </footer>
          ) : null}
        </blockquote>
      </div>
    </section>
  );
}

export function RelatedLedger({
  eyebrow = "Related insights",
  title,
  items,
}: {
  eyebrow?: string;
  title: string;
  items: {
    href: string;
    params?: Record<string, string>;
    kicker: string;
    title: string;
    body: string;
  }[];
}) {
  if (items.length === 0) return null;
  return (
    <section className="border-t border-border bg-background">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-16 sm:py-20">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 font-display text-2xl sm:text-3xl">{title}</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <ol className="mt-10 divide-y divide-border border-y border-border">
          {items.map((item, i) => (
            <li key={item.href + item.title}>
              <Link
                to={item.href}
                {...(item.params ? { params: item.params } : {})}
                resetScroll
                className="grid grid-cols-[3rem_1fr] gap-6 py-7 transition-colors hover:bg-secondary/60 sm:grid-cols-[4rem_12rem_1fr]"
              >
                <span className="font-display text-sm text-burgundy">
                  <KitMark />
                </span>
                <p className="text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
                  {item.kicker}
                </p>
                <div>
                  <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function DataStrip({
  kicker,
  items,
}: {
  kicker?: string;
  items: { value: string; label: string; note?: string }[];
}) {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-16 sm:py-20">
        {kicker ? <p className="eyebrow-gold mb-10">{kicker}</p> : null}
        <dl className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s) => (
            <div key={s.label} className="bg-background px-6 py-10 rounded-[1.25rem]">
              <dt className="font-display text-4xl leading-none">{s.value}</dt>
              <dd className="mt-3 text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
                {s.label}
              </dd>
              {s.note ? (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.note}</p>
              ) : null}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function CaseVignette({
  kicker = "Market perspective",
  title,
  body,
  image,
  alt,
  facts,
  flip = false,
}: {
  kicker?: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  facts: { label: string; value: string }[];
  flip?: boolean;
}) {
  return (
    <section className="mx-auto max-w-[100rem] px-5 lg:px-8 py-20 sm:py-28">
      <div
        className={`grid items-center gap-14 lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}
      >
        <div>
          <p className="eyebrow-gold">{kicker}</p>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
          <span className="rule-gold mt-6" aria-hidden />
          <p className="mt-6 leading-relaxed text-muted-foreground">{body}</p>
          <dl className="mt-10 grid grid-cols-2 gap-8 border-t border-border pt-8">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
                  {f.label}
                </dt>
                <dd className="mt-2 font-display text-xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="group relative min-h-[28rem] overflow-hidden rounded-2xl">
          <img decoding="async" src={image} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" aria-hidden />
          <figcaption className="absolute inset-x-0 bottom-0 p-5">
            <span className="inline-block rounded bg-burgundy px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white">{alt}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/** Derive editorial modules from a capability so every page gains depth without duplicate copy files. */
export function capabilityHelp(cap: Capability) {
  return cap.offer.slice(0, 5).map((o, i) => ({
    n: String(i + 1).padStart(2, "0"),
    title: o.title,
    body: o.body,
  }));
}

export function capabilityInsights(cap: Capability) {
  return cap.offer.slice(0, 4).map((o) => ({
    kicker: cap.pillar,
    title: o.title,
    body: o.body,
  }));
}

/**
 * Extra institutional depth for any capability — used both by CapabilityPage
 * (layout-specific composition) and by the older bespoke capability routes.
 * Sequence is hashed by slug so no two capabilities share a visual rhythm.
 */
export function CapabilityDepthBySlug({ slug }: { slug: string; variant?: number }) {
  const cap = capabilities.find((c) => c.slug === slug);
  if (!cap) return null;
  return <CapabilityDepth cap={cap} />;
}

export function CapabilityDepth({ cap }: { cap: Capability; variant?: number }) {
  return <CapabilityAtelier cap={cap} />;
}
