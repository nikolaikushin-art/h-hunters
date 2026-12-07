import { KitMark } from "@/components/site/editorial-kit";
import { Link } from "@tanstack/react-router";
import { Layout } from "./Layout";
import { Breadcrumbs, ButtonLink } from "./ui";
import { getCategory, type SectorNav } from "@/lib/sectors";
import type { ReactNode } from "react";

export function SectorShell({ sector, children }: { sector: SectorNav; children: ReactNode }) {
  return (
    <Layout>
      {children}
    </Layout>
  );
}

export function SectorCrumbs({ sector }: { sector: SectorNav }) {
  const cat = getCategory(sector.category);
  return (
    <Breadcrumbs
      items={[
        { label: "Sectors", to: "/sectors" },
        { label: cat.title, to: "/sectors" },
        { label: sector.label },
      ]}
    />
  );
}

/** Numbered report-cover opener — type first, photograph as a figure. */
export function ReportCover({
  numeral,
  kicker,
  title,
  standfirst,
  meta,
}: {
  numeral: string;
  kicker: string;
  title: string;
  standfirst: string;
  meta: [string, string][];
}) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-[100rem] gap-12 px-5 md:px-8 lg:px-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
          <p className="font-label text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-burgundy">
            {numeral}
          </p>
          <p className="mt-6 eyebrow-gold">{kicker}</p>
          <h1 className="mt-5 font-display text-4xl leading-[1.02] sm:text-6xl lg:text-7xl">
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

