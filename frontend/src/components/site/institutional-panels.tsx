import { useUniq, usePageLabel } from "@/lib/page-copy";
/**
 * Institutional panel system — modular section blocks for capability,
 * sector, services and insight layouts. Neutral naming; shared across routes.
 */
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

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

/** ModuleHeader — section eyebrow + title + optional body */
export function ModuleHeader({
  eyebrow,
  title,
  body,
  align = "left",
}: {
  eyebrow?: string | undefined;
  title: string;
  body?: string | undefined;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <header className={`mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <p className="eyebrow-gold">{eyebrow}</p> : null}
      <h2 className={`mt-3 font-display text-3xl leading-[1.08] sm:text-4xl ${center ? "" : ""}`}>
        {title}
      </h2>
      {body ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{body}</p>
      ) : null}
    </header>
  );
}

/**
 * PortraitGrid — portrait list-promo card grid.
 * Structure: media → category → title → description (optional).
 * Matches 
 */
export function PortraitCardGrid({
  eyebrow,
  title,
  body,
  items,
  columns = 4,
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  items: {
    category?: string;
    title: string;
    description?: string;
    image: string;
    alt: string;
    href: Href;
  }[];
  columns?: 3 | 4;
}) {
  const label = usePageLabel();
  const cols = columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <section className="bg-background" data-testid="panel-portrait-grid">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-20 lg:px-8">
        {(eyebrow || title) ? (
          <ModuleHeader eyebrow={eyebrow} title={title ?? ""} body={body} />
        ) : (
          <ModuleHeader eyebrow="Practices" title={`Practices beside ${label}`} />
        )}
        <div className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
          {items.map((item) => (
            <A
              key={item.title}
              href={item.href}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-background shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  decoding="async"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                {item.category ? (
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                    {item.category}
                  </p>
                ) : null}
                <h3 className="mt-2 font-display text-lg leading-snug text-foreground">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                ) : null}
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * ImpactStats — client-impact cards with large stats on photo.
 * Structure: media + stats-line-1/2 + type + title.
 */
export function ImpactStatCards({
  eyebrow = "Client impact",
  title: titleIn,
  items,
}: {
  eyebrow?: string;
  title?: string;
  items: {
    value: string;
    label: string;
    type?: string;
    headline?: string;
    image: string;
    alt: string;
    href?: Href;
  }[];
}) {
  const title = useUniq(titleIn);
  const resultsTitle = useUniq("Results clients measure");
  return (
    <section className="bg-secondary/40" data-testid="panel-impact-stats">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-20 lg:px-8">
        {(eyebrow || title) && (
          <ModuleHeader eyebrow={eyebrow} title={title ?? resultsTitle} />
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <A
              key={item.headline ?? item.label}
              href={item.href ?? { label: "Contact", to: "/contact" }}
              className="group relative min-h-[22rem] overflow-hidden rounded-xl"
            >
              <img
                decoding="async"
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" aria-hidden />
              <div className="relative flex h-full min-h-[22rem] flex-col justify-between p-6 pt-8">
                <div>
                  <p className="font-display text-4xl text-white sm:text-5xl">{item.value}</p>
                  <p className="mt-1 max-w-[14rem] text-[0.65rem] uppercase tracking-[0.16em] text-white/70">
                    {item.label}
                  </p>
                </div>
                <div>
                  {item.type ? (
                    <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-burgundy-bright">
                      {item.type}
                    </p>
                  ) : null}
                  <h3 className="mt-2 font-display text-xl leading-snug text-white">{item.headline ?? item.label}</h3>
                </div>
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Promo26 — full-bleed colored promo band (eyebrow + title + body + CTA + optional media).
 * 
 */
export function PromoSplitBand({
  eyebrow,
  title,
  body,
  primary,
  secondary,
  image,
  imageAlt,
  tone = "secondary",
}: {
  eyebrow?: string;
  title: string;
  body: string;
  primary: Href;
  secondary?: Href;
  image?: string;
  imageAlt?: string;
  tone?: "secondary" | "burgundy" | "ink";
}) {
  const bg =
    tone === "burgundy"
      ? "bg-burgundy text-burgundy-foreground"
      : tone === "ink"
        ? "bg-ink text-ink-foreground"
        : "bg-secondary text-foreground";
  const muted =
    tone === "secondary" ? "text-muted-foreground" : "text-white/80";
  const eyebrowCls =
    tone === "secondary" ? "eyebrow-gold" : "text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white/70";

  return (
    <section className={bg} data-testid="panel-promo26">
      <div className="mx-auto grid max-w-[100rem] items-center gap-0 lg:grid-cols-12">
        <div className="px-5 py-14 sm:px-8 sm:py-20 lg:col-span-6 lg:px-12">
          {eyebrow ? <p className={eyebrowCls}>{eyebrow}</p> : null}
          <h2 className="mt-4 max-w-xl font-display text-3xl leading-[1.08] sm:text-4xl">{title}</h2>
          <p className={`mt-5 max-w-lg text-base leading-relaxed ${muted}`}>{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <A
              href={primary}
              className={
                tone === "secondary"
                  ? "inline-flex items-center rounded-full bg-burgundy px-6 py-3 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-burgundy-foreground"
                  : "inline-flex items-center rounded-full bg-white px-6 py-3 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink"
              }
            >
              {primary.label} →
            </A>
            {secondary ? (
              <A
                href={secondary}
                className={`inline-flex items-center px-4 py-3 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] underline-offset-4 hover:underline ${
                  tone === "secondary" ? "text-burgundy" : "text-white"
                }`}
              >
                {secondary.label}
              </A>
            ) : null}
          </div>
        </div>
        {image ? (
          <div className="relative min-h-[16rem] lg:col-span-6 lg:min-h-[22rem]">
            <img
              decoding="async"
              src={image}
              alt={imageAlt ?? ""}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

/**
 * List14 — banner link list (horizontal chips / regional style).
 * Structure: heading + row of image+label links.
 */
export function RegionLinkGrid({
  title,
  body,
  items,
}: {
  title: string;
  body?: string;
  items: { label: string; image: string; alt: string; href: Href }[];
}) {
  return (
    <section className="bg-background" data-testid="panel-list14">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-16 lg:px-8">
        <h2 className="text-center font-display text-3xl sm:text-4xl">{title}</h2>
        {body ? (
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">{body}</p>
        ) : null}
        <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((item) => (
            <A key={item.label} href={item.href} className="group block text-center">
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                <img
                  decoding="async"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-3 text-sm font-medium text-burgundy group-hover:underline">
                {item.label}
              </p>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Subscription / Featured Insights band — dual column: title + form, optional media.
 * Mapped from 
 */
export function InsightsSubscribeBand({
  eyebrow = "Featured Insights",
  title = "Ideas shaping organisations, talent and operating models",
  placeholder = "Email*",
}: {
  eyebrow?: string;
  title?: string;
  placeholder?: string;
}) {
  return (
    <section className="bg-[oklch(0.55_0.08_220)]" data-testid="panel-subscription">
      <div className="mx-auto flex max-w-[100rem] flex-col items-center gap-6 px-5 py-12 sm:flex-row sm:justify-center sm:gap-10 sm:px-8 sm:py-14 lg:gap-14">
        <div className="max-w-md text-center sm:text-left">
          <p className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white/75">
            {eyebrow}
          </p>
          <p className="mt-2 text-lg font-medium text-white sm:text-xl">{title}</p>
        </div>
        <form
          className="flex w-full max-w-xl flex-col gap-2 sm:flex-row sm:items-start sm:gap-3"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="flex-1">
            <label className="mb-1 block text-[0.7rem] text-white/90" htmlFor="insights-sub-email">
              {placeholder}
            </label>
            <input
              id="insights-sub-email"
              type="email"
              required
              className="h-11 w-full border-0 bg-white px-4 text-sm text-foreground outline-none"
            />
            <p className="mt-1.5 text-[0.65rem] text-white/75">
              By signing up, you agree to receive emails from us.
            </p>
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

/**
 * Horizontal insight / article cards (image top, title, body, date) —
 * matches rankings / consulting-projects style grids from references.
 */
export function InsightArticleGrid({
  eyebrow,
  title,
  body,
  items,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  items: {
    tag?: string;
    title: string;
    excerpt: string;
    date?: string;
    image: string;
    alt: string;
    href: Href;
  }[];
}) {
  return (
    <section className="bg-background" data-testid="panel-article-grid">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-20 lg:px-8">
        <ModuleHeader eyebrow={eyebrow} title={title} body={body} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <A key={item.title} href={item.href} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                <img
                  decoding="async"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-4 font-display text-lg leading-snug text-foreground group-hover:text-burgundy">
                {item.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-muted-foreground">
                {item.excerpt}
              </p>
              {item.date ? (
                <p className="mt-3 text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {item.date}
                </p>
              ) : null}
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── 

/**
 * Promo1 — media-led card with optional color scheme (
 * Landscape image + eyebrow + title, often on tinted field.
 */
export function MediaTitleGrid({
  eyebrow,
  title: titleIn,
  items,
  tone = "light",
}: {
  eyebrow?: string;
  title?: string;
  items: {
    category?: string;
    title: string;
    image: string;
    alt: string;
    href: Href;
  }[];
  tone?: "light" | "ink";
}) {
  const title = useUniq(titleIn);
  const sectionBg = tone === "ink" ? "bg-ink text-ink-foreground" : "bg-secondary/50";
  const titleCls = tone === "ink" ? "text-ink-foreground" : "text-foreground";
  const catCls = tone === "ink" ? "text-burgundy-bright" : "text-burgundy";
  return (
    <section className={sectionBg} data-testid="panel-promo1">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-20 lg:px-8">
        {(eyebrow || title) && (
          <header className="mb-10 max-w-3xl">
            {eyebrow ? (
              <p className={tone === "ink" ? "text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white/70" : "eyebrow-gold"}>
                {eyebrow}
              </p>
            ) : null}
            {title ? <h2 className={`mt-3 font-display text-3xl sm:text-4xl ${titleCls}`}>{title}</h2> : null}
          </header>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <A
              key={item.title}
              href={item.href}
              className="group overflow-hidden rounded-xl bg-background shadow-sm ring-1 ring-border/60 transition hover:shadow-md"
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <img
                  decoding="async"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5">
                {item.category ? (
                  <p className={`text-[0.55rem] font-semibold uppercase tracking-[0.2em] ${catCls}`}>
                    {item.category}
                  </p>
                ) : null}
                <h3 className="mt-2 font-display text-lg leading-snug text-foreground">{item.title}</h3>
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Promo2 — full-bleed image band with overlaid copy (
 * white-on-dark content over photo background.
 */
export function PhotoBleedBand({
  eyebrow,
  title,
  body,
  primary,
  image,
  imageAlt,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  primary?: Href;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative min-h-[22rem] overflow-hidden sm:min-h-[28rem]" data-testid="panel-promo2">
      <img
        decoding="async"
        src={image}
        alt={imageAlt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" aria-hidden />
      <div className="relative mx-auto flex max-w-[100rem] items-end px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="max-w-xl">
          {eyebrow ? (
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white/70">{eyebrow}</p>
          ) : null}
          <h2 className="mt-3 font-display text-3xl leading-[1.08] text-white sm:text-5xl">{title}</h2>
          {body ? <p className="mt-5 text-base leading-relaxed text-white/80">{body}</p> : null}
          {primary ? (
            <A
              href={primary}
              className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink"
            >
              {primary.label} →
            </A>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/**
 * Promo5 — horizontal feature strip (media left / content right alternating).
 */
export function FeatureSplitRows({
  eyebrow,
  title,
  items,
}: {
  eyebrow?: string;
  title?: string;
  items: {
    category?: string;
    title: string;
    body: string;
    image: string;
    alt: string;
    href: Href;
  }[];
}) {
  return (
    <section className="bg-background" data-testid="panel-promo5">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-20 lg:px-8">
        {(eyebrow || title) && (
          <header className="mb-12 max-w-3xl">
            {eyebrow ? <p className="eyebrow-gold">{eyebrow}</p> : null}
            {title ? <h2 className="mt-3 font-display text-3xl sm:text-4xl">{title}</h2> : null}
          </header>
        )}
        <div className="space-y-6">
          {items.map((item, i) => (
            <A
              key={item.title}
              href={item.href}
              className={`group grid overflow-hidden rounded-xl border border-border bg-background shadow-sm transition hover:shadow-md lg:grid-cols-12 ${
                i % 2 === 1 ? "" : ""
              }`}
            >
              <div
                className={`relative min-h-[14rem] overflow-hidden lg:col-span-5 ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <img
                  decoding="async"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div
                className={`flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                  i % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                {item.category ? (
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                    {item.category}
                  </p>
                ) : null}
                <h3 className="mt-2 font-display text-2xl leading-snug">{item.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                <span className="mt-5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-burgundy">
                  {item.href.label} →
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
 * PromoSmallCard row — compact logo/title cards (
 */
export function CompactCardRow({
  eyebrow,
  title,
  items,
}: {
  eyebrow?: string;
  title?: string;
  items: {
    title: string;
    body?: string;
    image: string;
    alt: string;
    href: Href;
  }[];
}) {
  return (
    <section className="bg-secondary/40" data-testid="panel-small-cards">
      <div className="mx-auto max-w-[100rem] px-5 py-12 sm:py-16 lg:px-8">
        {(eyebrow || title) && (
          <header className="mb-8 max-w-3xl">
            {eyebrow ? <p className="eyebrow-gold">{eyebrow}</p> : null}
            {title ? <h2 className="mt-3 font-display text-2xl sm:text-3xl">{title}</h2> : null}
          </header>
        )}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <A
              key={item.title}
              href={item.href}
              className="group flex items-center gap-4 rounded-lg border border-border bg-background p-4 transition hover:shadow-md"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md">
                <img
                  decoding="async"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-display text-base leading-snug">{item.title}</h3>
                {item.body ? (
                  <p className="mt-1 line-clamp-2 text-[12px] text-muted-foreground">{item.body}</p>
                ) : null}
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * ContactPromo — people / partner cards (photo + name + role + CTA).
 */
export function PartnerContactCards({
  eyebrow = "Speak with a consultant",
  title = "Named partners for confidential mandates",
  people,
}: {
  eyebrow?: string;
  title?: string;
  people: {
    name: string;
    role: string;
    image: string;
    alt: string;
    href?: Href;
  }[];
}) {
  return (
    <section className="bg-background" data-testid="panel-contact-promo">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-16 lg:px-8">
        <header className="mb-10 max-w-3xl">
          <p className="eyebrow-gold">{eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{title}</h2>
        </header>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {people.map((p) => (
            <div
              key={p.name}
              className="rounded-xl border border-border bg-background p-5 shadow-sm"
            >
              <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-full">
                <img
                  decoding="async"
                  src={p.image}
                  alt={p.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-4 text-center font-display text-lg">{p.name}</h3>
              <p className="mt-1 text-center text-sm text-muted-foreground">{p.role}</p>
              {p.href ? (
                <div className="mt-4 text-center">
                  <A
                    href={p.href}
                    className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-burgundy"
                  >
                    {p.href.label} →
                  </A>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * RichTextModule — statement block + body + primary CTA (
 */
export function StatementBlock({
  statement,
  body,
  primary,
}: {
  statement: string;
  body?: string;
  primary?: Href;
}) {
  return (
    <section className="bg-background" data-testid="panel-rich-text">
      <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:py-24 lg:px-8">
        <h2 className="font-display text-3xl leading-snug sm:text-4xl">{statement}</h2>
        {body ? (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">{body}</p>
        ) : null}
        {primary ? (
          <A
            href={primary}
            className="mt-10 inline-flex items-center rounded-full bg-burgundy px-7 py-3.5 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-burgundy-foreground"
          >
            {primary.label} →
          </A>
        ) : null}
      </div>
    </section>
  );
}

/**
 * ModuleHeader with optional CTA link (
 */
export function ModuleHeaderCta({
  eyebrow,
  title,
  description,
  cta,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  cta?: Href;
}) {
  return (
    <header className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        {eyebrow ? <p className="eyebrow-gold">{eyebrow}</p> : null}
        <h2 className="mt-3 font-display text-3xl sm:text-4xl">{title}</h2>
        {description ? (
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {cta ? (
        <A
          href={cta}
          className="shrink-0 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy underline-offset-4 hover:underline"
        >
          {cta.label} →
        </A>
      ) : null}
    </header>
  );
}


/** Insights title group — page lead for publications / briefings. */
export function InsightsTitleGroup({
  title = "Insights",
  body = "Proprietary briefings and market analysis for leaders who need more than headlines.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-20 lg:px-8">
        <h1 className="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {body}
        </p>
      </div>
    </header>
  );
}

/** Footer-style newsletter strip with email + privacy checkbox. */
export function NewsletterSignUp({
  body = "Stay ahead in a rapidly changing talent market. Subscribe for a monthly look at the issues facing boards and operators.",
}: {
  body?: string;
}) {
  return (
    <section className="border-t border-border bg-secondary/40" data-testid="newsletter-sign-up">
      <div className="mx-auto max-w-[100rem] px-5 py-12 sm:py-14 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:col-span-5">
            {body}
          </p>
          <form
            className="lg:col-span-7"
            onSubmit={(e) => e.preventDefault()}
            noValidate
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <input
                type="email"
                required
                placeholder="Your email address"
                aria-label="Email address"
                className="h-12 flex-1 border border-border bg-background px-4 text-sm outline-none focus:border-burgundy"
              />
              <button
                type="submit"
                className="h-12 shrink-0 bg-burgundy px-8 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy-foreground hover:bg-burgundy-bright"
              >
                Subscribe
              </button>
            </div>
            <label className="mt-3 flex items-start gap-2">
              <input type="checkbox" required className="mt-1 h-3.5 w-3.5 accent-burgundy" />
              <span className="text-[12px] leading-snug text-muted-foreground">
                *I have read and understand the privacy notice.
              </span>
            </label>
          </form>
        </div>
      </div>
    </section>
  );
}

/** Metric strip — large numbers in a row (capability / practice proof). */
export function MetricStrip({
  eyebrow,
  title,
  items,
}: {
  eyebrow?: string;
  title?: string;
  items: { value: string; label: string }[];
}) {
  return (
    <section className="bg-ink text-ink-foreground" data-testid="metric-strip">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-16 lg:px-8">
        {(eyebrow || title) && (
          <header className="mb-10 max-w-3xl">
            {eyebrow ? (
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white/70">
                {eyebrow}
              </p>
            ) : null}
            {title ? <h2 className="mt-3 font-display text-3xl sm:text-4xl">{title}</h2> : null}
          </header>
        )}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.label} className="border-t border-white/20 pt-5">
              <p className="font-display text-4xl text-white sm:text-5xl">{item.value}</p>
              <p className="mt-2 text-[0.7rem] uppercase tracking-[0.16em] text-white/65">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Topic / capability chip grid — compact linked topics. */
export function TopicChipGrid({
  eyebrow,
  title: titleIn,
  body,
  items,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  items: { label: string; href: Href }[];
}) {
  const title = useUniq(titleIn);
  return (
    <section className="bg-background" data-testid="topic-chip-grid">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-16 lg:px-8">
        <header className="mb-8 max-w-3xl">
          {eyebrow ? <p className="eyebrow-gold">{eyebrow}</p> : null}
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{title}</h2>
          {body ? (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{body}</p>
          ) : null}
        </header>
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <A
              key={item.label}
              href={item.href}
              className="rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm font-medium text-foreground transition hover:border-burgundy hover:text-burgundy"
            >
              {item.label}
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Ready-to-talk CTA — dual path contact block. */
export function ReadyToTalk({
  title: titleIn = "Ready to talk?",
  body = "Tell us the mandate, the market and the constraints. A named consultant will respond.",
  primary = { label: "Contact us", to: "/contact" },
  secondary = { label: "Explore services", to: "/services" },
}: {
  title?: string;
  body?: string;
  primary?: Href;
  secondary?: Href;
}) {
  const title = useUniq(titleIn);
  return (
    <section className="bg-secondary/50" data-testid="ready-to-talk">
      <div className="mx-auto max-w-[100rem] px-5 py-16 text-center sm:py-20 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <A
            href={primary}
            className="inline-flex items-center rounded-full bg-burgundy px-7 py-3.5 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-burgundy-foreground"
          >
            {primary.label} →
          </A>
          <A
            href={secondary}
            className="inline-flex items-center px-4 py-3 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-burgundy underline-offset-4 hover:underline"
          >
            {secondary.label}
          </A>
        </div>
      </div>
    </section>
  );
}

/** Insight card row with tag + title + excerpt (publications style). */
export function TaggedInsightRow({
  eyebrow = "Latest thinking",
  title: titleIn,
  items,
}: {
  eyebrow?: string;
  title?: string;
  items: {
    tag: string;
    title: string;
    excerpt: string;
    image: string;
    alt: string;
    href: Href;
  }[];
}) {
  const title = useUniq(titleIn);
  return (
    <section className="bg-background" data-testid="tagged-insight-row">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-20 lg:px-8">
        <header className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow-gold">{eyebrow}</p>
            {title ? <h2 className="mt-2 font-display text-3xl sm:text-4xl">{title}</h2> : null}
          </div>
        </header>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <A key={item.title} href={item.href} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                <img
                  decoding="async"
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-4 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                {item.tag}
              </p>
              <h3 className="mt-2 font-display text-lg leading-snug group-hover:text-burgundy">
                {item.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-muted-foreground">
                {item.excerpt}
              </p>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Practice link grid — "How we help" list of title + short body links. */
export function PracticeLinkGrid({
  eyebrow = "How we help",
  title: titleIn,
  items,
}: {
  eyebrow?: string;
  title?: string;
  items: { title: string; body: string; href: Href }[];
}) {
  const title = useUniq(titleIn);
  return (
    <section className="bg-background" data-testid="practice-link-grid">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-20 lg:px-8">
        <header className="mb-10 max-w-3xl border-b border-border pb-6">
          <p className="eyebrow-gold">{eyebrow}</p>
          {title ? <h2 className="mt-3 font-display text-3xl sm:text-4xl">{title}</h2> : null}
        </header>
        <ul className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.title} className="border-t border-border">
              <A href={item.href} className="group block px-0 py-6 pr-6 sm:pr-8">
                <h3 className="font-display text-lg leading-snug group-hover:text-burgundy">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{item.body}</p>
                <span className="mt-3 inline-block text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-burgundy opacity-0 transition group-hover:opacity-100">
                  Open →
                </span>
              </A>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Industry talk form — select industry + email + contact (consultancy landings). */
export function IndustryTalkForm({
  title: titleIn = "Ready to talk?",
  body = "We work with ambitious leaders who want durable outcomes — not slide decks that die in a drawer.",
  industries = [
    "Executive search",
    "HR advisory",
    "Real estate talent",
    "Domestic staffing",
    "Hospitality",
    "RPO / volume hiring",
    "Digital & technology leadership",
    "Other",
  ],
}: {
  title?: string;
  body?: string;
  industries?: string[];
}) {
  const title = useUniq(titleIn);
  return (
    <section className="border-y border-border bg-secondary/30" data-testid="industry-talk-form">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-16 lg:px-8">
        <form
          className="grid gap-8 lg:grid-cols-12 lg:items-end"
          onSubmit={(e) => e.preventDefault()}
          noValidate
        >
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
            <label className="mt-6 block">
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                I want to talk to experts in
              </span>
              <select
                required
                className="mt-2 h-12 w-full border border-border bg-background px-3 text-sm outline-none focus:border-burgundy"
                defaultValue=""
              >
                <option value="" disabled>
                  Select a practice
                </option>
                {industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">{body}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <input
                type="email"
                required
                placeholder="Your email"
                aria-label="Email"
                className="h-12 flex-1 border border-border bg-background px-4 text-sm outline-none focus:border-burgundy"
              />
              <button
                type="submit"
                className="h-12 shrink-0 bg-burgundy px-8 font-label text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy-foreground hover:bg-burgundy-bright"
              >
                Contact us
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

/** Thin promo split — text left, image right (capability spotlight). */
export function ThinPromoSplit({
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
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="bg-background" data-testid="thin-promo-split">
      <div className="mx-auto grid max-w-[100rem] items-center gap-8 px-5 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          {kicker ? <p className="eyebrow-gold">{kicker}</p> : null}
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">{body}</p>
          <A
            href={href}
            className="mt-6 inline-flex items-center rounded-full bg-burgundy px-6 py-3 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-burgundy-foreground"
          >
            Learn more →
          </A>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg lg:col-span-5">
          <img
            decoding="async"
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}


/** Centered ambition CTA — full-width narrative invite. */
export function BrandNarrativeCta({
  tag: tagIn = "What is your next mandate?",
  body = "Get in touch and see how a named consultant can help you achieve it.",
  href = { label: "Contact", to: "/contact" },
}: {
  tag?: string;
  body?: string;
  href?: Href;
}) {
  const tag = useUniq(tagIn);
  return (
    <section className="bg-ink text-ink-foreground" data-testid="brand-narrative-cta">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-20 lg:px-8">
        <A href={href} className="group block">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-burgundy-bright">
            {tag}
          </p>
          <p className="mt-5 font-display text-2xl leading-snug text-white transition group-hover:text-burgundy-bright sm:text-3xl">
            {body}
          </p>
          <span className="mt-6 inline-block font-label text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/80 group-hover:text-white">
            Contact the firm →
          </span>
        </A>
      </div>
    </section>
  );
}

/** Work-area explore cards — careers practice paths. */
export function WorkAreaCards({
  eyebrow = "Where you can work",
  title: titleIn = "Explore our practices",
  items,
}: {
  eyebrow?: string;
  title?: string;
  items: { label: string; href: Href }[];
}) {
  const title = useUniq(titleIn);
  return (
    <section className="bg-background" data-testid="work-area-cards">
      <div className="mx-auto max-w-[100rem] px-5 py-14 sm:py-16 lg:px-8">
        <header className="mb-10 max-w-3xl">
          <p className="eyebrow-gold">{eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{title}</h2>
        </header>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <A
              key={item.label}
              href={item.href}
              className="group flex flex-col justify-between border border-border bg-secondary/30 p-6 transition hover:border-burgundy hover:bg-background"
            >
              <span className="font-display text-lg leading-snug group-hover:text-burgundy">
                {item.label}
              </span>
              <span className="mt-6 font-label text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-burgundy">
                Explore →
              </span>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Side-by-side photo cards (Our people / Students style). */
export function SideBySideThumbs({
  items,
}: {
  items: { title: string; body: string; image: string; alt: string; href: Href }[];
}) {
  const label = usePageLabel();
  return (
    <section className="bg-background" data-testid="side-by-side-thumbs">
      <p className="mx-auto max-w-[100rem] px-5 pt-12 eyebrow-gold lg:px-8">{`Your route into ${label}`}</p>
      <div className="mx-auto grid max-w-[100rem] gap-6 px-5 py-8 sm:py-10 lg:grid-cols-2 lg:px-8">
        {items.map((item) => (
          <A key={item.title} href={item.href} className="group block overflow-hidden rounded-lg">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                decoding="async"
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="font-display text-2xl">{item.title}</h3>
                <p className="mt-1 text-sm text-white/80">{item.body}</p>
              </div>
            </div>
          </A>
        ))}
      </div>
    </section>
  );
}

/** Career story band — large title over image. */
export function CareerStoryBand({
  tag = "Career paths",
  title = "Build the career you never imagined",
  body = "No two paths here are the same. The opportunity is to do work that compounds — and still answer for it a year later.",
  href = { label: "Explore paths", to: "/job-seekers" },
  image = "/images/photos/exec-team-meeting.jpg",
  imageAlt = "Career paths",
}: {
  tag?: string;
  title?: string;
  body?: string;
  href?: Href;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative min-h-[28rem] overflow-hidden" data-testid="career-story-band">
      <img
        decoding="async"
        src={image}
        alt={imageAlt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/75" />
      <div className="relative mx-auto flex min-h-[28rem] max-w-[100rem] flex-col justify-end px-5 py-14 lg:px-8">
        <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-burgundy-bright">
          {tag}
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">{body}</p>
        <A
          href={href}
          className="mt-8 inline-flex w-fit items-center rounded-full bg-burgundy px-6 py-3 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-burgundy-foreground"
        >
          {href.label} →
        </A>
      </div>
    </section>
  );
}

/** Talent community signup strip. */
export function TalentCommunityBand({
  title: titleIn = "Join our talent community",
  body = "Whether you are exploring quietly or ready to move, register interest for roles and briefings relevant to your path.",
  href = { label: "Register interest", to: "/contact" },
}: {
  title?: string;
  body?: string;
  href?: Href;
}) {
  const title = useUniq(titleIn);
  return (
    <section className="bg-secondary/50" data-testid="talent-community-band">
      <div className="mx-auto flex max-w-[100rem] flex-col items-start gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:py-14 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
        </div>
        <A
          href={href}
          className="inline-flex shrink-0 items-center rounded-full bg-burgundy px-7 py-3.5 font-label text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-burgundy-foreground"
        >
          {href.label} →
        </A>
      </div>
    </section>
  );
}
