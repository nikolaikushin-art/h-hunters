import { KitMark } from "@/components/site/editorial-kit";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { pickPic, pickPics, resolvePic, distinctPics } from "./pool";

/**
 * Institutional consulting presentation blocks.
 * Each block is reusable; editorial copy, imagery and sequence must stay unique per page.
 */

export function FeaturedInsights({
  eyebrow = "Featured insights",
  title,
  items,
  moreTo,
  moreLabel = "More insights",
}: {
  eyebrow?: string;
  title: string;
  items: {
    kind: string;
    date?: string;
    title: string;
    body: string;
    image: string;
    imageAlt: string;
    to: string;
    params?: Record<string, string>;
  }[];
  moreTo?: string;
  moreLabel?: string;
}) {
  return (
    <section className="bg-muted/25">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow-gold">{eyebrow}</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
          </div>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              {...(item.params ? { params: item.params } : {})}
              className="group relative block overflow-hidden rounded-xl shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/4]">
                <img decoding="async"
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 p-5 pt-20">
                  <span className="inline-block rounded bg-burgundy px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-white">
                    {item.kind}
                  </span>
                  <h3 className="mt-3 font-display text-lg leading-snug text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/75">
                    {item.date ? <em className="not-italic text-white/90">{item.date} — </em> : null}
                    {item.body}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        {moreTo ? (
          <div className="mt-12 flex justify-center">
            <Link
              to={moreTo}
              className="inline-flex min-h-12 items-center border border-burgundy px-8 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-burgundy rounded-full"
            >
              {moreLabel}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function OpportunityCards({
  eyebrow,
  title,
  cards,
}: {
  eyebrow: string;
  title: string;
  cards: {
    title: string;
    body: string;
    image: string;
    imageAlt: string;
    to: string;
    params?: Record<string, string>;
  }[];
}) {
  return (
    <section className="surface-ink-gradient">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-24 sm:py-28">
        <h2 className="mx-auto max-w-4xl text-center font-display text-3xl leading-snug text-ink-foreground sm:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 text-center text-[0.62rem] uppercase tracking-[0.24em] text-ink-muted">
          {eyebrow}
        </p>
        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <Link
              key={card.title}
              to={card.to}
              {...(card.params ? { params: card.params } : {})}
              className="group relative flex min-h-[22rem] flex-col overflow-hidden rounded-xl"
            >
              <img decoding="async"
                src={card.image}
                alt={card.imageAlt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/15" aria-hidden />
              <div className="relative mt-auto flex flex-1 flex-col justify-end p-7 pt-20">
                <span className="mb-2 inline-block w-fit rounded bg-burgundy px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-white">
                  Insight
                </span>
                <h3 className="font-display text-xl font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {card.body}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InsightsSubscribe({
  title = "Subscribe to H-Hunters briefings on the topics you care about.",
}: {
  title?: string;
}) {
  return (
    <section className="surface-ink">
      <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:py-24">
        <h2 className="font-display text-2xl leading-snug text-ink-foreground sm:text-4xl">
          {title}
        </h2>
        <form
          className="mx-auto mt-10 flex max-w-xl flex-col gap-0 sm:flex-row"
          action="mailto:info@h-hunters.com"
          method="get"
        >
          <label className="sr-only" htmlFor="insights-email">
            Email address
          </label>
          <input type="hidden" name="subject" value="H-Hunters insights briefing" />
          <input
            id="insights-email"
            name="body"
            type="email"
            required
            placeholder="Email address"
            className="h-14 flex-1 border-0 bg-white px-5 text-sm text-foreground outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-14 w-full items-center justify-center bg-burgundy px-6 text-burgundy-foreground sm:w-14"
            aria-label="Submit email"
          >
          </button>
        </form>
        <p className="mt-6 text-xs text-ink-muted">
          We use your address only to send the briefing you requested. No fabricated subscriber
          counts.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 border border-white/40 px-6 py-3 text-sm text-ink-foreground hover:border-white rounded-full"
          >
            Speak with a consultant <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/employers"
            className="inline-flex items-center gap-2 border border-white/40 px-6 py-3 text-sm text-ink-foreground hover:border-white rounded-full"
          >
            Submit a brief
          </Link>
        </div>
      </div>
    </section>
  );
}

export function DecisionFramework({
  eyebrow,
  title,
  body,
  columns,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  columns: { heading: string; points: string[] }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-secondary" data-testid="decision-framework">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="eyebrow-gold">{eyebrow}</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
            {body && <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p>}
          </div>
          <figure className="relative aspect-[16/7] overflow-hidden lg:col-span-6">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-burgundy/70 to-transparent"
              aria-hidden
            />
            <figcaption className="absolute bottom-6 left-6 font-display text-2xl text-white">
              {columns.length} decisions · one frame
            </figcaption>
          </figure>
        </div>
        <div className="mt-12 grid gap-px bg-border md:grid-cols-3">
          {columns.map((col, i) => (
            <div
              key={col.heading}
              className={`p-8 ${i === 0 ? "bg-burgundy text-burgundy-foreground" : "bg-background"} rounded-[1.25rem]`}
            >
              <span
                className={`font-display text-4xl leading-none ${i === 0 ? "text-white/80" : "text-burgundy"}`}
              >
                <KitMark />
              </span>
              <h3 className="mt-5 font-display text-xl">{col.heading}</h3>
              <ul
                className={`mt-5 space-y-3 border-t pt-5 ${i === 0 ? "border-white/25" : "border-border"}`}
              >
                {col.points.map((p) => (
                  <li
                    key={p}
                    className={`flex gap-3 text-sm leading-relaxed ${i === 0 ? "text-white/85" : "text-muted-foreground"}`}
                  >
                    <span
                      className={`mt-2 h-px w-4 shrink-0 ${i === 0 ? "bg-white/60" : "bg-burgundy"}`}
                      aria-hidden
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MaturityModel({
  eyebrow,
  title,
  body,
  stages,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  stages: { stage: string; label: string; body: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const cols = stages.slice(0, 4);
  const heights = ["h-14", "h-24", "h-36", "h-48"];
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-secondary" data-testid="maturity-model">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow-gold">{eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">{title}</h2>
            {body && <p className="mt-6 leading-relaxed text-muted-foreground">{body}</p>}
            <figure className="relative mt-10 aspect-[4/5] overflow-hidden">
              <img decoding="async"
                src={pic.image}
                alt={pic.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-burgundy/90 via-transparent to-transparent"
                aria-hidden
              />
              <figcaption className="absolute bottom-6 left-6 right-6 text-[0.62rem] uppercase tracking-[0.2em] text-white">
                Level {String(cols.length).padStart(2, "0")} is where the board stops asking
              </figcaption>
            </figure>
          </div>
          <div className="grid gap-10 border-b-2 border-foreground sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-0 lg:self-end">
            {cols.map((s, i) => (
              <div
                key={s.label}
                className="flex flex-col justify-end lg:border-l lg:border-border lg:px-6 lg:first:border-l-0 lg:first:pl-0"
              >
                <p className="font-display text-3xl text-burgundy">{s.stage}</p>
                <h3 className="mt-3 font-display text-lg">{s.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                <div
                  className={`mt-6 w-full ${heights[i] ?? "h-14"} ${i === cols.length - 1 ? "bg-burgundy" : "bg-burgundy/25"}`}
                  aria-hidden
                />
                <p className="mt-3 text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                  Level <KitMark />
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function OpportunityMatrix({
  eyebrow,
  title,
  body,
  rows,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  rows: { risk: string; opportunity: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="opportunity-matrix">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{title}</h2>
        {body && <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p>}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <figure className="relative min-h-[16rem] overflow-hidden lg:col-span-4">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"
              aria-hidden
            />
            <figcaption className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-4 text-[0.62rem] uppercase tracking-[0.2em] text-white">
              <span className="border-t border-white/60 pt-2">Risk</span>
              <span className="border-t border-burgundy-bright pt-2 text-burgundy-bright">
                Opportunity
              </span>
            </figcaption>
          </figure>
          <div className="lg:col-span-8">
            {rows.map((r, i) => (
              <div
                key={r.risk}
                className="grid gap-3 border-t border-border py-6 last:border-b sm:grid-cols-[3rem_1fr_1fr]"
              >
                <span className="font-display text-xl text-burgundy/40">
                  <KitMark />
                </span>
                <p className="text-sm font-medium text-muted-foreground line-through decoration-burgundy/40">
                  {r.risk}
                </p>
                <p className="border-l-2 border-burgundy pl-4 text-sm leading-relaxed">
                  {r.opportunity}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ValueChain({
  eyebrow,
  title,
  body,
  invert = false,
  links,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  invert?: boolean;
  links: { label: string; body: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section
      className={invert ? "surface-ink-gradient" : "bg-background"}
      data-testid="value-chain"
    >
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className={invert ? "eyebrow-invert" : "eyebrow-gold"}>{eyebrow}</p>
            <h2
              className={`mt-4 max-w-3xl font-display text-3xl sm:text-4xl ${invert ? "text-ink-foreground" : ""}`}
            >
              {title}
            </h2>
            {body && (
              <p
                className={`mt-6 max-w-2xl leading-relaxed ${invert ? "text-ink-muted" : "text-muted-foreground"}`}
              >
                {body}
              </p>
            )}
          </div>
          <figure className="relative aspect-[21/9] overflow-hidden lg:col-span-6 lg:[clip-path:polygon(2rem_0,100%_0,100%_100%,0_100%)]">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className={`${invert ? "no-reveal " : ""}absolute inset-0 h-full w-full object-cover`}
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-burgundy/70 to-transparent"
              aria-hidden
            />
          </figure>
        </div>
        <div className="mt-14 flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
          {links.slice(0, 4).map((l, i) => (
            <div
              key={l.label}
              className={`relative flex-1 border-t-2 border-burgundy px-6 py-8 lg:[clip-path:polygon(0_0,calc(100%-1.25rem)_0,100%_50%,calc(100%-1.25rem)_100%,0_100%,1.25rem_50%)] lg:first:[clip-path:polygon(0_0,calc(100%-1.25rem)_0,100%_50%,calc(100%-1.25rem)_100%,0_100%)] lg:last:[clip-path:polygon(0_0,100%_0,100%_100%,0_100%,1.25rem_50%)] ${
                i === links.slice(0, 4).length - 1
                  ? "bg-burgundy text-white"
                  : invert
                    ? "bg-ink"
                    : "bg-secondary"
              } rounded-[1.25rem]`}
            >
              <p
                className={`font-display text-3xl leading-none ${i === links.slice(0, 4).length - 1 ? "text-white/70" : "text-burgundy"}`}
              >
                <KitMark />
              </p>
              <h3 className={`mt-4 font-display text-lg ${invert ? "text-ink-foreground" : ""}`}>
                {l.label}
              </h3>
              <p
                className={`mt-3 text-sm leading-relaxed ${i === links.slice(0, 4).length - 1 ? "text-white/85" : invert ? "text-ink-muted" : "text-muted-foreground"}`}
              >
                {l.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceJourney({
  eyebrow,
  title,
  body,
  steps,
  images,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  steps: { title: string; body: string }[];
  images?: { image: string; alt: string }[];
}) {
  const four = steps.slice(0, 4);
  const pics = distinctPics(title, 4, images);
  return (
    <section className="surface-ink" data-testid="service-journey">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <p className="eyebrow-invert">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl text-ink-foreground sm:text-5xl">
          {title}
        </h2>
        <span className="rule-gold mt-5" aria-hidden />
        {body ? <p className="mt-6 max-w-2xl leading-relaxed text-ink-muted">{body}</p> : null}
        <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {four.map((s, i) => {
            const p = pics[i % pics.length]!;
            return (
              <li key={s.title} className="group" style={{ marginTop: `${i * 1.25}rem` }}>
                <figure className="relative aspect-[4/5] overflow-hidden">
                  <img decoding="async"
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="no-reveal absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                    aria-hidden
                  />
                  <span className="absolute left-5 top-5 font-display text-5xl text-white">
                    <KitMark />
                  </span>
                  <figcaption className="absolute inset-x-5 bottom-5">
                    <h3 className="font-display text-xl text-white">{s.title}</h3>
                  </figcaption>
                </figure>
                <p className="mt-4 border-l-2 border-burgundy-bright/60 pl-4 text-sm leading-relaxed text-ink-muted">
                  {s.body}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function StrategicQuestions({
  eyebrow,
  title,
  questions,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  questions: { q: string; a: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="strategic-questions">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow-gold">{eyebrow}</p>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl">{title}</h2>
              <span className="rule-gold mt-5" aria-hidden />
              <figure className="relative mt-10 aspect-[4/5] overflow-hidden">
                <img decoding="async"
                  src={pic.image}
                  alt={pic.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute -bottom-6 -right-4 font-display text-[9rem] leading-none text-burgundy/90 sm:-right-8">
                  ?
                </span>
              </figure>
            </div>
          </div>
          <div className="lg:col-span-7">
            {questions.map((item, i) => (
              <div
                key={item.q}
                className="grid gap-4 border-t border-foreground/15 py-9 last:border-b md:grid-cols-[4rem_1fr]"
              >
                <span className="font-display text-3xl leading-none text-burgundy">
                  <KitMark />
                </span>
                <div>
                  <h3 className="font-display text-2xl">{item.q}</h3>
                  <p className="mt-4 border-l-2 border-burgundy/40 pl-5 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function KeyFindings({
  eyebrow,
  title,
  findings,
  invert = false,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  findings: { label: string; body: string }[];
  invert?: boolean;
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section
      className={invert ? "bg-burgundy text-burgundy-foreground" : "bg-background"}
      data-testid="key-findings"
    >
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <p
          className={
            invert
              ? "font-label text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-white/70"
              : "eyebrow-gold"
          }
        >
          {eyebrow}
        </p>
        <h2
          className={`mt-4 max-w-3xl font-display text-3xl sm:text-5xl ${invert ? "text-white" : ""}`}
        >
          {title}
        </h2>
        {!invert ? <span className="rule-gold mt-5" aria-hidden /> : null}
        <div
          className={`mt-14 grid gap-px sm:grid-cols-2 lg:grid-cols-3 ${invert ? "bg-white/20" : "bg-border"}`}
        >
          <figure className="relative min-h-[16rem] overflow-hidden sm:col-span-2 lg:col-span-1 lg:row-span-2">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"
              aria-hidden
            />
            <figcaption className="absolute bottom-6 left-6 right-6">
              <span className="font-display text-6xl leading-none text-white">
                {String(findings.length).padStart(2, "0")}
              </span>
              <p className="mt-2 font-label text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-white/70">
                findings on the file
              </p>
            </figcaption>
          </figure>
          {findings.map((f, i) => (
            <article
              key={f.label}
              className={`px-7 py-8 ${invert ? "bg-burgundy" : "bg-background hover:bg-secondary"} rounded-[1.25rem]`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`font-display text-2xl ${invert ? "text-white/80" : "text-burgundy"}`}
                >
                  <KitMark />
                </span>
                <span
                  className={`h-px flex-1 ${invert ? "bg-white/25" : "bg-border"}`}
                  aria-hidden
                />
              </div>
              <h3 className={`mt-4 font-display text-lg ${invert ? "text-white" : ""}`}>
                {f.label}
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${invert ? "text-white/80" : "text-muted-foreground"}`}
              >
                {f.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OperatingModel({
  eyebrow,
  title,
  body,
  layers,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  layers: { layer: string; owner: string; body: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const a = resolvePic(title, image, imageAlt);
  const b = pickPic(title, 4);
  return (
    <section className="bg-background" data-testid="operating-model">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow-gold">{eyebrow}</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
            <span className="rule-gold mt-5" aria-hidden />
            {body ? (
              <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p>
            ) : null}
            <div className="mt-12 space-y-3">
              {layers.map((l, i) => (
                <div
                  key={l.layer}
                  className={`grid gap-3 border-l-4 px-7 py-7 md:grid-cols-[12rem_1fr] md:gap-6 ${
                    i === 0
                      ? "border-burgundy bg-burgundy text-burgundy-foreground"
                      : "border-burgundy/30 bg-secondary"
                  } rounded-[1.25rem]`}
                  style={{ marginLeft: `${i * 1.25}rem` }}
                >
                  <div>
                    <p className="font-display text-xl leading-tight">{l.owner}</p>
                    <p
                      className={`mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] ${i === 0 ? "text-white/70" : "text-burgundy"}`}
                    >
                      {l.layer}
                    </p>
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${i === 0 ? "text-white/85" : "text-muted-foreground"}`}
                  >
                    {l.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:pt-16">
            <figure className="relative col-span-2 aspect-[16/10] overflow-hidden">
              <img decoding="async"
                src={a.image}
                alt={a.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
            <figure className="relative aspect-square overflow-hidden">
              <img decoding="async"
                src={b.image}
                alt={b.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
            <div className="flex flex-col justify-end border-t-2 border-burgundy pt-4">
              <p className="font-display text-4xl text-burgundy">{layers.length}</p>
              <p className="mt-1 text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                layers of ownership
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ArticleFeature({
  kicker,
  date,
  title,
  body,
  cta,
  to,
  image,
  imageAlt,
  params,
}: {
  kicker: string;
  date?: string;
  title: string;
  body: string;
  cta: string;
  to: string;
  image: string;
  imageAlt: string;
  params?: Record<string, string>;
}) {
  return (
    <section className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20">
      <div className="reveal-media group relative min-h-[28rem] overflow-hidden">
        <img loading="lazy" decoding="async" src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
        <span className="absolute left-5 top-5 z-[2] border border-white/40 px-3 py-1 text-[0.58rem] uppercase tracking-[0.22em] text-white rounded-full">
          {kicker}
        </span>
        <div className="reveal-copy absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-ink via-ink/80 to-transparent p-6 pt-20 sm:p-8 sm:pt-24">
          <div className="max-w-xl">
            {date && (
              <p className="text-[0.62rem] uppercase tracking-[0.22em] text-white/60">
                Article · {date}
              </p>
            )}
            <h2 className="mt-3 font-display text-2xl leading-snug text-white sm:text-3xl">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">{body}</p>
            <Link
              to={to}
              {...(params ? { params } : {})}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-burgundy-foreground"
            >
              {cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
