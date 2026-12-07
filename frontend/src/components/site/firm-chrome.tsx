import { KitMark } from "@/components/site/editorial-kit";
import type { ReactNode } from "react";
import { resolvePic } from "./pool";
import { Link, useRouterState } from "@tanstack/react-router";
import { chipsFor } from "@/lib/page-copy";

/**
 * H-Hunters institutional visual system — inspired by the analytical discipline
 * of leading management consultancies. Signature element: DARK ROYAL BURGUNDY
 * topographic wave systems, numbered frameworks, capability matrices and
 * architectural statement bands. Colour is driven entirely by design tokens.
 */

/* ----------------------------------------------------------------------------
 * BurgundyWaves — layered topographic line system.
 * Purely decorative; absolutely positioned to sit behind/beside content.
 * `tone` controls stroke colour for placement over light or dark surfaces.
 * -------------------------------------------------------------------------- */
export function BurgundyWaves({
 tone = "light",
 className = "",
 density = 9,
 spheres = false,
}: {
 tone?: "light" | "dark" | "onImage";
 className?: string;
 density?: number;
 spheres?: boolean;
}) {
 const stroke =
 tone === "dark"
 ? "var(--color-burgundy-bright)"
 : tone === "onImage"
 ? "var(--color-burgundy-light)"
 : "var(--color-burgundy)";
 const baseOpacity = tone === "light" ? 0.5 : 0.85;
 const lines = Array.from({ length: density });

 return (
 <div
 className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
 aria-hidden
 >
 <svg
 className="wave-drift h-full w-full"
 viewBox="0 0 1200 600"
 fill="none"
 preserveAspectRatio="xMidYMid slice"
 >
 {lines.map((_, i) => {
 const offset = i * (300 / density);
 const y = 120 + offset;
 const op = baseOpacity * (1 - i / (density * 1.7));
 return (
 <path
 key={i}
 d={`M-100 ${y} C 200 ${y - 90}, 380 ${y + 110}, 620 ${y + 10} S 1040 ${y - 120}, 1340 ${y - 20}`}
 stroke={stroke}
 strokeWidth={i % 3 === 0 ? 1.4 : 0.8}
 strokeOpacity={op}
 />
 );
 })}
 {spheres &&
 [
 [300, 180, 15],
 [560, 300, 22],
 [840, 230, 12],
 [980, 360, 18],
 ].map(([cx, cy, r], i) => (
 <circle
 key={`s${i}`}
 cx={cx}
 cy={cy}
 r={r}
 fill="none"
 stroke={stroke}
 strokeWidth={1}
 strokeOpacity={baseOpacity * 0.7}
 />
 ))}
 </svg>
 </div>
 );
}

/* Thin full-width divider carrying a single flowing burgundy line. */
export function WaveRule({ tone = "light" }: { tone?: "light" | "dark" }) {
 const stroke = tone === "dark" ? "var(--color-burgundy-bright)" : "var(--color-burgundy)";
 return (
 <svg
 className="h-10 w-full"
 viewBox="0 0 1200 40"
 fill="none"
 preserveAspectRatio="none"
 aria-hidden
 >
 <path
 d="M0 20 C 200 2, 360 38, 600 20 S 1000 2, 1200 20"
 stroke={stroke}
 strokeWidth="1.2"
 strokeOpacity="0.55"
 />
 <path
 d="M0 26 C 220 10, 380 44, 600 26 S 1000 10, 1200 26"
 stroke={stroke}
 strokeWidth="0.8"
 strokeOpacity="0.3"
 />
 </svg>
 );
}

/* ----------------------------------------------------------------------------
 * WaveSection — a white editorial section with a burgundy wave flowing behind
 * a large serif statement. One of H-Hunters' distinctive signatures.
 * -------------------------------------------------------------------------- */
export function WaveSection({
 eyebrow,
 title,
 body,
 markers,
 image,
 imageAlt,
}: {
 eyebrow: string;
 title: string;
 body?: string;
 markers?: { k: string; v: string }[];
 image?: string;
 imageAlt?: string;
}) {
 const pic = resolvePic(title, image, imageAlt);
 return (
 <section className="relative overflow-hidden bg-background" data-testid="wave-section">
 <BurgundyWaves tone="light" density={11} spheres className="opacity-70" />
 <div className="relative mx-auto max-w-[100rem] px-5 lg:px-8 py-24 sm:py-28">
 <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
 <div className="max-w-3xl lg:col-span-7">
 <p className="eyebrow-gold">{eyebrow}</p>
 <h2 className="mt-5 font-display text-3xl leading-[1.08] sm:text-5xl">{title}</h2>
 <span className="rule-gold mt-7" aria-hidden />
 {body && <p className="mt-7 text-lg leading-relaxed text-muted-foreground">{body}</p>}
 </div>
 <figure className="relative aspect-[4/3] overflow-hidden lg:col-span-5">
 <img decoding="async"
 src={pic.image}
 alt={pic.alt}
 loading="lazy"
 className="absolute inset-0 h-full w-full object-cover"
 />
 <span
 className="absolute -bottom-3 -left-3 h-24 w-24 border-2 border-burgundy"
 aria-hidden
 />
 </figure>
 </div>
 {markers && (
 <div className="mt-16 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
 {markers.map((m, i) => (
 <div
 key={m.k}
 className={`px-6 py-8 ${i === 0 ? "bg-burgundy text-white" : "bg-background"} rounded-[1.25rem]`}
 >
 <p className="font-display text-4xl leading-none">{m.v}</p>
 <p
 className={`mt-3 text-[0.62rem] uppercase tracking-[0.24em] ${i === 0 ? "text-white/70" : "text-muted-foreground"}`}
 >
 {m.k}
 </p>
 </div>
 ))}
 </div>
 )}
 </div>
 </section>
 );
}

