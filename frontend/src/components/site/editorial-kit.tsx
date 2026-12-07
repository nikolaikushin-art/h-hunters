import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

/**
 * Editorial kit — photo-led, rounded panels, frosted glass cards,
 * pill CTAs and oversized serif headlines. No numbered tiles or stat boxes.
 */

export type KitHref = { label: string; to: string; params?: Record<string, string> };

const TINT = "bg-[oklch(0.955_0.02_14)]";
export const glass =
  "bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_-12px_rgba(40,10,20,0.35)]";
export const glassDark =
  "bg-[oklch(0.16_0.02_16/0.55)] backdrop-blur-xl border border-white/15";

/** Pill call-to-action with an arrow. */
export function PillLink({
  href,
  tone = "burgundy",
  className = "",
}: {
  href: KitHref;
  tone?: "burgundy" | "light" | "blush";
  className?: string;
}) {
  const tones = {
    burgundy: "bg-burgundy text-white hover:bg-burgundy-light",
    light: "bg-white text-burgundy hover:bg-white/85",
    blush: "bg-[oklch(0.9_0.05_12)] text-burgundy hover:bg-[oklch(0.86_0.06_12)]",
  } as const;
  return (
    <Link
      to={href.to}
      {...(href.params ? { params: href.params } : {})}
      resetScroll
      className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3 font-label text-[0.74rem] font-bold uppercase tracking-[0.1em] transition-colors ${tones[tone]} ${className}`}
    >
      {href.label}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  );
}

/** Small frosted tag pill used on photographs. */
export function GlassTag({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-block rounded-full px-3.5 py-1.5 font-label text-[0.62rem] font-bold uppercase tracking-[0.16em] ${
        dark ? "bg-black/55 text-white backdrop-blur-md" : "bg-white/70 text-burgundy backdrop-blur-md"
      }`}
    >
      {children}
    </span>
  );
}

/** Oversized serif section headline. */
export function KitHeadline({
  eyebrow,
  title,
  body,
  center = false,
}: {
  eyebrow?: string | undefined;
  title: string;
  body?: string | undefined;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}>
      {eyebrow ? (
        <p className="font-label text-[0.72rem] font-bold uppercase tracking-[0.16em] text-burgundy">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-4 font-display text-4xl leading-[1.08] text-burgundy sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {body ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {body}
        </p>
      ) : null}
    </div>
  );
}

