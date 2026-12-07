import { KitMark } from "@/components/site/editorial-kit";
import type { ReactNode } from "react";
import { pickPics, resolvePic, distinctPics } from "./pool";
import { BurgundyWaves } from "./firm-chrome";

/**
 * H-Hunters — second-generation institutional framework system.
 * institutional analytical layouts: talent-sourcing ecosystem, market-mapping
 * ladders, geographic reach, 2×2 matrices, capability spectra, comparison
 * ledgers, vertical timelines and editorial contents rails.
 * Colour is driven entirely by design tokens — dark royal burgundy only.
 */

/* ── ContentsRail — an editorial "on this page" index, institutional chapter style ── */
export function ContentsRail({
  eyebrow = "On this page",
  items,
}: {
  eyebrow?: string;
  items: string[];
}) {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="eyebrow-gold shrink-0">{eyebrow}</p>
          <ol className="grid flex-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((it, i) => (
              <li key={it} className="flex items-baseline gap-3 border-t border-border pt-3">
                <span className="font-display text-xs font-semibold text-burgundy">
                  <KitMark />
                </span>
                <span className="text-sm leading-snug text-muted-foreground">{it}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ── SectionIntro — reusable heading block ── */
export function SectionIntro({
  eyebrow,
  title,
  body,
  invert = false,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  body?: string | undefined;
  invert?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={invert ? "eyebrow-invert" : "eyebrow-gold"}>{eyebrow}</p>
      <h2
        className={`mt-4 font-display text-3xl leading-[1.1] sm:text-4xl ${invert ? "text-ink-foreground" : ""}`}
      >
        {title}
      </h2>
      <span className={`rule-gold mt-6 ${align === "center" ? "mx-auto" : ""}`} aria-hidden />
      {body && (
        <p
          className={`mt-6 text-lg leading-relaxed ${invert ? "text-ink-muted" : "text-muted-foreground"}`}
        >
          {body}
        </p>
      )}
    </div>
  );
}

/* ── TalentEcosystem — categorised sourcing channels, institutional grid ──
 * Presents channels H-Hunters may draw on — NOT claimed as owned databases. */
export function TalentEcosystem({
  eyebrow = "Talent intelligence",
  title = "A multi-channel candidate-sourcing ecosystem.",
  body = "We do not rely on a single database. Candidates are identified across a broad ecosystem of professional networks, regional platforms, public channels and direct search — then verified against the mandate.",
  categories,
  invert = true,
  image,
  imageAlt,
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  invert?: boolean;
  categories: { label: string; note: string; channels: string[] }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section
      className={`relative overflow-hidden ${invert ? "surface-ink-gradient" : "bg-background"}`}
      data-testid="talent-ecosystem"
    >
      <BurgundyWaves tone={invert ? "dark" : "light"} density={9} spheres className="opacity-40" />
      <div className="relative mx-auto max-w-[100rem] px-5 lg:px-8 py-24 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIntro eyebrow={eyebrow} title={title} body={body} invert={invert} />
          </div>
          <figure className="relative aspect-[16/9] overflow-hidden lg:col-span-5">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="no-reveal absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
              aria-hidden
            />
            <figcaption className="absolute bottom-5 left-5 font-display text-5xl leading-none text-white">
              {String(categories.length).padStart(2, "0")}
              <span className="ml-2 align-middle font-sans text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-white/70">
                channels
              </span>
            </figcaption>
          </figure>
        </div>
        <div
          className="mt-14 grid gap-px border sm:grid-cols-2 lg:grid-cols-4"
          style={{
            borderColor: invert
              ? "color-mix(in oklab, var(--color-ink-muted) 25%, transparent)"
              : "var(--color-border)",
            backgroundColor: invert
              ? "color-mix(in oklab, var(--color-ink-muted) 22%, transparent)"
              : "var(--color-border)",
          }}
        >
          {categories.map((cat, i) => (
            <div key={cat.label} className={`rounded-[1.25rem] ${invert ? "bg-ink p-7" : "bg-card p-7"}`}>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-2xl leading-none text-burgundy-bright">
                  <KitMark />
                </span>
                <h3
                  className={`font-display text-base font-semibold leading-tight ${invert ? "text-ink-foreground" : ""}`}
                >
                  {cat.label}
                </h3>
              </div>
              <p
                className={`mt-2 text-xs leading-relaxed ${invert ? "text-ink-muted" : "text-muted-foreground"}`}
              >
                {cat.note}
              </p>
              <span className="mt-5 block h-px w-8 bg-burgundy-bright/70" aria-hidden />
              <ul className="mt-5 flex flex-wrap gap-2">
                {cat.channels.map((ch) => (
                  <li
                    key={ch}
                    className={`border px-2.5 py-1 text-[0.7rem] tracking-wide ${invert ? "border-ink-muted/30 text-ink-muted" : "border-border text-muted-foreground"} rounded-[1.25rem]`}
                  >
                    {ch}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p
          className={`mt-8 max-w-3xl text-xs leading-relaxed ${invert ? "text-ink-muted/70" : "text-muted-foreground"}`}
        >
          Channel names indicate where searches may be conducted. H-Hunters presents these as
          professional and recruitment ecosystems it may use — not as owned platforms, licences or
          proprietary databases.
        </p>
      </div>
    </section>
  );
}

export function EcosystemFlow({
  eyebrow = "The H-Hunters talent ecosystem",
  title = "From the widest possible market to a single appointment.",
  stages,
}: {
  eyebrow?: string;
  title?: string;
  stages: { label: string; note: string }[];
}) {
  return (
    <section className="relative overflow-hidden border-y border-border bg-background">
      <BurgundyWaves tone="light" density={10} className="opacity-40" />
      <div className="relative mx-auto max-w-5xl px-5 py-24 sm:py-28">
        <SectionIntro eyebrow={eyebrow} title={title} align="center" />
        <ol className="mt-16 space-y-0">
          {stages.map((s, i) => (
            <li key={s.label} className="group relative flex flex-col items-center text-center">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-xs font-semibold text-burgundy">
                  <KitMark />
                </span>
                <span className="font-display text-2xl leading-tight sm:text-4xl">{s.label}</span>
              </div>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                {s.note}
              </p>
              {i < stages.length - 1 && (
                <span
                  className="my-5 block h-10 w-px bg-gradient-to-b from-burgundy to-transparent"
                  aria-hidden
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── MarketMapping — 01–07 analytical numbered ladder ── */
export function MarketMapping({
  eyebrow = "Market mapping",
  title = "How we identify and reach the right candidates.",
  body,
  steps,
  invert = false,
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  steps: { code: string; title: string; body: string }[];
  invert?: boolean;
}) {
  return (
    <section className={invert ? "surface-ink-gradient" : "border-y border-border bg-secondary"}>
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-24 sm:py-28">
        <SectionIntro eyebrow={eyebrow} title={title} body={body} invert={invert} />
        <div
          className="mt-14 grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-4"
          style={{
            borderColor: invert
              ? "color-mix(in oklab, var(--color-ink-muted) 25%, transparent)"
              : undefined,
          }}
        >
          {steps.map((s) => (
            <div
              key={s.code}
              className={`${invert ? "bg-ink" : "bg-card"} group relative border-b border-r border-border p-7`}
            >
              <span className="font-display text-3xl font-bold text-burgundy">{s.code}</span>
              <span className="mt-4 block h-px w-8 bg-burgundy/60" aria-hidden />
              <h3
                className={`mt-4 font-display text-lg font-semibold ${invert ? "text-ink-foreground" : ""}`}
              >
                {s.title}
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${invert ? "text-ink-muted" : "text-muted-foreground"}`}
              >
                {s.body}
              </p>
            </div>
          ))}
          {steps.length === 7 ? (
            <div
              className={`min-h-[180px] border-b border-r border-border ${invert ? "bg-ink-muted/10" : "bg-muted/60"}`}
              aria-hidden
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ── GeographicReach — regions grid beside a globe image ── */
export function GeographicReach({
  eyebrow = "International reach",
  title = "Search that extends beyond the UAE where a mandate requires it.",
  body = "Most searches are conducted in-region. Where a role demands international talent, we extend candidate identification and market mapping across the following markets — through cross-border research, not physical offices in every country.",
  regions,
  image,
  imageAlt = "Globe representing international candidate reach",
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  regions: { region: string; note: string }[];
  image: string;
  imageAlt?: string;
}) {
  return (
    <section className="bg-secondary/40" data-testid="feature-promo">
      <div className="mx-auto max-w-[100rem] px-5 py-12 lg:px-8 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-burgundy">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.08] text-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {regions.map((r) => (
                <li key={r.region} className="border-t border-border pt-3">
                  <p className="font-display text-base text-foreground">{r.region}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{r.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <figure className="relative aspect-[16/10] overflow-hidden rounded-lg lg:col-span-7">
            <img
              decoding="async"
              src={image}
              alt={imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ── Matrix2x2 — a institutional positioning matrix ── */
export function Matrix2x2({
  eyebrow,
  title,
  body,
  xLabel,
  yLabel,
  quadrants,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  xLabel: [string, string];
  yLabel: [string, string];
  quadrants: { title: string; body: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="matrix-2x2">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-24 sm:py-28">
        <SectionIntro eyebrow={eyebrow} title={title} body={body} />
        <div className="mt-14 grid gap-4 lg:grid-cols-[auto_1fr_1fr_1fr] lg:items-stretch">
          <div className="hidden items-center lg:flex">
            <span className="[writing-mode:vertical-rl] rotate-180 text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
              {yLabel[1]} ← → {yLabel[0]}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-px bg-border lg:col-span-2">
            {quadrants.slice(0, 4).map((q, i) => (
              <div
                key={q.title}
                className={`relative min-h-[200px] p-7 ${i === 3 ? "bg-burgundy text-white" : "bg-card"} rounded-[1.25rem] overflow-hidden`}
              >
                <span
                  className={`font-display text-xs ${i === 3 ? "text-white/70" : "text-muted-foreground"}`}
                >
                  <KitMark />
                </span>
                <h3 className="mt-4 font-display text-xl">{q.title}</h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${i === 3 ? "text-white/85" : "text-muted-foreground"}`}
                >
                  {q.body}
                </p>
              </div>
            ))}
            <div className="col-span-2 flex justify-between bg-background pt-3 text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
              <span>{xLabel[0]}</span>
              <span>{xLabel[1]}</span>
            </div>
          </div>
          <figure className="relative min-h-[16rem] overflow-hidden">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-0 top-0 h-full w-1 bg-burgundy" aria-hidden />
            <figcaption className="absolute bottom-0 left-0 right-0 bg-black/60 px-5 py-3 text-[0.62rem] uppercase tracking-[0.2em] text-white backdrop-blur-sm">
              {yLabel[1]} · {xLabel[1]}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ── CapabilitySpectrum — horizontal depth bars ── */
export function CapabilitySpectrum({
  eyebrow,
  title,
  body,
  rows,
  invert = false,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  rows: { label: string; note?: string; value: number }[];
  invert?: boolean;
}) {
  return (
    <section className={invert ? "surface-ink-gradient" : "border-y border-border bg-secondary"}>
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-28">
        <SectionIntro eyebrow={eyebrow} title={title} body={body} invert={invert} />
        <div className="mt-12 space-y-5">
          {rows.map((r) => (
            <div
              key={r.label}
              className="grid items-center gap-2 sm:grid-cols-[240px_1fr_56px] sm:gap-6"
            >
              <div>
                <p className={`text-sm font-semibold ${invert ? "text-ink-foreground" : ""}`}>
                  {r.label}
                </p>
                {r.note && (
                  <p className={`text-xs ${invert ? "text-ink-muted" : "text-muted-foreground"}`}>
                    {r.note}
                  </p>
                )}
              </div>
              <div className={`h-2.5 w-full ${invert ? "bg-ink-muted/20" : "bg-border"}`}>
                <div className="h-2.5 bg-burgundy" style={{ width: `${r.value}%` }} aria-hidden />
              </div>
              <span
                className={`text-right text-sm font-semibold ${invert ? "text-ink-foreground" : ""}`}
              >
                {r.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── ComparisonLedger — two-column "this vs that" contrast ── */
export function ComparisonLedger({
  eyebrow,
  title,
  left,
  right,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  left: { heading: string; points: string[] };
  right: { heading: string; points: string[] };
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-secondary" data-testid="comparison-ledger">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-24 sm:py-28">
        <SectionIntro eyebrow={eyebrow} title={title} />
        <div className="mt-14 grid gap-px bg-border lg:grid-cols-12">
          <div className="bg-secondary p-8 lg:col-span-4 rounded-[1.25rem]">
            <p className="font-label text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Before
            </p>
            <h3 className="mt-2 font-display text-2xl text-muted-foreground line-through decoration-burgundy/50">
              {left.heading}
            </h3>
            <ul className="mt-6 space-y-3">
              {left.points.map((p) => (
                <li
                  key={p}
                  className="border-l-2 border-border pl-4 text-sm leading-relaxed text-muted-foreground"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <figure className="relative min-h-[16rem] lg:col-span-4">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-burgundy font-display text-2xl text-white rounded-full">
              →
            </span>
          </figure>
          <div className="bg-burgundy p-8 text-white lg:col-span-4 rounded-[1.25rem]">
            <p className="font-label text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white/70">
              After
            </p>
            <h3 className="mt-2 font-display text-2xl">{right.heading}</h3>
            <ul className="mt-6 space-y-3">
              {right.points.map((p) => (
                <li
                  key={p}
                  className="border-l-2 border-white/60 pl-4 text-sm leading-relaxed text-white/90"
                >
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

/* ── VerticalTimeline — staged milestones with a spine ── */
export function VerticalTimeline({
  eyebrow,
  title,
  body,
  milestones,
  invert = false,
  images,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  milestones: { code: string; title: string; body: string }[];
  invert?: boolean;
  images?: { image: string; alt: string }[];
}) {
  const pics = distinctPics(title, milestones.length, images);
  return (
    <section
      className={invert ? "surface-ink-gradient" : "bg-background"}
      data-testid="vertical-timeline"
    >
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-24 sm:py-28">
        <SectionIntro eyebrow={eyebrow} title={title} body={body} invert={invert} />
        <ol className="mt-16">
          {milestones.map((m, i) => {
            const p = pics[i % pics.length]!;
            const flip = i % 2 === 1;
            return (
              <li key={m.code} className="relative grid gap-6 py-8 lg:grid-cols-12 lg:items-center">
                <span
                  className={`absolute left-1/2 top-0 hidden h-full w-px lg:block ${invert ? "bg-ink-muted/25" : "bg-border"}`}
                  aria-hidden
                />
                <figure
                  className={`relative aspect-[16/9] overflow-hidden lg:col-span-5 ${flip ? "lg:order-3 lg:col-start-8" : ""}`}
                >
                  <img decoding="async"
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className={`${invert ? "no-reveal " : ""}absolute inset-0 h-full w-full object-cover`}
                  />
                </figure>
                <span
                  className={`relative z-10 hidden h-12 w-12 items-center justify-center justify-self-center bg-burgundy font-display text-sm text-burgundy-foreground lg:col-span-2 lg:flex ${flip ? "lg:order-2 lg:col-start-6" : ""} rounded-full`}
                >
                  {m.code}
                </span>
                <div
                  className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1 lg:text-right" : ""}`}
                >
                  <span className="font-display text-sm text-burgundy lg:hidden">{m.code}</span>
                  <h3 className={`font-display text-2xl ${invert ? "text-ink-foreground" : ""}`}>
                    {m.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${invert ? "text-ink-muted" : "text-muted-foreground"}`}
                  >
                    {m.body}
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

/* ── SplitFeature — alternating image + content editorial block ── */
export function SplitFeature({
  eyebrow,
  title,
  body,
  points,
  image,
  imageAlt,
  flip = false,
  ink = false,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  points?: string[];
  image: string;
  imageAlt: string;
  flip?: boolean;
  ink?: boolean;
}) {
  if (ink)
    return (
      <section className="surface-ink">
        <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-20 sm:py-24">
          <figure className="reveal relative aspect-[21/8] overflow-hidden">
            <img decoding="async" src={image} alt={imageAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </figure>
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="eyebrow-invert">{eyebrow}</p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-white sm:text-4xl">{title}</h2>
            </div>
            <div className="lg:col-span-6">
              {body && <p className="leading-relaxed text-white/75">{body}</p>}
              {points && (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {points.map((p) => (
                    <li key={p} className="border-t border-white/25 pt-3 text-sm leading-relaxed text-white/70">
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  return (
    <section className="mx-auto max-w-[100rem] px-5 lg:px-8 py-20 sm:py-24">
      <div
        className={`grid items-center gap-14 lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}
      >
        <div>
          <p className="eyebrow-gold">{eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
          <span className="rule-gold mt-6" aria-hidden />
          {body && <p className="mt-6 leading-relaxed text-muted-foreground">{body}</p>}
          {points && (
            <ul className="mt-8 space-y-3">
              {points.map((p) => (
                <li
                  key={p}
                  className="border-l-2 border-burgundy pl-4 text-sm leading-relaxed text-muted-foreground"
                >
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
        <figure className="reveal group relative overflow-hidden">
          <img decoding="async"
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="h-[520px] w-full object-cover"
          />
        </figure>
      </div>
    </section>
  );
}

/* ── DisciplineGrid — numbered capability tiles with a leading image tile ── */
export function DisciplineGrid({
  eyebrow,
  title,
  body,
  items,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  items: { label: string; body: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="discipline-grid">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-16 sm:py-24">
        <SectionIntro eyebrow={eyebrow} title={title} body={body} />
        <div className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          <figure className="relative min-h-[18rem] overflow-hidden sm:col-span-2 lg:row-span-2">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-burgundy/80 via-burgundy/10 to-transparent"
              aria-hidden
            />
            <figcaption className="absolute bottom-6 left-6 right-6">
              <span className="font-display text-6xl leading-none text-white">
                {String(items.length).padStart(2, "0")}
              </span>
              <p className="mt-2 font-label text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-white/80">
                disciplines in play
              </p>
            </figcaption>
          </figure>
          {items.map((it, i) => (
            <article
              key={it.label}
              className="bg-background p-7 transition-colors hover:bg-secondary rounded-[1.25rem]"
            >
              <span className="font-display text-2xl text-burgundy">
                <KitMark />
              </span>
              <h3 className="mt-4 font-display text-lg">{it.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── ImageMosaic — a richer editorial photo composition with captions ── */
export function ImageMosaic({
  eyebrow,
  title,
  images,
}: {
  eyebrow: string;
  title: string;
  images: { image: string; alt: string; caption: string; body?: string }[];
}) {
  const tiles = images.slice(0, 5);
  const span = [
    "sm:col-span-4 sm:row-span-2 min-h-[26rem]",
    "sm:col-span-2 min-h-[13rem]",
    "sm:col-span-2 min-h-[13rem]",
    "sm:col-span-3 min-h-[14rem]",
    "sm:col-span-3 min-h-[14rem]",
  ];
  return (
    <section className="relative overflow-hidden border-y border-border bg-background" data-testid="image-mosaic">
      <BurgundyWaves tone="light" density={8} className="opacity-30" />
      <div className="relative mx-auto max-w-[100rem] px-5 lg:px-8 py-16 sm:py-24">
        <SectionIntro eyebrow={eyebrow} title={title} />
        <div className="mt-12 grid gap-3 sm:grid-cols-6 sm:auto-rows-[13rem]">
          {tiles.map((g, i) => {
            const parts = g.caption.split(" · ");
            const tag = parts[0] || g.alt;
            const headline = parts.length > 1 ? parts.slice(1).join(" · ") : g.caption;
            return (
              <figure
                key={g.image + i}
                className={`group relative overflow-hidden rounded-2xl bg-ink ${span[i] ?? "sm:col-span-2 min-h-[13rem]"}`}
              >
                <img
                  decoding="async"
                  src={g.image}
                  alt={g.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/5" aria-hidden />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="inline-block rounded bg-burgundy px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white">
                    {tag}
                  </span>
                  <span className="mt-2.5 block max-w-md font-display text-lg leading-snug text-white sm:text-xl">
                    {headline}
                  </span>
                  {g.body ? (
                    <p className="mt-2 max-w-md text-[13px] leading-relaxed text-white/75">{g.body}</p>
                  ) : null}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── PrincipleBand — a large editorial statement with a burgundy side rule ── */
export function PrincipleBand({
  kicker,
  statement,
  children,
}: {
  kicker: string;
  statement: string;
  children?: ReactNode;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="surface-ink" data-testid="principle-band">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-20 sm:py-28">
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-4">
            <p className="eyebrow-invert">{kicker}</p>
            <span className="rule-gold mt-6 block" aria-hidden />
            <p className="mt-8 max-w-[22ch] text-[0.7rem] uppercase tracking-[0.22em] text-ink-muted/70">
              The strategic implication
            </p>
          </div>
          <div className="md:col-span-8">
            <p className="font-display text-[1.9rem] leading-[1.15] text-ink-foreground sm:text-[2.6rem] sm:leading-[1.12]">
              {statement}
            </p>
            {children && (
              <div className="mt-10 max-w-3xl border-t border-white/12 pt-8 text-base leading-8 text-ink-muted">
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
