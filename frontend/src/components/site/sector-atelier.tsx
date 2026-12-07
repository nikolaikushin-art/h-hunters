import { KitMark } from "@/components/site/editorial-kit";
import { Link } from "@tanstack/react-router";
import { ButtonLink } from "./ui";
import type { ReactNode } from "react";

export type AtelierLink = {
  label: string;
  to?: string;
  params?: Record<string, string>;
  note?: string;
};

function Anchor({ item, invert = false }: { item: AtelierLink; invert?: boolean }) {
  const tone = invert
    ? "text-ink-foreground/90 hover:text-gold"
    : "text-foreground/90 hover:text-burgundy";
  if (!item.to) {
    return (
      <span className="block border-b border-border/70 py-2.5 last:border-b-0">
        <span className="text-[0.88rem] font-medium">{item.label}</span>
        {item.note ? <span className="mt-0.5 block text-[0.68rem] text-muted-foreground">{item.note}</span> : null}
      </span>
    );
  }
  return (
    <Link
      to={item.to}
      {...(item.params ? { params: item.params } : {})}
      resetScroll
      className={`group/a flex items-baseline justify-between gap-3 border-b border-current/15 py-2.5 last:border-b-0 ${tone}`}
    >
      <span>
        <span className="text-[0.88rem] font-medium">{item.label}</span>
        {item.note ? (
          <span className={`mt-0.5 block text-[0.68rem] font-normal ${invert ? "text-ink-muted" : "text-muted-foreground"}`}>
            {item.note}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

/** Report table of contents — a briefing index, not a card grid. */
export function ChapterToc({
  kicker,
  title,
  chapters,
}: {
  kicker: string;
  title: string;
  chapters: { n: string; label: string; line: string }[];
}) {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto grid max-w-[100rem] gap-10 px-5 md:px-8 lg:px-10 py-14 sm:py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow-gold">{kicker}</p>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl">{title}</h2>
        </div>
        <ol className="lg:col-span-8">
          {chapters.map((c) => (
            <li key={c.n} className="grid grid-cols-[3rem_1fr] gap-6 border-t border-border py-4 last:border-b">
              <span className="font-display text-sm text-burgundy">{c.n}</span>
              <span>
                <span className="font-semibold">{c.label}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{c.line}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Qualitative market indicators — structural, never invented awards. */
export function IndicatorLedger({
  eyebrow,
  title,
  body,
  rows,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  rows: { indicator: string; reading: string; implication: string }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        {body ? <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p> : null}
        <div className="mt-12 overflow-x-auto border-y border-foreground">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-4 pr-6 font-label text-[0.62rem] uppercase tracking-[0.16em]">Indicator</th>
                <th className="py-4 pr-6 font-label text-[0.62rem] uppercase tracking-[0.16em]">How we read it</th>
                <th className="py-4 font-label text-[0.62rem] uppercase tracking-[0.16em]">Implication for talent</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.indicator} className="border-b border-border align-top last:border-b-0">
                  <td className="py-5 pr-6 font-semibold">{r.indicator}</td>
                  <td className="py-5 pr-6 text-muted-foreground">{r.reading}</td>
                  <td className="py-5 text-muted-foreground">{r.implication}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** Research findings as a single-column dossier with oversized numerals. */
export function FindingsColumn({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: { title: string; body: string }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl">{title}</h2>
        <ol className="mt-14">
          {items.map((it, i) => (
            <li key={it.title} className="border-t border-border py-10">
              <p className="font-display text-6xl leading-none text-burgundy/70"><KitMark /></p>
              <h3 className="mt-6 font-display text-2xl">{it.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Capability codex — articles of what we provide, legal-document rhythm. */
export function CapabilityCodex({
  eyebrow,
  title,
  body,
  articles,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  articles: { art: string; title: string; body: string; links: AtelierLink[] }[];
}) {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        {body ? <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p> : null}
        <div className="mt-14 space-y-0 border-t border-foreground">
          {articles.map((a) => (
            <article key={a.art} className="grid gap-6 border-b border-border py-10 lg:grid-cols-12">
              <p className="font-label text-[0.62rem] uppercase tracking-[0.2em] text-burgundy lg:col-span-2">
                Art. {a.art}
              </p>
              <div className="lg:col-span-4">
                <h3 className="font-display text-2xl">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
              </div>
              <ul className="lg:col-span-6">
                {a.links.map((l) => (
                  <li key={l.label}>
                    <Anchor item={l} />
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

/** Two systems compared across a vertical gold rule. */
export function CompareRule({
  eyebrow,
  title,
  left,
  right,
}: {
  eyebrow: string;
  title: string;
  left: { heading: string; points: string[] };
  right: { heading: string; points: string[] };
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-start">
          <div>
            <p className="font-label text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">{left.heading}</p>
            <ul className="mt-6 space-y-4">
              {left.points.map((p) => (
                <li key={p} className="rounded-md border border-border bg-background px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <span className="hidden h-full w-px bg-gold lg:block" aria-hidden />
          <div>
            <p className="font-label text-[0.58rem] uppercase tracking-[0.2em] text-burgundy">{right.heading}</p>
            <ul className="mt-6 space-y-4">
              {right.points.map((p) => (
                <li key={p} className="rounded-md border border-border bg-background px-4 py-3 text-sm leading-relaxed">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** L-bracket editorial feature — image framed by a burgundy rule. */
export function BracketFeature({
  kicker,
  title,
  body,
  image,
  alt,
  cta,
}: {
  kicker: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  cta?: AtelierLink;
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-[100rem] items-center gap-12 px-5 md:px-8 lg:px-10 py-16 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow-gold">{kicker}</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">{body}</p>
          {cta?.to ? (
            <div className="mt-8">
              <ButtonLink to={cta.to} {...(cta.params ? { params: cta.params } : {})} variant="burgundy">
                {cta.label}
              </ButtonLink>
            </div>
          ) : null}
        </div>
        <div className="relative lg:col-span-7">
          <span className="absolute -right-3 -top-3 z-10 hidden h-16 w-16 border-r-8 border-t-8 border-burgundy lg:block" aria-hidden />
          <img decoding="async" src={image} alt={alt} loading="lazy" className="h-[22rem] w-full object-cover sm:h-[28rem]" />
        </div>
      </div>
    </section>
  );
}

/** Featured perspective + chapter rails — research series, not a card carousel. */
export function PerspectiveSeries({
  date,
  title,
  body,
  image,
  alt,
  chapters,
}: {
  date: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  chapters: { title: string; active?: boolean }[];
}) {
  return (
    <section className="surface-ink">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <div className="grid bg-background lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10">
            <p className="font-label text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">{date}</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">{title}</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{body}</p>
          </div>
          <div className="relative min-h-[18rem]">
            <img loading="lazy" decoding="async" src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {chapters.map((c) => (
            <li key={c.title}>
              <span className={`block h-0.5 w-full ${c.active ? "bg-gold" : "bg-ink-muted/30"}`} aria-hidden />
              <p className="mt-3 text-sm leading-snug text-ink-foreground">{c.title}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** How we support — vertical capability system with a left rule. */
export function SupportSystem({
  eyebrow,
  title,
  body,
  lines,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  lines: { tag: string; title: string; body: string; links: AtelierLink[] }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl">{title}</h2>
        {body ? <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p> : null}
        <ol className="relative mt-14 ml-1 border-l border-burgundy/35 pl-10">
          {lines.map((l) => (
            <li key={l.title} className="relative pb-12 last:pb-0">
              <span className="absolute -left-[2.55rem] top-1 h-3 w-3 border border-burgundy bg-background" aria-hidden />
              <p className="font-label text-[0.58rem] uppercase tracking-[0.2em] text-burgundy">{l.tag}</p>
              <h3 className="mt-2 font-display text-xl">{l.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{l.body}</p>
              <ul className="mt-4 max-w-xl">
                {l.links.map((link) => (
                  <li key={link.label}>
                    <Anchor item={link} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Named markets / client map as a ruled atlas — not icons. */
export function MarketAtlas({
  eyebrow,
  title,
  cells,
}: {
  eyebrow: string;
  title: string;
  cells: { region: string; work: string }[];
}) {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-12 grid border-t border-l border-border sm:grid-cols-2">
          {cells.map((c, i) => (
            <article key={c.region} className="border-b border-r border-border bg-background px-6 py-8">
              <p className="font-display text-xs text-burgundy"><KitMark /></p>
              <h3 className="mt-3 font-display text-xl">{c.region}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.work}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Vertical value chain — a single column of stages, not a four-up card row. */
export function ValueSpine({
  eyebrow,
  title,
  body,
  invert = false,
  stages,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  invert?: boolean;
  stages: { n: string; title: string; body: string; deliver: string }[];
}) {
  return (
    <section className={invert ? "surface-ink" : "bg-background"}>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <p className={invert ? "eyebrow-invert" : "eyebrow-gold"}>{eyebrow}</p>
        <h2 className={`mt-4 max-w-3xl font-display text-3xl sm:text-5xl ${invert ? "text-ink-foreground" : ""}`}>
          {title}
        </h2>
        {body ? (
          <p className={`mt-6 max-w-2xl leading-relaxed ${invert ? "text-ink-muted" : "text-muted-foreground"}`}>{body}</p>
        ) : null}
        <ol className="mt-14">
          {stages.map((s) => (
            <li
              key={s.n}
              className={`grid gap-3 border-t py-8 last:border-b lg:grid-cols-12 lg:items-baseline ${
                invert ? "border-ink-muted/25" : "border-border"
              }`}
            >
              <p className={`font-label text-[0.62rem] uppercase tracking-[0.2em] lg:col-span-2 ${invert ? "text-gold" : "text-burgundy"}`}>
                {s.n}
              </p>
              <h3 className={`font-display text-xl lg:col-span-3 ${invert ? "text-ink-foreground" : ""}`}>{s.title}</h3>
              <p className={`text-sm leading-relaxed lg:col-span-4 ${invert ? "text-ink-muted" : "text-muted-foreground"}`}>
                {s.body}
              </p>
              <p className={`text-sm font-medium lg:col-span-3 ${invert ? "text-ink-foreground" : ""}`}>{s.deliver}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Typical-mandate story — structural case composition, no invented clients. */
export function MandateStory({
  kicker,
  title,
  opening,
  beats,
  close,
}: {
  kicker: string;
  title: string;
  opening: string;
  beats: { n: string; title: string; body: string }[];
  close: string;
}) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:py-24">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl">{title}</h2>
        <p className="mt-6 leading-relaxed text-muted-foreground">{opening}</p>
        <ol className="mt-12 space-y-8">
          {beats.map((b) => (
            <li key={b.n} className="grid gap-3 sm:grid-cols-[4rem_1fr]">
              <span className="font-display text-sm text-burgundy">{b.n}</span>
              <div>
                <h3 className="font-display text-xl">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-12 border-t border-border pt-8 font-display text-xl leading-snug">{close}</p>
      </div>
    </section>
  );
}

/** Outlook as a left-ruled research note. */
export function OutlookNote({
  kicker,
  title,
  body,
  points,
}: {
  kicker: string;
  title: string;
  body: string;
  points: string[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:py-24">
        <div className="border-l-4 border-burgundy pl-8 sm:pl-12">
          <p className="eyebrow-gold">{kicker}</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">{body}</p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="text-sm leading-relaxed text-muted-foreground">
                — {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Capability matrix: functions down, interventions across. */
export function CapabilityMatrix({
  eyebrow,
  title,
  body,
  columns,
  rows,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  columns: string[];
  rows: { fn: string; cells: string[] }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        {body ? <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p> : null}
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[48rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-foreground">
                <th className="py-3 pr-4 font-label text-[0.58rem] uppercase tracking-[0.14em]">Function</th>
                {columns.map((c) => (
                  <th key={c} className="py-3 pr-4 font-label text-[0.58rem] uppercase tracking-[0.14em]">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.fn} className="border-b border-border align-top">
                  <td className="py-4 pr-4 font-semibold">{r.fn}</td>
                  {r.cells.map((cell, i) => (
                    <td key={i} className="py-4 pr-4 text-muted-foreground">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** Dark “how we help” band — three editorial columns without card chrome. */
export function HelpMonument({
  kicker,
  title,
  columns,
}: {
  kicker: string;
  title: string;
  columns: { image: string; alt: string; heading: string; body: string }[];
}) {
  return (
    <section className="surface-ink">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-invert text-center">{kicker}</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-center font-display text-3xl text-ink-foreground sm:text-5xl">
          {title}
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {columns.map((c) => (
            <article key={c.heading}>
              <img decoding="async" src={c.image} alt={c.alt} loading="lazy" className="h-48 w-full object-cover" />
              <h3 className="mt-6 font-display text-xl text-ink-foreground">{c.heading}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FolioPlate({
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
      <img loading="lazy" decoding="async" src={image} alt={alt} className="h-[48vh] min-h-[20rem] w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden />
      <figcaption className="absolute inset-x-0 bottom-0 mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 pb-8 pt-20">
        <p className="font-label text-[0.58rem] uppercase tracking-[0.2em] text-burgundy-bright">{kicker}</p>
        <p className="mt-2 max-w-2xl text-sm text-white/90">{caption}</p>
      </figcaption>
    </figure>
  );
}

export function CloseDossier({
  tone,
  title,
  body,
  primary,
  secondary,
}: {
  tone: "burgundy" | "ink" | "rule" | "paper";
  title: string;
  body: string;
  primary: AtelierLink & { label: string; to: string };
  secondary?: AtelierLink & { label: string; to: string };
}) {
  const buttons = (
    <div className={`flex flex-wrap gap-4 ${tone === "rule" ? "" : "justify-center"}`}>
      <ButtonLink
        to={primary.to}
        {...(primary.params ? { params: primary.params } : {})}
        invert={tone === "burgundy" || tone === "ink"}
        variant={tone === "paper" || tone === "rule" ? "burgundy" : "solid"}
      >
        {primary.label}
      </ButtonLink>
      {secondary?.to ? (
        <ButtonLink
          to={secondary.to}
          {...(secondary.params ? { params: secondary.params } : {})}
          variant="outline"
          invert={tone === "burgundy" || tone === "ink"}
        >
          {secondary.label}
        </ButtonLink>
      ) : null}
    </div>
  );

  if (tone === "rule") {
    return (
      <section className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-[100rem] flex-col gap-8 px-5 md:px-8 lg:px-10 py-16 sm:flex-row sm:items-end sm:justify-between sm:py-20">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl">{title}</h2>
            <p className="mt-4 text-muted-foreground">{body}</p>
          </div>
          {buttons}
        </div>
      </section>
    );
  }
  if (tone === "ink") {
    return (
      <section className="surface-ink">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:py-24">
          <h2 className="font-display text-3xl text-ink-foreground sm:text-5xl">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-ink-muted">{body}</p>
          <div className="mt-10">{buttons}</div>
        </div>
      </section>
    );
  }
  if (tone === "paper") {
    return (
      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-24">
          <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-4 text-muted-foreground">{body}</p>
          <div className="mt-10">{buttons}</div>
        </div>
      </section>
    );
  }
  return (
    <section className="bg-burgundy">
      <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:py-24">
        <h2 className="font-display text-3xl text-white sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-6 max-w-xl text-white/80">{body}</p>
        <div className="mt-10">{buttons}</div>
      </div>
    </section>
  );
}

export function SectorNote({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