/* ----------------------------------------------------------------------------
 * NumberedFramework — 01 / 02 / 03 institutional methodology on a horizontal
 * process line, with burgundy numbered markers.
 * -------------------------------------------------------------------------- */
export function NumberedFramework({
 eyebrow,
 title,
 steps,
 invert = false,
 image,
 imageAlt,
}: {
 eyebrow: string;
 title: string;
 steps: { title: string; body: string }[];
 invert?: boolean;
 image?: string;
 imageAlt?: string;
}) {
 const pic = resolvePic(title, image, imageAlt);
 return (
 <section
 className={invert ? "surface-ink-gradient" : "bg-background"}
 data-testid="numbered-framework"
 >
 <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-24 sm:py-28">
 <div className="grid gap-12 lg:grid-cols-12">
 <div className="lg:col-span-5">
 <div className="lg:sticky lg:top-28">
 <p className={invert ? "eyebrow-invert" : "eyebrow-gold"}>{eyebrow}</p>
 <h2
 className={`mt-4 font-display text-3xl sm:text-5xl ${invert ? "text-ink-foreground" : ""}`}
 >
 {title}
 </h2>
 <span className="rule-gold mt-6" aria-hidden />
 <figure className="relative mt-10 aspect-[4/3] overflow-hidden">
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
 {String(steps.length).padStart(2, "0")}
 <span className="ml-2 align-middle font-sans text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-white/70">
 moves
 </span>
 </figcaption>
 </figure>
 </div>
 </div>
 <div className="lg:col-span-7">
 {steps.map((s, i) => (
 <div
 key={s.title}
 className={`group grid gap-6 border-t py-9 last:border-b sm:grid-cols-[6rem_1fr] ${invert ? "border-ink-muted/25" : "border-foreground/15"}`}
 >
 <span
 className={`font-display text-6xl leading-[0.8] sm:text-7xl ${
 invert
 ? "text-burgundy-bright/70"
 : "text-burgundy/25 transition-colors group-hover:text-burgundy"
 }`}
 >
 <KitMark />
 </span>
 <div>
 <h3 className={`font-display text-2xl ${invert ? "text-ink-foreground" : ""}`}>
 {s.title}
 </h3>
 <p
 className={`mt-3 max-w-xl text-sm leading-relaxed ${invert ? "text-ink-muted" : "text-muted-foreground"}`}
 >
 {s.body}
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

/* ----------------------------------------------------------------------------
 * ArchStatement — full-colour editorial photograph, darkened at rest,
 * colour revealed on hover. Burgundy wash is a veil, not a grayscale filter.
 * -------------------------------------------------------------------------- */
export function ArchStatement({
  image,
  alt,
  eyebrow,
  title,
  body,
}: {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  body?: string;
  height?: string;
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
            {body && <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{body}</p>}
          </div>
          <figure className="relative aspect-[16/10] overflow-hidden rounded-lg lg:col-span-7">
            <img
              decoding="async"
              src={image}
              alt={alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * CapabilityMatrix — structured grid of capabilities, institutional .
 * -------------------------------------------------------------------------- */
export function CapabilityMatrix({
 eyebrow,
 title,
 items,
}: {
 eyebrow: string;
 title: string;
 items: { label: string; body: string }[];
}) {
 return (
 <section className="surface-ink">
 <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-16 sm:py-24">
 <p className="eyebrow-invert">{eyebrow}</p>
 <h2 className="mt-4 max-w-3xl font-display text-3xl text-ink-foreground sm:text-5xl">
 {title}
 </h2>
 <span className="rule-gold mt-6" aria-hidden />
 <ol className="mt-14">
 {items.map((it, i) => (
 <li
 key={it.label}
 className="grid gap-4 border-t border-ink-muted/25 py-7 last:border-b sm:grid-cols-[4.5rem_16rem_1fr] sm:items-baseline"
 >
 <span className="font-display text-xl text-burgundy-bright">
 <KitMark />
 </span>
 <h3 className="font-sans text-base font-semibold text-ink-foreground">{it.label}</h3>
 <p className="text-sm leading-relaxed text-ink-muted">{it.body}</p>
 </li>
 ))}
 </ol>
 </div>
 </section>
 );
}

/* ----------------------------------------------------------------------------
 * EditorialStats — large descriptive institutional figures (no fabricated
 * numbers; qualitative markers presented with institutional ).
 * -------------------------------------------------------------------------- */
export function EditorialStats({
 stats,
 invert = false,
}: {
 stats: { value: string; label: string }[];
 invert?: boolean;
}) {
 return (
 <dl
 className={`grid grid-cols-2 gap-px border sm:grid-cols-4 ${
 invert ? "border-ink-muted/25 bg-ink-muted/20" : "border-border bg-border"
 }`}
 >
 {stats.map((s) => (
 <div key={s.label} className={invert ? "bg-ink px-6 py-9" : "bg-background px-6 py-9"}>
 <dt
 className={`font-display text-3xl leading-none sm:text-4xl ${invert ? "text-ink-foreground" : ""}`}
 >
 {s.value}
 </dt>
 <dd
 className={`mt-3 text-[0.62rem] uppercase tracking-[0.24em] ${
 invert ? "text-ink-muted" : "text-muted-foreground"
 }`}
 >
 {s.label}
 </dd>
 </div>
 ))}
 </dl>
 );
}

/* ----------------------------------------------------------------------------
 * BurgundyCTA — deep burgundy closing panel with an abstract wave and a
 * single editorial statement.
 * -------------------------------------------------------------------------- */
export function BurgundyCTA({
 eyebrow = "Start a conversation",
 title,
 body,
 primaryTo = "/contact",
 primaryParams,
 primaryLabel = "Discuss your requirement",
 secondaryTo,
 secondaryParams,
 secondaryLabel,
 image,
 imageAlt,
}: {
 eyebrow?: string;
 title: string;
 body?: string;
 primaryTo?: string;
 primaryParams?: Record<string, string>;
 primaryLabel?: string;
 secondaryTo?: string;
 secondaryParams?: Record<string, string>;
 secondaryLabel?: string;
 image?: string;
 imageAlt?: string;
}) {
 const here = useRouterState({ select: (st) => st.location.pathname });
 const pic = resolvePic(title, image, imageAlt);
 return (
 <section
 className="relative overflow-hidden bg-burgundy text-burgundy-foreground"
 data-testid="burgundy-cta"
 >
 <BurgundyWaves tone="dark" density={10} spheres className="opacity-45" />
 <div className="relative mx-auto grid max-w-[100rem] lg:grid-cols-12">
 <div className="px-5 py-24 sm:py-28 lg:col-span-7">
 <p className="font-label text-[0.66rem] font-semibold uppercase tracking-[0.26em] text-burgundy-foreground/60">
 {eyebrow}
 </p>
 <h2 className="mt-6 max-w-3xl font-display text-3xl leading-[1.1] sm:text-5xl">
 {title}
 </h2>
 {body && (
 <p className="mt-6 max-w-xl text-lg leading-relaxed text-burgundy-foreground/80">
 {body}
 </p>
 )}
 <div className="mt-11 flex flex-wrap gap-4">
 <Link
 to={primaryTo}
 {...(primaryParams ? { params: primaryParams } : {})}
 className="group inline-flex items-center gap-3 rounded-full bg-burgundy-foreground px-8 py-4 text-sm font-semibold tracking-wide text-burgundy transition-transform duration-300 hover:-translate-y-0.5"
 >
 {primaryLabel} <span aria-hidden>→</span>
 </Link>
 {secondaryTo && secondaryLabel && (
 <Link
 to={secondaryTo}
 {...(secondaryParams ? { params: secondaryParams } : {})}
 className="inline-flex items-center gap-3 rounded-full border border-burgundy-foreground/40 px-8 py-4 text-sm font-medium tracking-wide text-burgundy-foreground transition-colors hover:border-burgundy-foreground"
 >
 {secondaryLabel}
 </Link>
 )}
 </div>
 </div>
 <figure className="relative m-4 min-h-[18rem] overflow-hidden rounded-[1.5rem] lg:col-span-5 lg:m-6">
 <img decoding="async"
 src={pic.image}
 alt={pic.alt}
 loading="lazy"
 className="no-reveal absolute inset-0 h-full w-full object-cover"
 />
 <div
 className="absolute inset-0 bg-gradient-to-t from-burgundy/90 via-burgundy/20 to-transparent"
 aria-hidden
 />
 <ul className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
 {chipsFor(here).map(([t]) => (
 <li key={t} className="rounded-full bg-white/15 px-4 py-2 font-label text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md">{t}</li>
 ))}
 </ul>
 </figure>
 </div>
 </section>
 );
}

/* A framed serif pull-quote panel. */
export function QuotePanel({
  text,
  attrib,
  image,
  imageAlt,
}: {
  text: string;
  attrib: string;
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(text, image, imageAlt);
  return (
    <section className="bg-secondary/40" data-testid="quote-panel">
      <div className="mx-auto max-w-[100rem] px-5 py-12 lg:px-8 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-burgundy">
              {attrib}
            </p>
            <p className="mt-3 font-display text-3xl leading-[1.08] text-foreground sm:text-4xl">
              &ldquo;{text}&rdquo;
            </p>
          </div>
          <figure className="relative aspect-[16/10] overflow-hidden rounded-lg lg:col-span-7">
            <img
              decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
 return <div className="space-y-5 leading-relaxed text-muted-foreground">{children}</div>;
}
