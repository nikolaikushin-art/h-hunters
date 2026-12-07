import { KitMark } from "@/components/site/editorial-kit";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { pickPic, pickPics, resolvePic, distinctPics } from "./pool";
import { Check } from "lucide-react";
import { GlassTag, glass } from "./editorial-kit";

type Href = { label: string; to: string; params?: Record<string, string> };

function A({
  href,
  className,
  children,
}: {
  href: Href;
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

/**
 * Publication compositions — institutional editorial language for the pages
 * that still read as generic marketing. Each block is a different composition
 * so neighbouring pages do not share a rhythm.
 */

/** Asymmetric magazine folio: one monumental plate, two supporting captions. */
export function MagazineSpread({
  kicker,
  title,
  body,
  hero,
  side,
}: {
  kicker: string;
  title: string;
  body?: string;
  hero: { image: string; alt: string; caption: string };
  side: { image: string; alt: string; caption: string; note?: string }[];
}) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-[88rem] px-5 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-gold">{kicker}</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.06] sm:text-5xl">
              {title}
            </h2>
            {body ? (
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                {body}
              </p>
            ) : null}
          </div>
          <p className="hidden text-sm leading-relaxed text-muted-foreground lg:col-span-5 lg:block">
            Photography of the work itself — rooms, desks and thresholds — not a catalogue of stock
            metaphors.
          </p>
        </div>
        <div className="mt-12 grid gap-3 lg:grid-cols-12">
          <figure className="group relative min-h-[22rem] overflow-hidden rounded-2xl lg:col-span-8 sm:min-h-[34rem]">
            <img loading="lazy" decoding="async"
              src={hero.image}
              alt={hero.alt}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <span className="inline-block rounded bg-burgundy px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white">Feature</span>
              <span className="mt-3 block max-w-lg font-display text-xl leading-snug text-white sm:text-2xl">{hero.caption}</span>
            </figcaption>
          </figure>
          <div className="grid gap-3 lg:col-span-4">
            {side.slice(0, 2).map((p) => (
              <figure key={p.caption} className="group relative min-h-[11rem] overflow-hidden rounded-2xl sm:min-h-[13rem]">
                <img loading="lazy" decoding="async" src={p.image} alt={p.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" aria-hidden />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="block font-display text-base leading-snug text-white sm:text-lg">{p.caption}</span>
                  {p.note ? <p className="mt-1.5 text-[12px] leading-relaxed text-white/75">{p.note}</p> : null}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Compact photo band with floating glass indicator chips. */
export function SignalStrip({
  kicker,
  items,
  invert = false,
  image,
  imageAlt,
}: {
  kicker?: string;
  items: { value: string; label: string }[];
  invert?: boolean;
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(items.map((i) => i.label).join(), image, imageAlt);
  void invert;
  return (
    <section className="bg-background" data-testid="signal-strip">
      <div className="mx-auto max-w-[100rem] px-5 py-8 sm:py-10 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink">
          <img
            decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className="no-reveal absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-burgundy/70 via-ink/40 to-transparent"
            aria-hidden
          />
          <div className="relative flex min-h-[13rem] flex-col justify-end gap-4 p-6 sm:p-9">
            {kicker ? (
              <div>
                <GlassTag dark>{kicker}</GlassTag>
              </div>
            ) : null}
            <dl className="flex flex-wrap gap-3">
              {items.map((it) => (
                <div
                  key={it.label}
                  className={`flex items-baseline gap-3 rounded-full px-6 py-3.5 ${glass}`}
                >
                  <dt className="font-display text-2xl text-ink">{it.value}</dt>
                  <dd className="font-label text-[0.64rem] font-bold uppercase tracking-[0.12em] text-ink/75">
                    {it.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Burgundy field with a paper dossier overlapping a photograph. */
export function DossierPlate({
  kicker,
  title,
  body,
  points,
  image,
  alt,
  href,
  flip = false,
}: {
  kicker: string;
  title: string;
  body: string;
  points?: string[];
  image: string;
  alt: string;
  href?: Href;
  flip?: boolean;
}) {
  return (
    <section className="bg-burgundy text-burgundy-foreground">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-12 sm:py-16">
        <div
          className={`grid items-stretch lg:grid-cols-12 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}
        >
          <div className="flex flex-col justify-center bg-background px-8 py-12 text-foreground sm:px-12 sm:py-16 lg:col-span-5 rounded-[1.25rem]">
            <p className="eyebrow-gold">{kicker}</p>
            <h2 className="mt-5 font-display text-3xl leading-[1.08] sm:text-4xl">{title}</h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">{body}</p>
            {points?.length ? (
              <ul className="mt-8 space-y-3">
                {points.map((p) => (
                  <li
                    key={p}
                    className="border-t border-border pt-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            ) : null}
            {href ? (
              <A
                href={href}
                className="mt-8 inline-flex items-center gap-2 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy"
              >
                {href.label}
              </A>
            ) : null}
          </div>
          <figure className="relative min-h-[22rem] lg:col-span-7">
            <img loading="lazy" decoding="async" src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
          </figure>
        </div>
      </div>
    </section>
  );
}

/** Dark help monument: one wide plate, two stacked chapters — not three equal cards. */
export function HelpCascade({
  kicker,
  title,
  feature,
  chapters,
}: {
  kicker: string;
  title: string;
  feature: { image: string; alt: string; title: string; body: string; href?: Href };
  chapters: { image: string; alt: string; title: string; body: string; href?: Href }[];
}) {
  return (
    <section className="surface-ink">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-12 sm:py-16">
        <p className="eyebrow-invert">{kicker}</p>
        <h2 className="mt-5 max-w-4xl font-display text-3xl leading-tight text-ink-foreground sm:text-5xl">
          {title}
        </h2>
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <article className="group flex flex-col overflow-hidden rounded-[1.5rem] bg-white/5 p-3 ring-1 ring-white/10 lg:col-span-7">
            <div className="relative overflow-hidden rounded-[1.1rem]">
              <img loading="lazy" decoding="async"
                src={feature.image}
                alt={feature.alt}
                className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:h-[28rem]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 font-label text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink">Featured</span>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <h3 className="font-display text-2xl text-ink-foreground sm:text-3xl">{feature.title}</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted">{feature.body}</p>
              {feature.href ? (
                <A
                  href={feature.href}
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 font-label text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-white/85"
                >
                  {feature.href.label} <span aria-hidden>→</span>
                </A>
              ) : null}
            </div>
          </article>
          <div className="grid gap-6 lg:col-span-5">
            {chapters.slice(0, 2).map((c) => (
              <article key={c.title} className="group flex flex-col overflow-hidden rounded-[1.5rem] bg-white/5 p-3 ring-1 ring-white/10 sm:flex-row sm:items-stretch lg:flex-col">
                <div className="relative overflow-hidden rounded-[1.1rem] sm:w-2/5 lg:w-full">
                  <img loading="lazy" decoding="async" src={c.image} alt={c.alt} className="h-44 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] sm:h-full lg:h-44" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-sans text-lg font-semibold text-ink-foreground">{c.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">{c.body}</p>
                  {c.href ? (
                    <A href={c.href} className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 px-4 py-2 font-label text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ink-foreground transition-colors hover:bg-white hover:text-ink">
                      {c.href.label} <span aria-hidden>→</span>
                    </A>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Large typographic field — a single institutional sentence. */
export function TypoRule({
  kicker,
  statement,
  attrib,
  invert = false,
  image,
  imageAlt,
}: {
  kicker: string;
  statement: string;
  attrib?: string;
  invert?: boolean;
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(statement, image, imageAlt);
  return (
    <section className="relative overflow-hidden text-white" data-testid="typo-rule">
      <img decoding="async"
        src={pic.image}
        alt={pic.alt}
        loading="lazy"
        className="no-reveal absolute inset-0 h-full w-full object-cover"
      />
      <div
        className={`absolute inset-0 ${invert ? "bg-[oklch(0.14_0.02_16/0.82)]" : "bg-[oklch(0.27_0.095_14/0.86)]"}`}
        aria-hidden
      />
      <div className="relative mx-auto max-w-5xl px-5 py-14 sm:py-16 sm:py-32">
        <p className="font-label text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-white/70">
          {kicker}
        </p>
        <p className="mt-8 font-display text-3xl leading-[1.12] sm:text-5xl">
          <span className="mr-3 font-display text-6xl leading-none text-white/50">“</span>
          {statement}
        </p>
        <span className="mt-10 block h-0.5 w-14 bg-white/70" aria-hidden />
        {attrib ? <p className="mt-6 text-sm text-white/70">{attrib}</p> : null}
      </div>
    </section>
  );
}

/** FAQ as a numbered research register — not stacked white cards. */
export function AskRegister({
  kicker = "Answered by a partner",
  title,
  items,
  invert = false,
  image,
  imageAlt,
}: {
  kicker?: string;
  title: string;
  items: { q: string; a: string }[];
  invert?: boolean;
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className={invert ? "surface-ink" : "bg-background"} data-testid="ask-register">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-12 sm:py-16">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className={invert ? "eyebrow-invert" : "eyebrow-gold"}>{kicker}</p>
            <h2
              className={`mt-4 font-display text-3xl leading-tight sm:text-5xl ${invert ? "text-ink-foreground" : ""}`}
            >
              {title}
            </h2>
          </div>
          <p className={`font-display text-7xl leading-none lg:col-span-4 lg:text-right ${invert ? "text-burgundy-bright" : "text-burgundy"}`}>
            {String(items.length).padStart(2, "0")}
            <span className={`mt-2 block font-label text-[0.6rem] font-semibold uppercase tracking-[0.22em] ${invert ? "text-ink-muted" : "text-muted-foreground"}`}>
              questions answered
            </span>
          </p>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map((f, i) => (
            <li
              key={f.q}
              className={`border-t-2 p-1 pt-6 ${invert ? "border-burgundy-bright" : "border-burgundy"}`}
            >
              <span className={`font-label text-[0.6rem] font-semibold uppercase tracking-[0.22em] ${invert ? "text-burgundy-bright" : "text-burgundy"}`}>
                Q<KitMark />
              </span>
              <h3 className={`mt-3 font-display text-xl ${invert ? "text-ink-foreground" : ""}`}>{f.q}</h3>
              <p className={`mt-3 text-sm leading-relaxed ${invert ? "text-ink-muted" : "text-muted-foreground"}`}>{f.a}</p>
            </li>
          ))}
        </ol>
        <figure className="relative mt-14 aspect-[21/6] overflow-hidden">
          <img decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className={`${invert ? "no-reveal " : ""}absolute inset-0 h-full w-full object-cover`}
          />
        </figure>
      </div>
    </section>
  );
}

/** Outcomes — photo-led rounded panel, then glass-edged outcome cards. */
export function OutcomeSpine({
  kicker,
  title,
  body,
  items,
  image,
  alt,
}: {
  kicker: string;
  title: string;
  body?: string;
  items: string[];
  image: string;
  alt: string;
}) {
  return (
    <section className="bg-[oklch(0.955_0.02_14)]" data-testid="outcome-spine">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink">
          <img
            loading="lazy"
            decoding="async"
            src={image}
            alt={alt}
            className="no-reveal absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-burgundy/85 via-ink/35 to-transparent" aria-hidden />
          <div className="relative flex min-h-[22rem] flex-col justify-end p-8 sm:min-h-[26rem] sm:p-12">
            <div>
              <GlassTag dark>{kicker}</GlassTag>
            </div>
            <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.08] text-white sm:text-5xl">
              {title}
            </h2>
            {body ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{body}</p> : null}
          </div>
        </div>
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-4 rounded-3xl bg-white/75 p-6 shadow-[0_8px_32px_-16px_rgba(40,10,20,0.3)] backdrop-blur"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-burgundy text-white">
                <Check className="h-4 w-4" aria-hidden />
              </span>
              <p className="font-display text-xl leading-snug text-ink">{item}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Light / dark argument pair. */
export function ContrastPair({
  left,
  right,
  image,
  imageAlt,
}: {
  left: { kicker: string; title: string; body?: string; items?: string[] };
  right: { kicker: string; title: string; body?: string; items?: string[] };
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(left.title + right.title, image, imageAlt);
  return (
    <section className="grid lg:grid-cols-12" data-testid="contrast-pair">
      <div className="bg-background px-5 py-16 sm:px-12 sm:py-14 sm:py-16 lg:col-span-4 rounded-[1.25rem]">
        <p className="eyebrow-gold">{left.kicker}</p>
        <h2 className="mt-4 max-w-md font-display text-3xl sm:text-4xl">{left.title}</h2>
        {left.body ? (
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">{left.body}</p>
        ) : null}
        {left.items ? (
          <ul className="mt-8 max-w-md space-y-3">
            {left.items.map((it, i) => (
              <li
                key={it}
                className="grid grid-cols-[2rem_1fr] gap-3 border-t border-border pt-3 text-sm leading-relaxed text-muted-foreground"
              >
                <span className="font-display text-burgundy"><KitMark /></span>
                {it}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <figure className="relative min-h-[18rem] lg:col-span-4">
        <img decoding="async"
          src={pic.image}
          alt={pic.alt}
          loading="lazy"
          className="no-reveal absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute inset-y-0 right-0 w-1 bg-burgundy" aria-hidden />
      </figure>
      <div className="surface-ink px-5 py-16 sm:px-12 sm:py-14 sm:py-16 lg:col-span-4">
        <p className="eyebrow-invert">{right.kicker}</p>
        <h2 className="mt-4 max-w-md font-display text-3xl text-ink-foreground sm:text-4xl">
          {right.title}
        </h2>
        {right.body ? (
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted">{right.body}</p>
        ) : null}
        {right.items ? (
          <ul className="mt-8 max-w-md space-y-3">
            {right.items.map((it, i) => (
              <li
                key={it}
                className="grid grid-cols-[2rem_1fr] gap-3 border-t border-ink-muted/25 pt-3 text-sm leading-relaxed text-ink-muted"
              >
                <span className="font-display text-burgundy-bright">
                  <KitMark />
                </span>
                {it}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

/** Desk / office / contact as an institutional plate. */
export function DeskAtlas({
  kicker,
  title,
  lines,
  meta,
  image,
  alt,
}: {
  kicker: string;
  title: string;
  lines: string[];
  meta: { label: string; value: string }[];
  image: string;
  alt: string;
}) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
        <div className="px-5 py-16 sm:px-10 sm:py-20 lg:col-span-5">
          <p className="eyebrow-gold">{kicker}</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">{title}</h2>
          <address className="mt-8 space-y-1 text-lg not-italic leading-relaxed">
            {lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </address>
          <dl className="mt-10 border-t border-border">
            {meta.map((m) => (
              <div
                key={m.label}
                className="grid grid-cols-[7rem_1fr] gap-4 border-b border-border py-4"
              >
                <dt className="font-label text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">
                  {m.label}
                </dt>
                <dd className="text-sm">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="relative min-h-[20rem] lg:col-span-7">
          <img loading="lazy" decoding="async" src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
        </figure>
      </div>
    </section>
  );
}

/** Tabbed research feature — paper panel + media, rails underneath. */
export function BriefingRails({
  kicker,
  title,
  items,
}: {
  kicker?: string;
  title?: string;
  items: { rail: string; date?: string; title: string; body: string; image: string; alt: string }[];
}) {
  const first = items[0];
  if (!first) return null;
  return (
    <section className="surface-ink">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-12 sm:py-16">
        {kicker || title ? (
          <div className="mb-12">
            {kicker ? <p className="eyebrow-invert">{kicker}</p> : null}
            {title ? (
              <h2 className="mt-4 max-w-3xl font-display text-3xl text-ink-foreground sm:text-4xl">
                {title}
              </h2>
            ) : null}
          </div>
        ) : null}
        <div className="grid bg-background lg:grid-cols-2">
          <div className="flex flex-col justify-center px-8 py-12 sm:px-12 sm:py-16">
            {first.date ? (
              <p className="font-label text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
                {first.date}
              </p>
            ) : null}
            <h3 className="mt-5 font-sans text-2xl font-semibold leading-snug sm:text-3xl">
              {first.title}
              <span className="ml-1 text-burgundy">›</span>
            </h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{first.body}</p>
          </div>
          <figure className="relative min-h-[20rem]">
            <img loading="lazy" decoding="async"
              src={first.image}
              alt={first.alt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
        </div>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <li
              key={it.rail}
              className="border-t pt-4"
              style={{
                borderTopWidth: i === 0 ? 3 : 1,
                borderColor: i === 0 ? "var(--color-burgundy-bright)" : "rgba(255,255,255,0.28)",
              }}
            >
              <p className="font-label text-[0.58rem] uppercase tracking-[0.18em] text-ink-muted">
                {it.rail}
              </p>
              <p className="mt-3 text-sm font-medium leading-snug text-ink-foreground">
                {it.title}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Two-column identity / method panels with a rule, not bordered cards. */
export function TwinLedgers({
  kicker,
  title,
  left,
  right,
  images,
}: {
  kicker: string;
  title: string;
  left: { kicker: string; title: string; items: string[] };
  right: { kicker: string; title: string; items: string[] };
  images?: { image: string; alt: string }[];
}) {
  const pics = distinctPics(title, 2, images);
  return (
    <section className="bg-secondary/30" data-testid="twin-ledgers">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-14 sm:py-20">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl leading-tight sm:text-5xl">{title}</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {[left, right].map((col, c) => {
            const pic = pics[c % pics.length]!;
            const dark = c === 1;
            return (
              <article
                key={col.title}
                className={`overflow-hidden rounded-2xl border ${
                  dark ? "border-burgundy/30 bg-burgundy text-white" : "border-border bg-background"
                }`}
              >
                <figure className="relative aspect-[16/9] overflow-hidden">
                  <img
                    decoding="async"
                    src={pic.image}
                    alt={pic.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className={`absolute inset-0 ${dark ? "bg-burgundy/40" : "bg-ink/20"}`} aria-hidden />
                  <span className="absolute left-3 top-3 bg-burgundy px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white rounded-full">
                    {col.kicker}
                  </span>
                </figure>
                <div className="p-7 sm:p-8">
                  <h3 className={`font-display text-2xl leading-tight ${dark ? "text-white" : ""}`}>
                    {col.title}
                  </h3>
                  <ul className="mt-6 space-y-3">
                    {col.items.map((it, i) => (
                      <li
                        key={it}
                        className={`flex gap-4 rounded-xl p-4 ${
                          dark ? "bg-white/10" : "border border-border bg-secondary/40"
                        }`}
                      >
                        <span
                          className={`font-display text-lg ${
                            dark ? "text-white/80" : "text-burgundy"
                          }`}
                        >
                          <KitMark />
                        </span>
                        <span className={`text-[14px] leading-7 ${dark ? "text-white/90" : "text-muted-foreground"}`}>
                          {it}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Numbered horizon band — now / next / later as a single dark ribbon. */
export function HorizonRibbon({
  kicker,
  title,
  steps,
  images,
}: {
  kicker: string;
  title: string;
  steps: { tag: string; title: string; body: string }[];
  images?: { image: string; alt: string }[];
}) {
  const pics = distinctPics(title, steps.length, images);
  const ratios = ["aspect-[16/9]", "aspect-[4/3]", "aspect-[1/1]"];
  return (
    <section className="surface-ink" data-testid="horizon-ribbon">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-12 sm:py-16">
        <p className="eyebrow-invert">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl text-ink-foreground sm:text-4xl">
          {title}
        </h2>
        <ol className="mt-14 grid gap-8 md:grid-cols-3 md:items-end">
          {steps.map((s, i) => {
            const p = pics[i % pics.length]!;
            return (
              <li key={s.title}>
                <figure className={`relative overflow-hidden ${ratios[i % 3]}`}>
                  <img decoding="async"
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="no-reveal absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 bg-burgundy px-3 py-1.5 font-label text-[0.58rem] uppercase tracking-[0.2em] text-white rounded-full">
                    {s.tag}
                  </span>
                </figure>
                <h3 className="mt-6 border-t border-burgundy-bright/50 pt-5 font-display text-2xl text-ink-foreground">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{s.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Case-study before/after as a single ruled composition. */
export function CaseCompare({
  kicker,
  title,
  cases,
}: {
  kicker: string;
  title: string;
  cases: { place: string; before: string; after: string }[];
}) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-12 sm:py-16">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <div className="mt-14">
          {cases.map((c) => (
            <article
              key={c.place}
              className="grid gap-6 border-t border-border py-10 last:border-b lg:grid-cols-12"
            >
              <p className="font-label text-[0.62rem] uppercase tracking-[0.18em] text-burgundy lg:col-span-3">
                {c.place}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-4">
                <span className="font-semibold text-foreground">Before. </span>
                {c.before}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-5">
                <span className="font-semibold text-foreground">After. </span>
                {c.after}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Heat / maturity as a ruled analytical table, not progress-bar widgets. */
export function MaturityLedger({
  kicker,
  title,
  note,
  rows,
}: {
  kicker: string;
  title: string;
  note?: string;
  rows: { area: string; level: string; reading: string }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-12 sm:py-16">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <div className="mt-12">
          <div className="grid border-b border-foreground pb-3 sm:grid-cols-[16rem_8rem_1fr]">
            <p className="font-label text-[0.58rem] uppercase tracking-[0.2em]">Function</p>
            <p className="font-label text-[0.58rem] uppercase tracking-[0.2em]">Reading</p>
            <p className="hidden font-label text-[0.58rem] uppercase tracking-[0.2em] sm:block">
              What that usually means
            </p>
          </div>
          {rows.map((r) => (
            <article
              key={r.area}
              className="grid gap-2 border-b border-border py-7 sm:grid-cols-[16rem_8rem_1fr] sm:items-baseline"
            >
              <h3 className="font-sans text-base font-semibold">{r.area}</h3>
              <p className="font-label text-[0.62rem] uppercase tracking-[0.16em] text-burgundy">
                {r.level}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">{r.reading}</p>
            </article>
          ))}
        </div>
        {note ? <p className="mt-6 text-xs text-muted-foreground">{note}</p> : null}
      </div>
    </section>
  );
}

/** Capability register — rounded photo plates with glass tags, tinted detail cards. */
export function MandateLedger({
  kicker,
  title,
  body,
  rows,
  images,
}: {
  kicker: string;
  title: string;
  body?: string;
  rows: {
    id?: string;
    title: string;
    what: string;
    when: string;
    included: string;
    timeline: string;
  }[];
  images?: { image: string; alt: string }[];
}) {
  const pics = distinctPics(title, rows.length, images);
  return (
    <section className="bg-background" data-testid="mandate-ledger">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-20 lg:px-8">
        <p className="font-label text-[0.72rem] font-bold uppercase tracking-[0.16em] text-burgundy">{kicker}</p>
        <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.08] text-burgundy sm:text-6xl">{title}</h2>
        {body ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{body}</p>
        ) : null}
        <div className="mt-12 space-y-6">
          {rows.map((r, i) => {
            const p = pics[i % pics.length]!;
            const flip = i % 2 === 1;
            return (
              <article
                key={r.id ?? r.title}
                id={r.id}
                className="scroll-mt-28 grid gap-0 overflow-hidden rounded-[2rem] bg-[oklch(0.955_0.02_14)] lg:grid-cols-12"
              >
                <figure className={`relative min-h-[20rem] lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
                  <img
                    decoding="async"
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="no-reveal absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy/70 via-transparent to-transparent" aria-hidden />
                  <figcaption className={`absolute inset-x-5 bottom-5 rounded-3xl p-5 ${glass}`}>
                    <p className="font-label text-[0.6rem] font-bold uppercase tracking-[0.16em] text-ink/70">
                      Typical timeline
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{r.timeline}</p>
                  </figcaption>
                </figure>
                <div className={`p-7 sm:p-10 lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
                  <h3 className="font-display text-3xl leading-tight text-burgundy sm:text-4xl">{r.title}</h3>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {[
                      ["What it is", r.what],
                      ["When to use it", r.when],
                      ["What is included", r.included],
                    ].map(([k, v], idx) => (
                      <div
                        key={k}
                        className={`rounded-3xl bg-white/80 p-6 ${idx === 2 ? "sm:col-span-2" : ""}`}
                      >
                        <p className="font-label text-[0.62rem] font-bold uppercase tracking-[0.16em] text-burgundy">
                          {k}
                        </p>
                        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/85">{v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Dark photographic essay — a single statement over a full-bleed plate. */
export function InkEssay({
  image,
  alt,
  kicker,
  title,
  body,
}: {
  image: string;
  alt: string;
  kicker: string;
  title: string;
  body: string;
}) {
  return (
    <section className="relative min-h-[28rem] overflow-hidden sm:min-h-[36rem]">
      <img loading="lazy" decoding="async"
        src={image}
        alt={alt}
        className="no-reveal absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/70" aria-hidden />
      <div className="relative mx-auto flex min-h-[28rem] max-w-[100rem] flex-col justify-end px-5 md:px-8 lg:px-10 py-16 sm:min-h-[36rem] sm:py-14 sm:py-16">
        <p className="eyebrow-invert">{kicker}</p>
        <h2 className="mt-5 max-w-3xl font-display text-3xl leading-tight text-ink-foreground sm:text-5xl">
          {title}
        </h2>
        <span className="rule-gold mt-7" aria-hidden />
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted">{body}</p>
      </div>
    </section>
  );
}
