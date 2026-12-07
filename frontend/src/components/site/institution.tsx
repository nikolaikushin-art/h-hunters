import { useUniq } from "@/lib/page-copy";
import { KitMark } from "@/components/site/editorial-kit";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { pickPic, pickPics, resolvePic, distinctPics } from "./pool";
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

/** Board / practice / floor — seat ledger beside a boardroom plate. */
export function SeatTable({
  kicker,
  title,
  body,
  rows,
  image,
  imageAlt,
}: {
  kicker?: string;
  title: string;
  body: string;
  rows: { seat: string; who: string; line: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="seat-table">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {kicker ? <p className="eyebrow-gold">{kicker}</p> : null}
            <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">{body}</p>
            <div className="mt-12 border-t-2 border-foreground">
              {rows.map((r, i) => (
                <article
                  key={r.seat}
                  className="grid gap-3 border-b border-border py-7 sm:grid-cols-[7rem_1fr] sm:items-baseline"
                >
                  <p className="font-label text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                    <span className="mr-2 font-display text-lg normal-case tracking-normal text-burgundy/40">
                      <KitMark />
                    </span>
                    {r.seat}
                  </p>
                  <div>
                    <h3 className="font-display text-xl">{r.who}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.line}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <figure className="relative min-h-[22rem] lg:col-span-5">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span
              className="absolute -left-3 top-10 hidden h-28 w-1 bg-burgundy lg:block"
              aria-hidden
            />
            <figcaption className="absolute bottom-0 left-0 right-0 bg-burgundy/90 px-6 py-4 text-xs leading-relaxed text-white">
              Three seats, one decision. The chart above is where the appointment is actually
              judged.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/** 2×2 checkerboard of practice statements. */
export function CheckerPractices({
  kicker,
  title,
  cells,
  images,
}: {
  kicker: string;
  title: string;
  cells: { tag: string; title: string; body: string; href: Href }[];
  images?: { image: string; alt: string }[];
}) {
  const pics = distinctPics(title, cells.length, images);
  return (
    <section className="bg-background" data-testid="checker-practices">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-12 sm:py-16">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-12 grid gap-px bg-border sm:grid-cols-2">
          {cells.map((c, i) => {
            const p = pics[i % pics.length]!;
            const flip = i % 3 === 0 || i % 3 === 2;
            return (
              <A
                key={c.tag}
                href={c.href}
                className={`group grid bg-background sm:grid-cols-2 ${i % 2 === 1 ? "sm:[&>figure]:order-last" : ""}`}
              >
                <figure className="relative aspect-[4/3] overflow-hidden sm:aspect-auto sm:min-h-[16rem]">
                  <img decoding="async"
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </figure>
                <div className={`px-8 py-10 ${flip ? "bg-secondary" : "bg-background"} rounded-[1.25rem]`}>
                  <p className="font-label text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                    {c.tag}
                  </p>
                  <h3 className="mt-4 font-display text-2xl group-hover:text-burgundy">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                </div>
              </A>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Full-bleed dark statement with a single large photograph. */
export function DarkFolio({
  image,
  alt,
  kicker,
  title,
  body,
  href,
}: {
  image: string;
  alt: string;
  kicker: string;
  title: string;
  body: string;
  href?: Href;
}) {
  return (
    <section className="surface-ink">
      <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
        <div className="flex flex-col justify-center px-5 py-16 sm:px-10 sm:py-24 lg:col-span-5">
          <p className="eyebrow-invert">{kicker}</p>
          <h2 className="mt-5 font-display text-3xl leading-tight text-ink-foreground sm:text-5xl">
            {title}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-muted">{body}</p>
          {href ? (
            <A
              href={href}
              className="mt-8 inline-flex items-center gap-2 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy-bright"
            >
              {href.label}
            </A>
          ) : null}
        </div>
        <figure className="relative min-h-[22rem] lg:col-span-7">
          <img loading="lazy" decoding="async"
            src={image}
            alt={alt}
            className="no-reveal absolute inset-0 h-full w-full object-cover"
          />
        </figure>
      </div>
    </section>
  );
}

/* Rich-panel defaults: every glass panel carries a description, a CTA and a destination page. */
const PANEL_RICH: { match: RegExp; to: string; cta: string; body: string; kind: string }[] = [
  { match: /hospitality|hotel|retail/i, to: "/hospitality", cta: "Explore hospitality", kind: "Sector view", body: "General managers, F&B directors and rooms leadership appointed against operating reality, not brochure titles." },
  { match: /search|recommend|assessment|hiring|executive/i, to: "/capabilities/executive-search", cta: "Explore executive search", kind: "Practice", body: "A named market, a signed scorecard and a written recommendation from the person who will stand behind the appointment." },
  { match: /property|real estate|asset|investor|development/i, to: "/real-estate", cta: "Explore real estate", kind: "Practice", body: "Sales, leasing, property and facilities leadership that knows the asset in use, from listing rights to handover." },
  { match: /household|domestic|kerb|chauffeur|family/i, to: "/domestic-staffing", cta: "Explore household staffing", kind: "Practice", body: "Chauffeurs, house managers and private staff vetted, placed and supported to the standard a principal expects." },
  { match: /coaching|development|training|curriculum/i, to: "/capabilities/corporate-training", cta: "Explore training", kind: "Capability", body: "Programmes built around judgement under pressure, with curricula the firm can run on its own." },
  { match: /employee|relations|policy|law|compliance/i, to: "/capabilities/employee-relations", cta: "Explore employee relations", kind: "Capability", body: "Policy, process and records written so they hold up in a dispute, an audit or a regulator's review." },
  { match: /consult|strategy|professional|contracting|logistics|growth|scal/i, to: "/consultancy", cta: "Explore consultancy", kind: "Practice", body: "Board-level advisory and operating-model design for businesses scaling across emirates and free zones." },
];
const PANEL_FALLBACK = { to: "/about", cta: "Learn more", kind: "Insight", body: "How H-Hunters approaches this brief: named owners, written standards and evidence a board can rely on." };

const cap = (v: string) => (v ? v.charAt(0).toUpperCase() + v.slice(1) : v);

/** Bento of full-bleed photographic tiles with rich, linked frosted glass cards. */
export function FolioMosaic({
  kicker,
  title,
  plates,
}: {
  kicker: string;
  title: string;
  plates: {
    image: string;
    alt: string;
    caption: string;
    body?: string;
    date?: string;
    cta?: string;
    href?: Href;
  }[];
}) {
  if (plates.length < 3) return null;
  const tiles = plates.slice(0, 4);
  const span = [
    "md:col-span-7 md:row-span-2 min-h-[30rem]",
    "md:col-span-5 min-h-[18rem]",
    "md:col-span-5 min-h-[18rem]",
    "md:col-span-12 min-h-[20rem]",
  ];
  return (
    <section className="bg-background" data-testid="folio-mosaic">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-20 lg:px-8">
        <p className="font-label text-[0.72rem] font-bold uppercase tracking-[0.16em] text-burgundy">{kicker}</p>
        <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.08] text-burgundy sm:text-6xl">{title}</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-12 md:auto-rows-[18rem]">
          {tiles.map((t, i) => {
            const parts = t.caption.split(" · ");
            const tag = parts[0] || t.alt;
            const headline = cap(parts.length > 1 ? parts.slice(1).join(" · ") : t.alt);
            const rich = PANEL_RICH.find((r) => r.match.test(t.caption)) ?? PANEL_FALLBACK;
            const to = t.href?.to ?? rich.to;
            const params = t.href?.params;
            const cta = t.cta ?? t.href?.label ?? rich.cta;
            const body = t.body ?? rich.body;
            const big = i === 0 || i === 3;
            return (
              <Link
                key={t.caption + i}
                to={to}
                {...(params ? { params } : {})}
                resetScroll
                className={`group relative block overflow-hidden rounded-[1.75rem] bg-ink ${span[i]}`}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={t.image}
                  alt={t.alt}
                  className="no-reveal absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute left-5 top-5">
                  <GlassTag dark>{tag}</GlassTag>
                </span>
                <div className={`absolute inset-x-4 bottom-4 rounded-3xl p-5 sm:p-6 ${glass} ${i === 0 ? "sm:max-w-lg" : i === 3 ? "sm:max-w-2xl" : ""}`}>
                  <p className="font-label text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/70">
                    {rich.kind}
                    {t.date ? <span className="ml-2 font-medium normal-case tracking-normal">{t.date}</span> : null}
                  </p>
                  <h3 className="bcg-card-title mt-3">{headline}</h3>
                  <p className={`mt-4 text-base leading-relaxed text-ink/85 ${big ? "" : "line-clamp-4"}`}>{body}</p>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 font-label text-[0.68rem] font-bold uppercase tracking-[0.1em] text-white transition-colors group-hover:bg-burgundy-light">
                    {cta}
                    <KitMark />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Numbered findings — editorial rows with a stacked photo margin. */
export function FindingRows({
  kicker,
  title,
  items,
  image,
  imageAlt,
  grid = false,
}: {
  kicker: string;
  title: string;
  items: { title: string; body: string }[];
  image?: string;
  imageAlt?: string;
  grid?: boolean;
}) {
  const a = resolvePic(title, image, imageAlt);
  if (grid)
    return (
      <section className="bg-background" data-testid="finding-rows">
        <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-12 sm:py-16">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow-gold">{kicker}</p>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl">{title}</h2>
            </div>
            <figure className="relative aspect-[16/7] overflow-hidden lg:col-span-5">
              <img decoding="async" src={a.image} alt={a.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </figure>
          </div>
          <ol className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it, i) => (
              <li key={it.title} className="bg-background p-7 rounded-[1.25rem]">
                <span className="font-display text-3xl text-burgundy"><KitMark /></span>
                <h3 className="mt-4 font-display text-xl">{it.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  return (
    <section className="bg-secondary" data-testid="finding-rows">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow-gold">{kicker}</p>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl">{title}</h2>
              <span className="rule-gold mt-6" aria-hidden />
              <figure className="relative mt-10 aspect-[4/5] overflow-hidden rounded-2xl">
                <img decoding="async" src={a.image} alt={a.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" aria-hidden />
                <span className="absolute bottom-3 left-3 bg-burgundy px-4 py-2 font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white rounded-full">{items.length} findings</span>
              </figure>
            </div>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {items.map((it, i) => (
              <li key={it.title} className="rounded-2xl border border-border bg-background p-6 sm:p-7">
                <span className="font-display text-2xl text-burgundy"><KitMark /></span>
                <h3 className="mt-3 font-display text-xl leading-snug">{it.title}</h3>
                <p className="mt-3 text-[14px] leading-7 text-muted-foreground">{it.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function RoleLedger({
  kicker,
  title,
  body,
  groups,
  images,
}: {
  kicker: string;
  title: string;
  body?: string;
  groups: { label: string; rows: { title: string; line: string; href?: Href }[] }[];
  images?: { image: string; alt: string }[];
}) {
  const pics = distinctPics(title, groups.length, images);
  return (
    <section className="bg-background" data-testid="role-ledger">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-12 sm:py-16">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <span className="rule-gold mt-6" aria-hidden />
        {body ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">{body}</p>
        ) : null}
        <div className="mt-12">
          {groups.map((g, gi) => {
            const p = pics[gi % pics.length]!;
            return (
              <div key={g.label} className="mb-12 grid gap-8 last:mb-0 lg:grid-cols-12">
                <figure className="relative aspect-[4/3] overflow-hidden lg:col-span-3 lg:aspect-auto lg:min-h-[14rem]">
                  <img decoding="async"
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 bg-burgundy px-3 py-1.5 font-display text-sm text-white rounded-full">
                    <KitMark />
                  </span>
                </figure>
                <div className="lg:col-span-9">
                  <p className="font-label text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                    {g.label}
                  </p>
                  <ol className="mt-4 border-t border-border">
                    {g.rows.map((r) => {
                      const inner = (
                        <div className="grid gap-2 border-b border-border py-6 sm:grid-cols-[18rem_1fr] sm:items-baseline sm:gap-10">
                          <h3 className="font-sans text-base font-semibold">{r.title}</h3>
                          <p className="text-sm leading-relaxed text-muted-foreground">{r.line}</p>
                        </div>
                      );
                      return r.href ? (
                        <A key={r.title} href={r.href} className="block hover:bg-secondary">
                          {inner}
                        </A>
                      ) : (
                        <div key={r.title}>{inner}</div>
                      );
                    })}
                  </ol>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Dense institutional role register — grouped role names, no repeated filler. */
export function RoleDirectory({
  kicker,
  title,
  body,
  groups,
  image,
  imageAlt,
}: {
  kicker: string;
  title: string;
  body?: string;
  groups: { label: string; roles: string[] }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="role-directory">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-12 sm:py-16">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <span className="rule-gold mt-6" aria-hidden />
        {body ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">{body}</p>
        ) : null}
        <figure className="relative mt-10 h-56 w-full overflow-hidden sm:aspect-[21/7] sm:h-auto">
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
          <figcaption className="absolute bottom-6 left-6 font-display text-3xl text-white">
            {groups.reduce((n, g) => n + g.roles.length, 0)} roles · {groups.length} departments
          </figcaption>
        </figure>
        <div className="mt-10 border-t border-border">
          {groups.map((g, i) => (
            <div
              key={g.label}
              data-testid={`role-directory-group-${i}`}
              className="grid gap-6 border-b border-border py-8 md:grid-cols-[17rem_1fr] md:gap-12"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-display text-2xl leading-none text-burgundy/40">
                  <KitMark />
                </span>
                <h3 className="font-display text-lg leading-tight">{g.label}</h3>
              </div>
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {g.roles.map((r) => (
                  <li
                    key={r}
                    className="text-sm text-foreground before:mr-2 before:text-burgundy before:content-['—']"
                  >
                    {r}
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

/** Practice index — ledger under a wide editorial banner. */
export function PracticeIndex({
  kicker,
  title,
  headers,
  rows,
  image,
  imageAlt,
}: {
  kicker: string;
  title: string;
  headers?: [string, string];
  rows: { practice: string; why: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const [left, right] = headers ?? ["Practice", "Why it is on this page"];
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="practice-index">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="eyebrow-gold">{kicker}</p>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl">{title}</h2>
            <span className="rule-gold mt-6" aria-hidden />
          </div>
          <figure className="relative aspect-[21/9] overflow-hidden lg:col-span-7">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 bg-burgundy px-4 py-2 font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white rounded-full">
              {rows.length} practices
            </span>
          </figure>
        </div>
        <div className="mt-12">
          <div className="grid border-b-2 border-foreground pb-3 sm:grid-cols-[4rem_16rem_1fr]">
            <span />
            <p className="font-label text-[0.58rem] font-semibold uppercase tracking-[0.2em]">
              {left}
            </p>
            <p className="font-label text-[0.58rem] font-semibold uppercase tracking-[0.2em]">
              {right}
            </p>
          </div>
          {rows.map((r, i) => (
            <article
              key={r.practice}
              className="grid gap-2 border-b border-border py-7 hover:bg-secondary sm:grid-cols-[4rem_16rem_1fr] sm:items-baseline"
            >
              <span className="font-display text-lg text-burgundy">
                <KitMark />
              </span>
              <h3 className="font-display text-lg">{r.practice}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{r.why}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Engagement steps — image-led rounded cards with glass tags (no numbering). */
export function ValueFlow({
  kicker,
  title,
  steps,
  image,
  imageAlt,
  images,
}: {
  kicker: string;
  title: string;
  steps: { tag: string; title: string; body: string }[];
  image?: string;
  imageAlt?: string;
  images?: { image: string; alt: string }[];
}) {
  const lead = resolvePic(title, image, imageAlt);
  const rest = pickPics(title + kicker, 3);
  const shots = images && images.length ? images : [lead, ...rest];
  const list = steps.slice(0, 4);
  return (
    <section className="bg-[oklch(0.955_0.02_14)]" data-testid="value-flow">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-20 lg:px-8">
        <p className="font-label text-[0.72rem] font-bold uppercase tracking-[0.16em] text-burgundy">{kicker}</p>
        <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.08] text-burgundy sm:text-6xl">{title}</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((s, i) => {
            const last = i === list.length - 1;
            const pic = shots[i % shots.length]!;
            return (
              <article
                key={s.title}
                className={`flex flex-col overflow-hidden rounded-[1.75rem] ${last ? "bg-burgundy text-white" : "bg-white"}`}
              >
                <figure className="relative aspect-[4/3] overflow-hidden">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={pic.image}
                    alt={pic.alt}
                    className="no-reveal absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4">
                    <GlassTag dark={!last}>{s.tag}</GlassTag>
                  </span>
                </figure>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className={`font-display text-2xl leading-tight ${last ? "text-white" : "text-burgundy"}`}>{s.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${last ? "text-white/85" : "text-muted-foreground"}`}>
                    {s.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Dark numbered findings — register beside a full-height photograph. */
export function DarkFindings({
  kicker,
  title,
  items,
  image,
  imageAlt,
}: {
  kicker: string;
  title: string;
  items: { title: string; body: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="surface-ink" data-testid="dark-findings">
      <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
        <figure className="relative min-h-[22rem] lg:col-span-5">
          <img decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className="no-reveal absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[oklch(0.155_0.01_18)] via-transparent to-transparent lg:bg-gradient-to-l"
            aria-hidden
          />
          <figcaption className="absolute bottom-8 left-8 right-8">
            <span className="font-display text-7xl leading-none text-burgundy-bright sm:text-8xl">
              {String(items.length).padStart(2, "0")}
            </span>
            <p className="mt-2 font-label text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-white/70">
              {kicker}
            </p>
          </figcaption>
        </figure>
        <div className="px-5 py-12 sm:py-16 lg:col-span-7 lg:pl-14">
          <p className="eyebrow-invert">{kicker}</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl text-ink-foreground sm:text-5xl">
            {title}
          </h2>
          <span className="rule-gold mt-6" aria-hidden />
          <ol className="mt-12 grid gap-px bg-ink-muted/15 sm:grid-cols-2">
            {items.map((it, i) => (
              <li key={it.title} className="bg-ink p-7 transition-colors hover:bg-ink-muted/10 rounded-[1.25rem]">
                <span className="font-display text-3xl leading-none text-burgundy-bright">
                  <KitMark />
                </span>
                <h3 className="mt-4 font-display text-xl text-ink-foreground">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{it.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Dark vetting board — photographic plate, heading, verified checklist. */
export function VettingBoard({
  kicker,
  title,
  body,
  items,
  image,
  imageAlt,
  cta,
}: {
  kicker: string;
  title: string;
  body: string;
  items: string[];
  image: string;
  imageAlt: string;
  cta?: ReactNode;
}) {
  return (
    <section className="surface-ink-gradient" data-testid="vetting-board">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow-invert">{kicker}</p>
            <h2 className="mt-4 font-display text-3xl text-ink-foreground sm:text-5xl">{title}</h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 leading-relaxed text-ink-muted">{body}</p>
            <figure className="relative mt-10 aspect-[4/3] overflow-hidden">
              <img decoding="async"
                src={image}
                alt={imageAlt}
                loading="lazy"
                className="no-reveal absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute left-3 top-3 bg-burgundy px-3 py-1.5 font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white rounded-full">
                {items.length} checks
              </span>
            </figure>
            {cta ? <div className="mt-10">{cta}</div> : null}
          </div>
          <ol className="lg:col-span-7 lg:pt-4">
            {items.map((it, i) => (
              <li
                key={it}
                className="grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-t border-ink-muted/20 py-5 last:border-b"
              >
                <span className="font-display text-lg text-ink-muted">
                  <KitMark />
                </span>
                <p className="text-sm leading-relaxed text-ink-foreground">{it}</p>
                <span className="flex h-7 w-7 items-center justify-center border border-burgundy-bright/60 text-burgundy-bright rounded-full">
                  <Check className="h-3.5 w-3.5" />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Dark large-type close band. */
export function InkClose({
  title,
  body,
  primary,
  secondary,
  image,
  imageAlt,
}: {
  title: string;
  body: string;
  primary: Href;
  secondary?: Href;
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="relative overflow-hidden surface-ink-gradient" data-testid="ink-close">
      <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
        <div className="px-5 py-12 sm:py-16 lg:col-span-7">
          <h2 className="max-w-3xl font-display text-3xl text-ink-foreground sm:text-5xl">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted">{body}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <A
              href={primary}
              className="inline-flex items-center gap-2 bg-burgundy px-6 py-3 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy-foreground rounded-full"
            >
              {primary.label}
            </A>
            {secondary ? (
              <A
                href={secondary}
                className="inline-flex items-center gap-2 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy-bright"
              >
                {secondary.label}
              </A>
            ) : null}
          </div>
        </div>
        <figure className="relative min-h-[16rem] lg:col-span-5">
          <img decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className="no-reveal absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[oklch(0.14_0.012_16)] via-transparent to-transparent lg:bg-gradient-to-l"
            aria-hidden
          />
        </figure>
      </div>
    </section>
  );
}

/** Dense featured collections grid — campaign-density collections with institutional burgundy. */
export function FeaturedCollections({
  kicker = "Featured practices and collections",
  title,
  items,
}: {
  kicker?: string;
  title?: string;
  items: {
    tag: string;
    title: string;
    body?: string;
    image: string;
    alt: string;
    href: Href;
    tone?: "dark" | "light" | "burgundy";
  }[];
}) {
  return (
    <section className="bg-background" data-testid="featured-collections">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-14 sm:py-20">
        <p className="eyebrow-gold">{kicker}</p>
        {title ? (
          <h2 className="mt-3 max-w-3xl font-display text-3xl leading-[1.08] sm:text-4xl">{title}</h2>
        ) : null}
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <A
              key={item.title}
              href={item.href}
              className="group relative flex min-h-[20rem] flex-col overflow-hidden rounded-md"
            >
              <img
                decoding="async"
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div
                className={
                  item.tone === "burgundy"
                    ? "absolute inset-0 bg-gradient-to-t from-[oklch(0.2_0.09_14)] via-[oklch(0.2_0.09_14)/0.5] to-transparent"
                    : "absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                }
                aria-hidden
              />
              <div className="relative z-10 mt-auto flex flex-1 flex-col justify-end p-5">
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-white/65">
                  {item.tag}
                </p>
                <h3 className="mt-2 font-display text-lg leading-snug text-white sm:text-xl">
                  {item.title}
                </h3>
                {item.body ? (
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-white/70">
                    {item.body}
                  </p>
                ) : null}
                <span className="mt-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-burgundy text-burgundy-foreground transition-transform group-hover:translate-x-0.5">
                  <span aria-hidden className="text-sm">→</span>
                </span>
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Client impact — full-bleed image with floating institutional card (institutional density). */
export function ClientImpact({
  kicker = "Client impact",
  title,
  body,
  href,
  image,
  imageAlt,
  sideImage,
  sideAlt,
}: {
  kicker?: string;
  title: string;
  body: string;
  href: Href;
  image: string;
  imageAlt: string;
  sideImage?: string;
  sideAlt?: string;
}) {
  return (
    <section className="bg-background" data-testid="client-impact">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-12 sm:py-16">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <div className="relative min-h-[26rem] overflow-hidden rounded-md lg:col-span-8 lg:min-h-[32rem]">
            <img
              decoding="async"
              src={image}
              alt={imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/75 to-transparent p-6 pt-20 sm:p-8 sm:pt-24">
              <div className="max-w-md">
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-white/70">
                  {kicker}
                </p>
                <h3 className="mt-2.5 font-display text-xl leading-snug text-white sm:text-2xl">
                  {title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-white/80">{body}</p>
                <A
                  href={href}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 font-label text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-burgundy-foreground transition-colors hover:bg-burgundy-bright"
                >
                  {href.label}
                  <span aria-hidden>→</span>
                </A>
              </div>
            </div>
          </div>
          {sideImage ? (
            <figure className="relative hidden min-h-[26rem] overflow-hidden rounded-md lg:col-span-4 lg:block lg:min-h-[32rem]">
              <img
                decoding="async"
                src={sideImage}
                alt={sideAlt ?? ""}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** Related expertise — split media cards, dense institutional. */
export function RelatedExpertise({
  kicker = "Explore related expertise",
  items,
}: {
  kicker?: string;
  items: {
    kind: string;
    title: string;
    image: string;
    alt: string;
    href: Href;
  }[];
}) {
  return (
    <section className="bg-background" data-testid="related-expertise">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-14 sm:py-20">
        <p className="eyebrow-gold">{kicker}</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl">Related expertise</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <A
              key={item.title}
              href={item.href}
              className="group block overflow-hidden rounded-xl border border-border bg-background shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  decoding="async"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5">
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  {item.kind}
                </p>
                <h3 className="mt-2.5 font-display text-lg leading-snug text-foreground">
                  {item.title}
                </h3>
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Careers band — light institutional. */
export function CareersBand({
  kicker = "H-Hunters careers",
  title = "Go beyond the expected",
  body = "We help clients do exceptional work and unlock the potential of those who advance organisations. Join us — and you can too.",
  primary,
  secondary,
  image,
  imageAlt,
}: {
  kicker?: string;
  title?: string;
  body?: string;
  primary: Href;
  secondary?: Href;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="bg-background" data-testid="careers-band">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-12 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow-gold">{kicker}</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">{body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <A
                href={primary}
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-transparent px-6 py-3 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-burgundy hover:text-burgundy"
              >
                {primary.label}
                <span aria-hidden>↗</span>
              </A>
              {secondary ? (
                <A
                  href={secondary}
                  className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy-foreground transition-colors hover:bg-burgundy-bright"
                >
                  {secondary.label}
                  <span aria-hidden>↗</span>
                </A>
              ) : null}
            </div>
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden rounded-sm lg:col-span-6">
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

/** Practice / product library strip. */
export function PracticeLibrary({
  kicker = "H-Hunters practice library",
  title = "Industry-grade approaches designed for high-stakes mandates.",
  body = "Our practices are built for durable appointments and operating systems boards can fund. Explore a selection below — or the full portfolio.",
  items,
  cta,
}: {
  kicker?: string;
  title?: string;
  body?: string;
  items: {
    title: string;
    image: string;
    alt: string;
    href: Href;
  }[];
  cta?: Href;
}) {
  return (
    <section className="bg-background" data-testid="practice-library">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow-gold">{kicker}</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{body}</p>
          </div>
          {cta ? (
            <A
              href={cta}
              className="shrink-0 font-label text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-burgundy underline-offset-4 hover:underline"
            >
              {cta.label}
            </A>
          ) : null}
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <A
              key={item.title}
              href={item.href}
              className="group relative aspect-[3/4] overflow-hidden rounded-sm"
            >
              <img
                decoding="async"
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-lg leading-snug text-white sm:text-xl">
                  {item.title}
                </h3>
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Newsletter / featured insights banner. */
export function FeaturedInsightsBanner({
  kicker = "Newsletter",
  title: titleIn = "Sign up for our newsletter",
  placeholder = "Email*",
}: {
  kicker?: string;
  title?: string;
  placeholder?: string;
}) {
  const title = useUniq(titleIn);
  return (
    <section className="bg-[oklch(0.55_0.08_220)]" data-testid="featured-insights-banner">
      <div className="mx-auto flex max-w-[100rem] flex-col items-center gap-6 px-5 py-12 sm:flex-row sm:justify-center sm:gap-10 sm:px-8 sm:py-14 lg:gap-14">
        <p className="shrink-0 text-center text-lg font-medium text-white sm:text-left sm:text-xl">
          {title}
        </p>
        <form
          className="flex w-full max-w-xl flex-col gap-2 sm:flex-row sm:items-start sm:gap-3"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="flex-1">
            <label className="mb-1 block text-[0.7rem] text-white/90" htmlFor="newsletter-email">
              {placeholder}
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder=""
              aria-label="Email address"
              className="h-11 w-full border-0 bg-white px-4 text-sm text-foreground outline-none"
            />
            <label className="mt-2 flex items-start gap-2 text-left">
              <input type="checkbox" required className="mt-0.5 h-3.5 w-3.5 accent-ink" />
              <span className="text-[0.65rem] leading-snug text-white/80">
                *I have read the privacy notice and agree to receive emails.
              </span>
            </label>
          </div>
          <button
            type="submit"
            className="mt-5 h-11 shrink-0 bg-ink px-6 text-sm font-semibold text-white transition hover:bg-ink/90 sm:mt-6"
          >
            Sign up
          </button>
        </form>
      </div>
    </section>
  );
}

/** News & insights article grid. */
export function NewsInsightsGrid({
  kicker = "News and Insights",
  intro = "We dig deep to uncover the latest perspectives in an ever-changing landscape. Ideas and evidence on the challenges facing CEOs and senior leaders — today and tomorrow.",
  items,
}: {
  kicker?: string;
  intro?: string;
  items: {
    tag: string;
    date?: string;
    title: string;
    body?: string;
    image: string;
    alt: string;
    href: Href;
    kind?: "article" | "slideshow";
  }[];
}) {
  return (
    <section className="bg-background" data-testid="news-insights-grid">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-12 sm:py-16">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl">{kicker}</h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">{intro}</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <A
              key={item.title}
              href={item.href}
              className="group relative flex min-h-[22rem] flex-col overflow-hidden rounded-sm"
            >
              <img
                decoding="async"
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" aria-hidden />
              <div className="relative z-10 flex flex-1 flex-col justify-between p-5">
                <span className="inline-flex self-start rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                  {item.tag}
                </span>
                <div>
                  {item.date ? (
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/60">
                      {item.kind === "slideshow" ? "Slideshow" : "Article"} · {item.date}
                    </p>
                  ) : null}
                  <h3 className="mt-2 font-display text-lg leading-snug text-white sm:text-xl">
                    {item.title}
                  </h3>
                  {item.body ? (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/70">
                      {item.body}
                    </p>
                  ) : null}
                </div>
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Full-bleed institutional promo band — dark surface, large type, single CTA. */
export function PromoBand({
  kicker,
  title,
  body,
  href,
  image,
  imageAlt,
}: {
  kicker?: string;
  title: string;
  body: string;
  href: Href;
  image?: string;
  imageAlt?: string;
  invert?: boolean;
}) {
  return (
    <section className="bg-secondary/40" data-testid="promo-band">
      <div className="mx-auto max-w-[100rem] px-5 py-12 lg:px-8 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className={image ? "lg:col-span-5" : "lg:col-span-12"}>
            {kicker ? (
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-burgundy">{kicker}</p>
            ) : null}
            <h2 className="mt-3 font-display text-3xl leading-[1.08] text-foreground sm:text-4xl">{title}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
            <A
              href={href}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-burgundy-foreground transition-colors hover:bg-burgundy-bright"
            >
              {href.label}
              <span aria-hidden>→</span>
            </A>
          </div>
          {image ? (
            <figure className="relative aspect-[16/10] overflow-hidden rounded-lg lg:col-span-7">
              <img decoding="async" src={image} alt={imageAlt ?? ""} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/**
 * Promo mosaic — one large left panel + two stacked right panels.
 * Institutional burgundy treatment.
 * items[0] = large left; items[1], items[2] = stacked right.
 */
export function SplitPromo({
  items,
}: {
  items: {
    kicker: string;
    title: string;
    href: Href;
    image: string;
    alt: string;
    tone?: "light" | "dark" | "burgundy";
  }[];
}) {
  const primary = items[0];
  const secondary = items.slice(1, 3);
  if (!primary) return null;

  const overlay = (tone?: string) =>
    tone === "burgundy"
      ? "absolute inset-0 bg-gradient-to-t from-[oklch(0.18_0.09_14)] via-[oklch(0.18_0.09_14)/0.5] to-transparent"
      : tone === "light"
        ? "absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
        : "absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent";

  return (
    <section className="bg-background" data-testid="split-promo">
      <div className="mx-auto max-w-[100rem] px-5 py-10 lg:px-8 sm:py-12">
        <div className="grid gap-3 lg:grid-cols-12 lg:gap-4">
          {/* Large left panel */}
          <A
            href={primary.href}
            className="group relative flex min-h-[22rem] flex-col overflow-hidden rounded-lg lg:col-span-7 lg:min-h-[28rem]"
          >
            <img
              decoding="async"
              src={primary.image}
              alt={primary.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className={overlay(primary.tone ?? "dark")} aria-hidden />
            <div className="relative z-10 mt-auto p-6 sm:p-8">
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-white/65">
                {primary.kicker}
              </p>
              <h3 className="mt-3 max-w-md font-display text-2xl leading-[1.12] text-white sm:text-3xl lg:text-[2rem]">
                {primary.title}
              </h3>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 font-label text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-burgundy-foreground transition-colors group-hover:bg-burgundy-bright">
                {primary.href.label}
                <span aria-hidden>→</span>
              </span>
            </div>
          </A>

          {/* Stacked right panels */}
          <div className="flex flex-col gap-3 lg:col-span-5 lg:gap-4">
            {secondary.map((item) => (
              <A
                key={item.title}
                href={item.href}
                className="group relative flex min-h-[11rem] flex-1 flex-col overflow-hidden rounded-lg lg:min-h-0"
              >
                <img
                  decoding="async"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className={overlay(item.tone ?? "dark")} aria-hidden />
                <div className="relative z-10 mt-auto flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-white/60">
                      {item.kicker}
                    </p>
                    <h3 className="mt-2 max-w-xs font-display text-lg leading-snug text-white sm:text-xl">
                      {item.title}
                    </h3>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 font-label text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-burgundy-foreground transition-colors group-hover:bg-burgundy-bright">
                    {item.href.label}
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </A>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Feature panel — eyebrow, large title, body, CTA + media.
 * Used for "new feature" / institute-style bands.
 */
export function FeaturePromo({
  eyebrow,
  title,
  body,
  href,
  image,
  imageAlt,
  mediaRight = true,
}: {
  eyebrow?: string;
  title: string;
  body: string;
  href: Href;
  image: string;
  imageAlt: string;
  mediaRight?: boolean;
}) {
  return (
    <section className="bg-secondary/40" data-testid="feature-promo">
      <div className="mx-auto max-w-[100rem] px-5 py-12 lg:px-8 sm:py-16">
        <div
          className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-12 ${
            mediaRight ? "" : "direction-rtl"
          }`}
        >
          <div className={`lg:col-span-5 ${mediaRight ? "" : "lg:order-2"}`}>
            {eyebrow ? (
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-burgundy">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="mt-3 font-display text-3xl leading-[1.08] text-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
            <A
              href={href}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-burgundy-foreground transition-colors hover:bg-burgundy-bright"
            >
              {href.label}
              <span aria-hidden>→</span>
            </A>
          </div>
          <figure
            className={`relative aspect-[16/10] overflow-hidden rounded-lg lg:col-span-7 ${
              mediaRight ? "" : "lg:order-1"
            }`}
          >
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

/**
 * Portrait tablet cards — media dominant, content footer.
 */
export function TabletGrid({
  kicker,
  title,
  items,
}: {
  kicker?: string;
  title?: string;
  items: {
    tag?: string;
    title: string;
    body?: string;
    image: string;
    alt: string;
    href: Href;
  }[];
}) {
  return (
    <section className="bg-background" data-testid="tablet-grid">
      <div className="mx-auto max-w-[100rem] px-5 py-12 lg:px-8 sm:py-16">
        {kicker ? <p className="eyebrow-gold">{kicker}</p> : null}
        {title ? (
          <h2 className="mt-3 max-w-2xl font-display text-3xl leading-[1.08] sm:text-4xl">{title}</h2>
        ) : null}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <A
              key={item.title}
              href={item.href}
              className="group flex flex-col overflow-hidden rounded-[1.25rem] border border-border/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  decoding="async"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                {item.tag ? (
                  <span className="absolute left-3 top-3 rounded-full bg-white px-3.5 py-1.5 font-label text-[0.62rem] font-bold uppercase tracking-[0.14em] text-foreground">
                    {item.tag}
                  </span>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl leading-snug text-foreground">
                  {item.title}
                </h3>
                {item.body ? (
                  <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                ) : null}
                <span className="mt-auto flex items-center justify-between pt-6 font-label text-[0.68rem] font-bold uppercase tracking-[0.14em] text-burgundy">
                  {item.href.label}
                  <span className="grid size-9 place-items-center rounded-full bg-burgundy text-burgundy-foreground transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
                </span>
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Dense stats tablet row — institutional metrics strip.
 */
export function StatsTablet({
  items,
  dark = false,
}: {
  items: { value: string; label: string }[];
  dark?: boolean;
}) {
  return (
    <section
      className={dark ? "surface-ink" : "bg-secondary/50"}
      data-testid="stats-tablet"
    >
      <div className="mx-auto max-w-[100rem] px-5 py-10 lg:px-8 sm:py-12">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {items.map((s) => (
            <div key={s.label}>
              <dt
                className={`font-display text-3xl font-medium sm:text-4xl ${
                  dark ? "text-ink-foreground" : "text-foreground"
                }`}
              >
                {s.value}
              </dt>
              <dd
                className={`mt-2 text-[0.58rem] font-semibold uppercase tracking-[0.18em] ${
                  dark ? "text-ink-muted" : "text-muted-foreground"
                }`}
              >
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   institutional density institutional layers (layout patterns only).
   H-Hunters burgundy / paper / ink — never institutional blue.
   ───────────────────────────────────────────────────────────── */

/** Elevated center capability triad — "capability triad" density. */
export function CapabilityTriad({
  kicker = "How we work with clients",
  title = "Turn the hardest people decisions into defensible moves.",
  items,
}: {
  kicker?: string;
  title?: string;
  items: {
    title: string;
    body: string;
    href: Href;
    image: string;
    alt: string;
    elevated?: boolean;
  }[];
}) {
  return (
    <section className="surface-ink" data-testid="capability-triad">
      <div className="mx-auto max-w-[100rem] px-5 py-20 sm:py-24 lg:px-8">
        <p className="text-center text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">
          {kicker}
        </p>
        <h2 className="mx-auto mt-5 max-w-4xl text-center font-display text-4xl leading-[1.08] text-ink-foreground sm:text-5xl lg:text-[3.25rem]">
          {title}
        </h2>
        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {items.map((item) => (
            <A
              key={item.title}
              href={item.href}
              className={
                item.elevated
                  ? "group flex flex-col overflow-hidden rounded-[1.25rem] bg-background text-foreground shadow-xl ring-1 ring-white/10"
                  : "group flex flex-col overflow-hidden rounded-[1.25rem] bg-ink-muted/20 text-ink-foreground ring-1 ring-ink-muted/30"
              }
            >
              <div className="relative aspect-[16/11] overflow-hidden sm:aspect-[4/3]">
                <img
                  decoding="async"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <h3
                  className={`font-display text-2xl leading-snug ${
                    item.elevated ? "text-foreground" : "text-ink-foreground"
                  }`}
                >
                  {item.title}
                  <span className="ml-1.5 opacity-60">→</span>
                </h3>
                <p
                  className={`mt-4 text-[15px] leading-relaxed ${
                    item.elevated ? "text-muted-foreground" : "text-ink-muted"
                  }`}
                >
                  {item.body}
                </p>
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Survey / research split — large serif title + abstract image. */
export function ResearchSplit({
  kicker = "Latest research",
  tag = "Brief",
  title,
  body,
  href,
  image,
  imageAlt,
}: {
  kicker?: string;
  tag?: string;
  title: string;
  body: string;
  href: Href;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="bg-background" data-testid="research-split">
      <div className="mx-auto max-w-[100rem] px-5 py-12 sm:py-14 lg:px-8">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          {kicker}
        </p>
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <figure className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <img
              decoding="async"
              src={image}
              alt={imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 font-label text-[0.62rem] font-bold uppercase tracking-[0.16em] text-foreground">{tag}</span>
          </figure>
          <div>
            <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
              {tag}
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.08] text-foreground sm:text-4xl lg:text-[2.5rem]">
              <A href={href} className="hover:text-burgundy">
                {title}
                <span className="ml-2 text-burgundy">→</span>
              </A>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
              {body}
            </p>
            <A
              href={href}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 font-label text-[0.68rem] font-bold uppercase tracking-[0.16em] text-burgundy-foreground transition-colors hover:bg-burgundy-light"
            >
              {href.label} <span aria-hidden>→</span>
            </A>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Interview / perspective list — thumbnail + type + title + date. */
export function InterviewList({
  kicker = "Perspectives",
  items,
}: {
  kicker?: string;
  items: {
    type: string;
    title: string;
    date: string;
    body: string;
    image: string;
    alt: string;
    href: Href;
  }[];
}) {
  return (
    <section className="bg-background" data-testid="interview-list">
      <div className="mx-auto max-w-[100rem] px-5 py-12 sm:py-14 lg:px-8">
        <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          {kicker}
        </p>
        <ul className="mt-8 divide-y divide-border">
          {items.map((item) => (
            <li key={item.title}>
              <A
                href={item.href}
                className="group grid gap-5 py-7 sm:grid-cols-[180px_1fr] sm:items-start sm:gap-8"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-md sm:aspect-[4/3]">
                  <img
                    decoding="async"
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div>
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {item.type}
                  </p>
                  <h3 className="mt-2 font-display text-xl leading-snug text-foreground group-hover:text-burgundy sm:text-2xl">
                    {item.title}
                    <span className="ml-1 text-burgundy opacity-70">→</span>
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground/70">{item.date}</span>
                    {" — "}
                    {item.body}
                  </p>
                </div>
              </A>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Dark institutes / practice reports grid. */
export function InstitutesGrid({
  kicker = "Practice institutes",
  items,
}: {
  kicker?: string;
  items: {
    tag: string;
    title: string;
    body: string;
    date?: string;
    image: string;
    alt: string;
    href: Href;
    cta?: string;
  }[];
}) {
  return (
    <section className="surface-ink" data-testid="institutes-grid">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-16 lg:px-8">
        <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">
          {kicker}
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col overflow-hidden rounded-lg bg-background text-foreground"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  decoding="async"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 rounded bg-burgundy px-2.5 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.16em] text-white">
                  {item.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-lg leading-snug">
                  <A href={item.href} className="hover:text-burgundy">
                    {item.title}
                  </A>
                </h3>
                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-muted-foreground line-clamp-3">
                  {item.body}
                </p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
                  {item.date ? (
                    <span className="text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">{item.date}</span>
                  ) : <span />}
                  <A
                    href={item.href}
                    className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-burgundy"
                  >
                    {item.cta ?? "Read"} →
                  </A>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Full-bleed impact band — three equal cards on solid field. */
export function ImpactBand({
  kicker = "Client impact",
  title,
  items,
}: {
  kicker?: string;
  title: string;
  items: {
    title: string;
    body: string;
    href: Href;
    image: string;
    alt: string;
  }[];
}) {
  return (
    <section className="bg-burgundy" data-testid="impact-band">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-3 border-b border-burgundy-foreground/20 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-burgundy-foreground/60">
              {kicker}
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl leading-[1.1] text-burgundy-foreground sm:text-4xl">
              {title}
            </h2>
          </div>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {items.map((item) => {
            const [head, tag] = item.title.split(" · ");
            return (
              <A
                key={item.title}
                href={item.href}
                className="group flex flex-col overflow-hidden rounded-[1.5rem] bg-white/10 p-3 ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.1rem]">
                  <img
                    decoding="async"
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white px-3.5 py-1.5 font-label text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink">
                    {tag ?? "Impact"}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-display text-2xl leading-snug text-burgundy-foreground">{head}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-burgundy-foreground/80">{item.body}</p>
                  <span className="mt-auto flex items-center justify-between pt-6 font-label text-[0.68rem] font-bold uppercase tracking-[0.14em] text-burgundy-foreground">
                    {item.href.label}
                    <span className="grid size-9 place-items-center rounded-full bg-white text-burgundy transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
                  </span>
                </div>
              </A>
            );
          })}
        </div>
      </div>
    </section>
  );
}


export function CareersSplit({
  kicker = "Careers",
  title = "Looking for your next move?",
  body = "We look for people energised by the same things as our clients: judgement under pressure, real impact, and the discipline to name the market before naming a candidate.",
  primary,
  secondary,
  image,
  imageAlt,
}: {
  kicker?: string;
  title?: string;
  body?: string;
  primary: Href;
  secondary?: Href;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="bg-background" data-testid="careers-split">
      <div className="mx-auto grid max-w-[100rem] items-center gap-10 px-5 py-14 sm:py-16 md:px-8 lg:grid-cols-2 lg:gap-14 lg:px-10">
        <div>
          <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            {kicker}
          </p>
          <h2 className="mt-4 font-display text-3xl leading-[1.08] text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            {body}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <A
              href={primary}
              className="inline-flex items-center rounded-md bg-burgundy px-6 py-3 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-burgundy-foreground"
            >
              {primary.label}
            </A>
            {secondary ? (
              <A
                href={secondary}
                className="inline-flex items-center rounded-md border border-border px-6 py-3 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-foreground"
              >
                {secondary.label}
              </A>
            ) : null}
          </div>
        </div>
        <figure className="relative">
          <div className="absolute -right-3 -top-3 h-16 w-16 rounded-sm bg-burgundy/90 sm:h-20 sm:w-20" aria-hidden />
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <img
              decoding="async"
              src={image}
              alt={imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