/** Welcome rail — five tall photographs, the centre one featured with a glass caption. */
export function KitCardRail({
  eyebrow,
  title,
  cards,
}: {
  eyebrow?: string;
  title: string;
  cards: { image: string; alt: string; tag?: string; title?: string; meta?: string; to?: string }[];
}) {
  const mid = Math.floor(cards.length / 2);
  const heights = ["h-[22rem]", "h-[19rem]", "h-[28rem]", "h-[19rem]", "h-[22rem]"];
  return (
    <section className="bg-background" data-testid="kit-card-rail">
      <div className="mx-auto max-w-[100rem] px-5 py-16 sm:py-24 lg:px-8">
        <KitHeadline eyebrow={eyebrow} title={title} center />
        <div className="mt-14 flex snap-x items-center gap-4 overflow-x-auto pb-4 lg:justify-between lg:gap-6 lg:overflow-visible">
          {cards.slice(0, 5).map((c, i) => {
            const featured = i === mid;
            const inner = (
              <figure
                className={`relative shrink-0 snap-center overflow-hidden rounded-xl bg-ink ${
                  featured ? "w-[16rem] lg:w-[19rem]" : "w-[12rem] lg:w-[14.5rem]"
                } ${heights[i] ?? "h-[22rem]"}`}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={c.image}
                  alt={c.alt}
                  className="no-reveal absolute inset-0 h-full w-full object-cover"
                />
                {featured && (c.title || c.tag) ? (
                  <>
                    {c.tag ? (
                      <span className="absolute left-4 top-4">
                        <GlassTag dark>{c.tag}</GlassTag>
                      </span>
                    ) : null}
                    <figcaption className={`absolute inset-x-4 bottom-4 rounded-3xl p-5 ${glass}`}>
                      {c.meta ? (
                        <p className="font-label text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/70">
                          {c.meta}
                        </p>
                      ) : null}
                      <p className="mt-2 font-display text-xl leading-snug text-ink sm:text-2xl">
                        {c.title}
                      </p>
                      {c.to ? (
                        <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-burgundy px-4 py-2 font-label text-[0.64rem] font-bold uppercase tracking-[0.1em] text-white">
                          Open <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                        </span>
                      ) : null}
                    </figcaption>
                  </>
                ) : null}
              </figure>
            );
            return c.to ? (
              <Link key={c.alt + i} to={c.to} resetScroll className="shrink-0">
                {inner}
              </Link>
            ) : (
              <div key={c.alt + i} className="shrink-0">
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

type ImpactCard = {
  image: string;
  alt: string;
  stat?: { value: string; label: string };
  tag: string;
  title: string;
  body?: string;
  href: KitHref;
};

/** Client-impact cards — photo with floating glass stat tile and glass story card. */
export function KitImpactCards({
  eyebrow,
  title,
  cards,
  more,
}: {
  eyebrow?: string;
  title: string;
  cards: ImpactCard[];
  more?: KitHref;
}) {
  const [a, b, c] = cards;
  if (!a || !b) return null;
  return (
    <section className="bg-background" data-testid="kit-impact-cards">
      <div className="mx-auto max-w-[100rem] px-5 py-16 sm:py-24 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <KitHeadline eyebrow={eyebrow} title={title} />
          {more ? (
            <Link
              to={more.to}
              resetScroll
              className="font-label text-sm font-bold uppercase tracking-[0.08em] text-ink underline underline-offset-4"
            >
              {more.label}
            </Link>
          ) : null}
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.9fr_1fr_1fr]">
          {/* Wide card */}
          <article className="relative min-h-[34rem] overflow-hidden rounded-3xl bg-ink">
            <img
              loading="lazy"
              decoding="async"
              src={a.image}
              alt={a.alt}
              className="no-reveal absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-burgundy/40 via-transparent to-transparent" aria-hidden />
            {a.stat ? (
              <div className={`absolute left-5 top-5 rounded-3xl px-7 py-6 text-center ${glass}`}>
                <p className="font-display text-4xl text-ink">{a.stat.value}</p>
                <p className="mt-2 max-w-[10rem] font-label text-[0.62rem] font-bold uppercase leading-snug tracking-[0.08em] text-ink/80">
                  {a.stat.label}
                </p>
              </div>
            ) : null}
            <div className={`absolute bottom-5 right-5 top-5 flex w-[min(19rem,52%)] flex-col justify-between rounded-3xl p-6 ${glass}`}>
              <div>
                <p className="font-label text-[0.66rem] font-bold uppercase tracking-[0.14em] text-ink">{a.tag}</p>
                <h3 className="mt-4 font-display text-2xl leading-tight text-ink sm:text-3xl">{a.title}</h3>
                {a.body ? <p className="mt-4 text-sm leading-relaxed text-ink/80">{a.body}</p> : null}
              </div>
              <PillLink href={a.href} className="mt-6 self-start" />
            </div>
          </article>

          {/* Tall photo card */}
          <article className="relative min-h-[34rem] overflow-hidden rounded-3xl bg-ink">
            <img
              loading="lazy"
              decoding="async"
              src={b.image}
              alt={b.alt}
              className="no-reveal absolute inset-0 h-full w-full object-cover"
            />
            {b.stat ? (
              <div className={`absolute left-5 top-5 rounded-3xl px-5 py-4 text-center ${glass}`}>
                <p className="font-display text-2xl text-ink">{b.stat.value}</p>
                <p className="mt-1 max-w-[7rem] font-label text-[0.58rem] font-bold uppercase leading-snug tracking-[0.08em] text-ink/80">
                  {b.stat.label}
                </p>
              </div>
            ) : null}
            <div className={`absolute inset-x-4 bottom-4 rounded-3xl p-6 ${glass}`}>
              <p className="font-label text-[0.66rem] font-bold uppercase tracking-[0.14em] text-ink">{b.tag}</p>
              <h3 className="mt-3 font-display text-2xl leading-tight text-ink">{b.title}</h3>
              <PillLink href={b.href} className="mt-5" />
            </div>
          </article>

          {/* Text-only card */}
          {c ? (
            <article className="flex min-h-[34rem] flex-col justify-between rounded-3xl bg-gradient-to-br from-[oklch(0.93_0.025_14)] to-[oklch(0.86_0.03_10)] p-7">
              <div>
                <p className="font-label text-[0.66rem] font-bold uppercase tracking-[0.14em] text-ink">{c.tag}</p>
                <h3 className="mt-5 font-display text-3xl leading-tight text-ink">{c.title}</h3>
                {c.body ? <p className="mt-5 text-sm leading-relaxed text-ink/80">{c.body}</p> : null}
              </div>
              <PillLink href={c.href} className="mt-8 self-start" />
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** Dark rounded promo banner — headline left, copy and pill right. */
export function KitPromoBanner({
  title,
  body,
  href,
  image,
  alt = "",
}: {
  title: string;
  body: string;
  href: KitHref;
  image: string;
  alt?: string;
}) {
  return (
    <section className="bg-background" data-testid="kit-promo-banner">
      <div className="mx-auto max-w-[100rem] px-5 py-8 sm:py-12 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink text-white">
          <img
            loading="lazy"
            decoding="async"
            src={image}
            alt={alt}
            className="no-reveal absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(100deg,oklch(0.2_0.07_14/0.92),oklch(0.16_0.04_14/0.7))]"
            aria-hidden
          />
          <div className="relative grid gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-14">
            <h2 className="font-display text-3xl leading-[1.12] sm:text-5xl">{title}</h2>
            <div className="flex flex-col justify-between gap-8">
              <p className="max-w-xl text-lg leading-relaxed text-white/85">{body}</p>
              <PillLink href={href} tone="light" className="self-start lg:self-end" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Tinted feature band — eyebrow, serif title, copy and pill beside a rounded photograph. */
export function KitFeatureBand({
  eyebrow,
  title,
  body,
  href,
  image,
  alt,
  flip = false,
}: {
  eyebrow: string;
  title: string;
  body: string;
  href: KitHref;
  image: string;
  alt: string;
  flip?: boolean;
}) {
  return (
    <section className={TINT} data-testid="kit-feature-band">
      <div className="mx-auto grid max-w-[100rem] gap-10 px-5 py-14 sm:py-20 lg:grid-cols-2 lg:items-stretch lg:gap-16 lg:px-8">
        <div className={`flex flex-col justify-between gap-10 ${flip ? "lg:order-2" : ""}`}>
          <div>
            <p className="font-label text-[0.72rem] font-bold uppercase tracking-[0.16em] text-ink">{eyebrow}</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.08] text-burgundy sm:text-6xl">{title}</h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/80">{body}</p>
          </div>
          <PillLink href={href} className="self-start" />
        </div>
        <figure className="relative min-h-[22rem] overflow-hidden rounded-[2rem] lg:min-h-[30rem]">
          <img
            loading="lazy"
            decoding="async"
            src={image}
            alt={alt}
            className="no-reveal absolute inset-0 h-full w-full object-cover"
          />
        </figure>
      </div>
    </section>
  );
}

type MosaicTile = {
  image?: string;
  alt?: string;
  eyebrow: string;
  title: string;
  body?: string;
  href: KitHref;
  tone?: "photo" | "dark";
};

/** Three-tile mosaic — one large tile left, two stacked right, serif headlines over photos. */
export function KitMosaic({ tiles }: { tiles: [MosaicTile, MosaicTile, MosaicTile] }) {
  const [a, b, c] = tiles;
  const Tile = ({ t, big }: { t: MosaicTile; big?: boolean }) => (
    <article
      className={`relative overflow-hidden rounded-[1.75rem] ${t.tone === "dark" ? "bg-ink" : "bg-burgundy"} ${
        big ? "min-h-[34rem] lg:row-span-2" : "min-h-[16.5rem]"
      }`}
    >
      {t.image ? (
        <img
          loading="lazy"
          decoding="async"
          src={t.image}
          alt={t.alt ?? ""}
          className="no-reveal absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      <div
        className={`absolute inset-0 ${
          big
            ? "bg-gradient-to-t from-burgundy/80 via-burgundy/20 to-transparent"
            : "bg-gradient-to-r from-ink/75 via-ink/35 to-transparent"
        }`}
        aria-hidden
      />
      <div className="relative flex h-full min-h-[inherit] flex-col justify-end p-7 sm:p-9">
        <p className="font-label text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/90">{t.eyebrow}</p>
        <h3
          className={`mt-3 max-w-xl font-display leading-[1.1] text-white ${big ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"}`}
        >
          {t.title}
        </h3>
        {t.body ? <p className="mt-3 max-w-lg text-base leading-relaxed text-white/85">{t.body}</p> : null}
        <PillLink href={t.href} tone="light" className="mt-6 self-start" />
      </div>
    </article>
  );
  return (
    <section className="bg-background" data-testid="kit-mosaic">
      <div className="mx-auto grid max-w-[100rem] gap-5 px-5 py-8 sm:py-12 lg:grid-cols-2 lg:px-8">
        <Tile t={a} big />
        <div className="grid gap-5">
          <Tile t={b} />
          <Tile t={c} />
        </div>
      </div>
    </section>
  );
}

/** Replaces numbered "01 / 02" badges — a quiet arrow that inherits colour and size. */
export function KitMark({ className = "" }: { className?: string }) {
  return <ArrowUpRight className={`inline-block h-[1em] w-[1em] ${className}`} aria-hidden />;
}