/** Large process figures — structural counts, never invented awards. */
export function FigureStrip({
  eyebrow,
  title,
  figures,
  invert = false,
}: {
  eyebrow: string;
  title: string;
  figures: { value: string; label: string; note: string }[];
  invert?: boolean;
}) {
  return (
    <section className={invert ? "surface-ink" : "border-y border-border bg-secondary"}>
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className={invert ? "eyebrow-invert" : "eyebrow-gold"}>{eyebrow}</p>
        <h2
          className={`mt-4 max-w-3xl font-display text-3xl sm:text-5xl ${invert ? "text-ink-foreground" : ""}`}
        >
          {title}
        </h2>
        <div
          className={`mt-14 grid gap-10 border-t pt-12 sm:grid-cols-3 ${invert ? "border-ink-muted/25" : "border-border"}`}
        >
          {figures.map((f) => (
            <div key={f.label}>
              <p
                className={`font-display text-5xl leading-none sm:text-6xl ${invert ? "text-ink-foreground" : ""}`}
              >
                {f.value}
              </p>
              <p className="mt-4 font-sans text-base font-semibold">{f.label}</p>
              <p
                className={`mt-2 text-sm leading-relaxed ${invert ? "text-ink-muted" : "text-muted-foreground"}`}
              >
                {f.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteMonument({
  text,
  attrib,
  image,
  alt,
}: {
  text: string;
  attrib: string;
  image?: string;
  alt?: string;
}) {
  if (image) {
    return (
      <section className="reveal-media relative min-h-[52vh] overflow-hidden">
        <img loading="lazy" decoding="async"
          src={image}
          alt={alt ?? ""}
          className="no-reveal absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" aria-hidden />
        <blockquote className="relative mx-auto flex min-h-[52vh] max-w-4xl flex-col justify-end px-5 py-16 sm:py-24">
          <p className="font-display text-2xl leading-snug text-white sm:text-4xl">“{text}”</p>
          <footer className="mt-8 font-label text-[0.62rem] uppercase tracking-[0.22em] text-white/70">
            {attrib}
          </footer>
        </blockquote>
      </section>
    );
  }
  return (
    <section className="bg-secondary">
      <blockquote className="mx-auto max-w-4xl px-5 py-20 sm:py-28">
        <p className="font-display text-2xl leading-snug sm:text-4xl">“{text}”</p>
        <footer className="mt-8 font-label text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
          {attrib}
        </footer>
      </blockquote>
    </section>
  );
}

export function PhotoEssay({
  eyebrow,
  title,
  plates,
  layout = "stack",
}: {
  eyebrow: string;
  title: string;
  plates: { image: string; alt: string; caption: string; kicker: string }[];
  layout?: "stack" | "triptych" | "offset";
}) {
  const tile = (p: { image: string; alt: string; caption: string; kicker: string }, h: string) => (
    <figure key={p.caption} className={`group relative overflow-hidden rounded-2xl ${h}`}>
      <img
        decoding="async"
        src={p.image}
        alt={p.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/5" aria-hidden />
      <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <span className="inline-block rounded bg-burgundy px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white">
          {p.kicker}
        </span>
        <span className="mt-2.5 block max-w-md font-display text-lg leading-snug text-white sm:text-xl">
          {p.caption}
        </span>
      </figcaption>
    </figure>
  );

  if (layout === "triptych") {
    return (
      <section className="border-y border-border bg-background" data-testid="photo-essay">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
          <p className="eyebrow-gold">{eyebrow}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
          <div className="mt-12 grid gap-3 md:grid-cols-3">
            {plates.slice(0, 3).map((p) => tile(p, "min-h-[22rem]"))}
          </div>
        </div>
      </section>
    );
  }
  if (layout === "offset") {
    const [a, b, c] = plates;
    return (
      <section className="bg-secondary" data-testid="photo-essay">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
          <p className="eyebrow-gold">{eyebrow}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
          <div className="mt-12 grid gap-3 lg:grid-cols-12">
            {a ? <div className="lg:col-span-7">{tile(a, "min-h-[28rem] lg:min-h-[36rem]")}</div> : null}
            <div className="grid gap-3 lg:col-span-5">
              {b ? tile(b, "min-h-[17rem]") : null}
              {c ? tile(c, "min-h-[17rem]") : null}
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="border-y border-border bg-background" data-testid="photo-essay">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {plates.slice(0, 4).map((p) => tile(p, "min-h-[18rem]"))}
        </div>
      </div>
    </section>
  );
}


export function SpecLedger({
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
  rows: string[][];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        {body ? (
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p>
        ) : null}
        <div className="mt-12 overflow-x-auto border-y border-border">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                {columns.map((c) => (
                  <th
                    key={c}
                    className="py-4 pr-6 font-label text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-border last:border-b-0">
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={`py-5 pr-6 align-top leading-relaxed ${j === 0 ? "font-semibold" : "text-muted-foreground"}`}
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
    </section>
  );
}

export function NumberedChapters({
  eyebrow,
  title,
  chapters,
}: {
  eyebrow: string;
  title: string;
  chapters: { title: string; body: string }[];
}) {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl">{title}</h2>
        <ol className="mt-14">
          {chapters.map((ch, i) => (
            <li
              key={ch.title}
              className="grid gap-4 border-t border-border py-10 sm:grid-cols-[5.5rem_1fr] sm:gap-12"
            >
              <span className="font-display text-sm text-burgundy">
                <KitMark />
              </span>
              <div>
                <h3 className="font-display text-2xl">{ch.title}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {ch.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function OutlookBand({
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
    <section className="surface-ink">
      <div className="mx-auto grid max-w-[100rem] gap-12 px-5 md:px-8 lg:px-10 py-16 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow-invert">{kicker}</p>
          <h2 className="mt-4 font-display text-3xl text-ink-foreground sm:text-5xl">{title}</h2>
          <p className="mt-6 leading-relaxed text-ink-muted">{body}</p>
        </div>
        <ol className="divide-y divide-ink-muted/20 border-y border-ink-muted/20 lg:col-span-7">
          {points.map((p, i) => (
            <li key={p} className="flex gap-6 py-5">
              <span className="font-display text-sm text-gold">
                <KitMark />
              </span>
              <p className="text-sm leading-relaxed text-ink-muted">{p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CloseBrief({
  variant,
  title,
  body,
  primary,
  secondary,
}: {
  variant: "burgundy" | "ink" | "paper" | "split";
  title: string;
  body: string;
  primary: { label: string; to: string; params?: Record<string, string> };
  secondary?: { label: string; to: string; params?: Record<string, string> };
}) {
  if (variant === "burgundy") {
    return (
      <section className="bg-burgundy">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:py-24">
          <h2 className="font-display text-3xl text-white sm:text-5xl">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-white/80">{body}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink
              to={primary.to}
              {...(primary.params ? { params: primary.params } : {})}
              invert
            >
              {primary.label}
            </ButtonLink>
            {secondary ? (
              <ButtonLink
                to={secondary.to}
                {...(secondary.params ? { params: secondary.params } : {})}
                variant="outline"
                invert
              >
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </section>
    );
  }
  if (variant === "ink") {
    return (
      <section className="surface-ink">
        <div className="mx-auto flex max-w-[100rem] flex-col gap-8 px-5 md:px-8 lg:px-10 py-16 sm:flex-row sm:items-end sm:justify-between sm:py-24">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl text-ink-foreground sm:text-4xl">{title}</h2>
            <p className="mt-4 text-ink-muted">{body}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <ButtonLink
              to={primary.to}
              {...(primary.params ? { params: primary.params } : {})}
              invert
            >
              {primary.label}
            </ButtonLink>
            {secondary ? (
              <ButtonLink
                to={secondary.to}
                {...(secondary.params ? { params: secondary.params } : {})}
                variant="outline"
                invert
              >
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </section>
    );
  }
  if (variant === "split") {
    return (
      <section className="border-t border-border bg-background">
        <div className="mx-auto grid max-w-[100rem] lg:grid-cols-2">
          <div className="border-b border-border px-5 py-16 sm:py-20 lg:border-b-0 lg:border-r">
            <p className="eyebrow-gold">Next step</p>
            <h2 className="mt-4 font-display text-3xl">{title}</h2>
            <p className="mt-4 max-w-md text-muted-foreground">{body}</p>
          </div>
          <div className="flex flex-col justify-center gap-4 px-5 py-16 sm:py-20">
            <ButtonLink
              to={primary.to}
              {...(primary.params ? { params: primary.params } : {})}
              variant="burgundy"
            >
              {primary.label}
            </ButtonLink>
            {secondary ? (
              <ButtonLink
                to={secondary.to}
                {...(secondary.params ? { params: secondary.params } : {})}
                variant="outline"
              >
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-24">
        <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
        <p className="mt-4 text-muted-foreground">{body}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink
            to={primary.to}
            {...(primary.params ? { params: primary.params } : {})}
            variant="burgundy"
          >
            {primary.label}
          </ButtonLink>
          {secondary ? (
            <ButtonLink
              to={secondary.to}
              {...(secondary.params ? { params: secondary.params } : {})}
              variant="outline"
            >
              {secondary.label}
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export type CapLink = {
  label: string;
  to?: string;
  params?: Record<string, string>;
  note?: string;
};

function ServiceAnchor({ item }: { item: CapLink }) {
  const className =
    "group/cap inline-flex items-baseline justify-between gap-3 border-b border-border/70 py-2.5 text-[0.86rem] font-medium text-foreground/90 last:border-b-0";
  if (item.to) {
    return (
      <Link
        to={item.to}
        {...(item.params ? { params: item.params } : {})}
        resetScroll
        className={`${className} w-full transition-colors hover:text-burgundy`}
      >
        <span>
          {item.label}
          {item.note ? (
            <span className="mt-0.5 block text-[0.68rem] font-normal text-muted-foreground">
              {item.note}
            </span>
          ) : null}
        </span>
      </Link>
    );
  }
  return (
    <span className={`${className} w-full`}>
      <span>
        {item.label}
        {item.note ? (
          <span className="mt-0.5 block text-[0.68rem] font-normal text-muted-foreground">
            {item.note}
          </span>
        ) : null}
      </span>
    </span>
  );
}

/** Client types as a hairline index — who we serve in this industry. */
export function WhoWeServe({
  eyebrow,
  title,
  body,
  clients,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  clients: { org: string; need: string }[];
}) {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto grid max-w-[100rem] gap-12 px-5 md:px-8 lg:px-10 py-16 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow-gold">{eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">{title}</h2>
          {body ? (
            <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">{body}</p>
          ) : null}
        </div>
        <ol className="divide-y divide-border border-y border-border lg:col-span-8">
          {clients.map((c, i) => (
            <li
              key={c.org}
              className="grid gap-2 py-5 sm:grid-cols-[2.5rem_minmax(0,14rem)_1fr] sm:items-baseline sm:gap-8"
            >
              <span className="font-display text-sm text-burgundy">
                <KitMark />
              </span>
              <p className="font-semibold">{c.org}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{c.need}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Challenge → our response. Two-column research ledger. */
export function ChallengeMap({
  eyebrow,
  title,
  body,
  rows,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  rows: { challenge: string; response: string; service: string }[];
}) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        {body ? (
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p>
        ) : null}
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-foreground">
                <th className="py-3 pr-6 font-label text-[0.62rem] uppercase tracking-[0.16em]">
                  The client challenge
                </th>
                <th className="py-3 pr-6 font-label text-[0.62rem] uppercase tracking-[0.16em]">
                  What we do
                </th>
                <th className="py-3 font-label text-[0.62rem] uppercase tracking-[0.16em]">
                  Capability
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.challenge} className="border-b border-border align-top">
                  <td className="py-5 pr-6 font-semibold leading-relaxed">{r.challenge}</td>
                  <td className="py-5 pr-6 leading-relaxed text-muted-foreground">{r.response}</td>
                  <td className="py-5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-burgundy">
                    {r.service}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** Numbered emphasis path unique to an industry — Leadership → Ops → … */
export function CapabilitySpine({
  eyebrow,
  title,
  body,
  steps,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  steps: { title: string; body: string }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        {body ? (
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p>
        ) : null}
        <ol className="relative mt-14 grid gap-0 lg:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
          <span
            className="absolute left-0 right-0 top-5 hidden h-px bg-border lg:block"
            aria-hidden
          />
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative border-t border-border py-8 lg:border-t-0 lg:pr-6 lg:pt-0"
            >
              <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center bg-burgundy font-display text-sm text-burgundy-foreground rounded-full">
                <KitMark />
              </span>
              <h3 className="mt-6 font-display text-xl leading-tight">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Stacked service families — the architecture of what we can run for this sector. */
export function ServiceArchitecture({
  eyebrow,
  title,
  body,
  families,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  families: { n: string; title: string; body: string; services: CapLink[] }[];
}) {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        {body ? (
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p>
        ) : null}
        <div className="mt-14 divide-y divide-border border-y border-border">
          {families.map((f) => (
            <article key={f.title} className="grid gap-8 py-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="font-display text-sm text-burgundy">{f.n}</p>
                <h3 className="mt-3 font-display text-2xl">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
              <ul className="lg:col-span-7">
                {f.services.map((s) => (
                  <li key={s.label}>
                    <ServiceAnchor item={s} />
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

/** Large numbered editorial panels — one capability family per panel. */
export function EditorialServiceRail({
  eyebrow,
  title,
  panels,
}: {
  eyebrow: string;
  title: string;
  panels: { n: string; kicker: string; title: string; body: string; services: string[] }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-14 grid gap-px bg-border lg:grid-cols-2">
          {panels.map((p) => (
            <article key={p.title} className="bg-background px-6 py-10 sm:px-8 rounded-[1.25rem]">
              <p className="font-display text-4xl text-burgundy/80">{p.n}</p>
              <p className="mt-5 font-label text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">
                {p.kicker}
              </p>
              <h3 className="mt-2 font-display text-2xl">{p.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              <ul className="mt-6 border-t border-border pt-4">
                {p.services.map((s) => (
                  <li key={s} className="border-b border-border/70 py-2 text-sm last:border-b-0">
                    {s}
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

/** Dense linked capability index — “what we deliver” as a ruled grid. */
export function LinkedServiceIndex({
  eyebrow,
  title,
  body,
  items,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  items: CapLink[];
}) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        {body ? (
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p>
        ) : null}
        <ul className="mt-12 grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.label} className="border-b border-r border-border bg-card px-5 py-6">
              <span className="font-display text-xs text-burgundy">
                <KitMark />
              </span>
              <div className="mt-3">
                <ServiceAnchor item={item} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Two-column split of practice lines (e.g. OEM vs network). */
export function SplitPractice({
  eyebrow,
  title,
  left,
  right,
}: {
  eyebrow: string;
  title: string;
  left: { heading: string; body: string; services: CapLink[] };
  right: { heading: string; body: string; services: CapLink[] };
}) {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-14 grid lg:grid-cols-2">
          {[left, right].map((col, i) => (
            <article
              key={col.heading}
              className={`border-t border-border py-10 lg:border-t-0 ${i === 1 ? "lg:border-l lg:pl-12" : "lg:pr-12"}`}
            >
              <p className="font-display text-sm text-burgundy"><KitMark /></p>
              <h3 className="mt-3 font-display text-2xl">{col.heading}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{col.body}</p>
              <ul className="mt-6">
                {col.services.map((s) => (
                  <li key={s.label}>
                    <ServiceAnchor item={s} />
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

/** Sequential pathway — pledge to delivery, passenger journey, hold period. */
export function PathwayTrack({
  eyebrow,
  title,
  body,
  stages,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  stages: { code: string; title: string; body: string; deliver: string }[];
}) {
  return (
    <section className="surface-ink">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
        <p className="eyebrow-invert">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl text-ink-foreground sm:text-5xl">
          {title}
        </h2>
        {body ? <p className="mt-6 max-w-2xl leading-relaxed text-ink-muted">{body}</p> : null}
        <ol className="mt-14">
          {stages.map((s) => (
            <li
              key={s.code}
              className="grid gap-4 border-t border-ink-muted/25 py-8 last:border-b last:border-ink-muted/25 lg:grid-cols-12 lg:items-baseline"
            >
              <p className="font-label text-[0.62rem] uppercase tracking-[0.2em] text-gold lg:col-span-2">
                {s.code}
              </p>
              <h3 className="font-display text-xl text-ink-foreground lg:col-span-3">{s.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted lg:col-span-4">{s.body}</p>
              <p className="text-sm font-medium text-ink-foreground lg:col-span-3">{s.deliver}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Outcomes as structural commitments — never invented awards. */
export function DeliverOutcomes({
  eyebrow,
  title,
  body,
  outcomes,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  outcomes: { title: string; body: string }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl">{title}</h2>
        {body ? (
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p>
        ) : null}
        <ol className="mt-14">
          {outcomes.map((o, i) => (
            <li
              key={o.title}
              className="grid gap-4 border-t border-border py-10 sm:grid-cols-[5rem_1fr] sm:gap-10"
            >
              <span className="font-display text-3xl text-burgundy">
                <KitMark />
              </span>
              <div>
                <h3 className="font-display text-2xl">{o.title}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {o.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
