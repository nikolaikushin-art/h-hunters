import { KitMark } from "@/components/site/editorial-kit";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { pickPic } from "./pool";

type Nav = { to: string; params?: Record<string, string>; label: string };

/**
 * H-Hunters atelier — editorial compositions for institutional layouts,
 * rendered in the firm’s burgundy–ink–paper system. Sharp corners by default.
 * A handful of feature banners use a slight radius as a deliberate exception.
 */

const chevron = (
  <span
    className="ml-1 inline-block text-burgundy transition-transform group-hover:translate-x-0.5"
    aria-hidden
  >
    ›
  </span>
);

/* ── 1. InsightStrip — institutional four-up: 16:9 photo, kind, headline, excerpt ── */
export function InsightStrip({
  eyebrow = "Insights",
  title,
  items,
  more,
}: {
  eyebrow?: string;
  title?: string;
  items: {
    kind: string;
    title: string;
    body?: string;
    image: string;
    imageAlt: string;
    to: string;
    params?: Record<string, string>;
  }[];
  more?: Nav;
}) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow-gold">{eyebrow}</p>
            {title ? (
              <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl">{title}</h2>
            ) : null}
          </div>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 4).map((item) => (
            <Link
              key={item.title}
              to={item.to}
              {...(item.params ? { params: item.params } : {})}
              className="group block"
            >
              <div className="aspect-[16/9] overflow-hidden bg-muted">
                <img decoding="async"
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-4 text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
                {item.kind}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold leading-snug">
                {item.title}
                {chevron}
              </h3>
              {item.body ? (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              ) : null}
            </Link>
          ))}
        </div>
        {more ? (
          <div className="mt-14 flex justify-center">
            <Link
              to={more.to}
              {...(more.params ? { params: more.params } : {})}
              className="inline-flex items-center border border-burgundy px-8 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-burgundy transition-colors hover:bg-burgundy hover:text-burgundy-foreground rounded-full"
            >
              {more.label}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ── 2. NotchedFeature — dark field, large photo, white text box overlapping ── */
export function NotchedFeature({
  kicker,
  title,
  body,
  image,
  imageAlt,
  cta,
}: {
  kicker: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  cta?: Nav;
}) {
  return (
    <section className="surface-ink">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20">
        <div className="relative">
          <div className="aspect-[16/9] overflow-hidden sm:aspect-[21/9]">
            <img decoding="async" src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="relative z-10 mx-5 -mt-16 max-w-xl bg-background p-8 sm:mx-0 sm:p-12 lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:max-w-lg rounded-[1.25rem]">
            <p className="eyebrow-gold">{kicker}</p>
            <h2 className="mt-4 font-display text-3xl leading-[1.08] sm:text-4xl">{title}</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {body}
            </p>
            {cta ? (
              <Link
                to={cta.to}
                {...(cta.params ? { params: cta.params } : {})}
                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-burgundy"
              >
                {cta.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 3. PracticeTrio — three practices, 16:9 image, title + chevron, paragraph ── */
export function PracticeTrio({
  kicker = "Featured practices",
  items,
}: {
  kicker?: string;
  items: {
    image: string;
    imageAlt: string;
    title: string;
    body: string;
    to: string;
    params?: Record<string, string>;
  }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <p className="eyebrow-gold">{kicker}</p>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {items.slice(0, 3).map((item) => (
            <Link
              key={item.title}
              to={item.to}
              {...(item.params ? { params: item.params } : {})}
              className="group block"
            >
              <div className="aspect-[16/9] overflow-hidden bg-muted">
                <img decoding="async"
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold">
                {item.title}
                {chevron}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 4. LinkSplit — 50/50 editorial photo | serif title + arrow links ── */
export function LinkSplit({
  image,
  imageAlt,
  title,
  body,
  links,
  flip = false,
}: {
  image: string;
  imageAlt: string;
  title: string;
  body: string;
  links: Nav[];
  flip?: boolean;
}) {
  return (
    <section className="border-y border-border bg-background">
      <div className={`grid lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="aspect-[4/5] overflow-hidden lg:aspect-auto lg:min-h-[520px]">
          <img decoding="async" src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16">
          <h2 className="font-display text-3xl leading-[1.08] sm:text-5xl">
            {title}
            <span className="text-burgundy"> ›</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">{body}</p>
          <ul className="mt-10 space-y-4">
            {links.map((l) => (
              <li key={l.to + l.label}>
                <Link
                  to={l.to}
                  {...(l.params ? { params: l.params } : {})}
                  className="group inline-flex items-center gap-3 text-sm font-medium text-burgundy"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── 5. FacesSplit — 40/60 text + photograph ── */
export function FacesSplit({
  title,
  body,
  image,
  imageAlt,
  cta,
  flip = false,
}: {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  cta?: Nav;
  flip?: boolean;
}) {
  return (
    <section className="bg-background">
      <div
        className={`mx-auto grid max-w-[100rem] items-center gap-12 px-5 py-20 lg:grid-cols-12 sm:py-28 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}
      >
        <div className="lg:col-span-5">
          <h2 className="font-display text-3xl leading-[1.08] sm:text-5xl">
            {title}
            {cta ? <span className="text-burgundy"> ›</span> : null}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">{body}</p>
          {cta ? (
            <Link
              to={cta.to}
              {...(cta.params ? { params: cta.params } : {})}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-burgundy"
            >
              {cta.label}
            </Link>
          ) : null}
        </div>
        <div className="lg:col-span-7">
          <div className="aspect-[16/10] overflow-hidden bg-muted">
            <img decoding="async" src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 6. BriefPanel — kicker, serif title, link list, dark graphic panel ── */
export function BriefPanel({
  kicker,
  title,
  body,
  links,
  panelTitle,
  panelImage,
  panelAlt,
}: {
  kicker: string;
  title: string;
  body: string;
  links: Nav[];
  panelTitle: string;
  panelImage: string;
  panelAlt: string;
}) {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto grid max-w-[100rem] gap-12 px-5 md:px-8 lg:px-10 py-20 lg:grid-cols-2 sm:py-24">
        <div className="flex flex-col justify-center">
          <p className="eyebrow-gold">{kicker}</p>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl">{title}</h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">{body}</p>
          <ul className="mt-10 space-y-4">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  {...(l.params ? { params: l.params } : {})}
                  className="group inline-flex items-center gap-3 text-sm font-medium text-burgundy"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-[320px] overflow-hidden bg-ink">
          <img decoding="async"
            src={panelImage}
            alt={panelAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="relative flex h-full min-h-[320px] items-end p-10">
            <p className="font-display text-3xl text-white sm:text-4xl">{panelTitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 7. CinemaBanner — full-bleed photo, centered serif, sharp CTA ── */
export function CinemaBanner({
  image,
  imageAlt,
  title,
  body,
  cta,
}: {
  image: string;
  imageAlt: string;
  title: string;
  body: string;
  cta?: Nav;
}) {
  return (
    <section className="reveal-media relative flex min-h-[70vh] items-center overflow-hidden">
      <img loading="lazy" decoding="async" src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-4xl px-5 py-24 text-center">
        <h2 className="font-display text-3xl leading-[1.08] text-white sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80">{body}</p>
        {cta ? (
          <Link
            to={cta.to}
            {...(cta.params ? { params: cta.params } : {})}
            className="mt-10 inline-flex items-center bg-white px-8 py-3.5 text-sm font-semibold tracking-wide text-ink transition-transform hover:-translate-y-0.5 rounded-full"
          >
            {cta.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}

/* ── 8. MazeFeature — photo field, headline left, CTA bottom-right ── */
export function MazeFeature({
  image,
  imageAlt,
  title,
  body,
  cta,
}: {
  image: string;
  imageAlt: string;
  title: string;
  body: string;
  cta?: Nav;
}) {
  return (
    <section className="px-5 py-10 sm:px-8">
      <div className="relative mx-auto min-h-[480px] max-w-[100rem] overflow-hidden">
        <img loading="lazy" decoding="async" src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/45" aria-hidden />
        <div className="relative flex min-h-[480px] flex-col justify-between p-8 sm:p-14">
          <h2 className="max-w-md font-display text-4xl text-white sm:text-6xl">{title}</h2>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-md text-sm leading-relaxed text-white/80 sm:text-base">{body}</p>
            {cta ? (
              <Link
                to={cta.to}
                {...(cta.params ? { params: cta.params } : {})}
                className="inline-flex items-center gap-2 bg-burgundy px-7 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-burgundy-foreground rounded-full"
              >
                {cta.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 9. DualImpact — two large image-led case panels ── */
export function DualImpact({
  kicker = "In the field",
  items,
}: {
  kicker?: string;
  items: { image: string; imageAlt: string; title: string; body: string; cta?: Nav }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20">
        <p className="eyebrow-gold mb-8">{kicker}</p>
        <div className="grid gap-5 lg:grid-cols-2">
          {items.slice(0, 2).map((item, i) => (
            <article key={item.title} className="relative min-h-[420px] overflow-hidden">
              <img decoding="async"
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent"
                aria-hidden
              />
              <div
                className={`absolute border border-white/15 bg-ink/85 p-7 backdrop-blur-md ${i === 0 ? "bottom-6 right-6 max-w-sm" : "bottom-6 left-6 max-w-md"} rounded-[1.25rem]`}
              >
                <p className="text-[0.62rem] uppercase tracking-[0.22em] text-burgundy-bright">
                  {kicker}
                </p>
                <h3 className="mt-3 font-display text-2xl leading-snug text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{item.body}</p>
                {item.cta ? (
                  <Link
                    to={item.cta.to}
                    {...(item.cta.params ? { params: item.cta.params } : {})}
                    className="mt-5 inline-flex items-center gap-2 bg-burgundy px-5 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-burgundy-foreground rounded-full"
                  >
                    {item.cta.label} →
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 10. LocationEditorial — photo left, kicker + serif title + CTA ── */
export function LocationEditorial({
  kicker,
  title,
  body,
  image,
  imageAlt,
  cta,
}: {
  kicker: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  cta?: Nav;
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-[100rem] items-center gap-12 px-5 md:px-8 lg:px-10 py-20 lg:grid-cols-2 sm:py-28">
        <div className="aspect-[16/10] overflow-hidden bg-muted">
          <img decoding="async" src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em]">{kicker}</p>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl">{title}</h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">{body}</p>
          {cta ? (
            <Link
              to={cta.to}
              {...(cta.params ? { params: cta.params } : {})}
              className="mt-8 inline-flex items-center gap-2 bg-burgundy px-7 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-burgundy-foreground rounded-full"
            >
              → {cta.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ── 11. InterviewNote — large serif title, small photo + body ── */
export function InterviewNote({
  title,
  body,
  image,
  imageAlt,
  cta,
}: {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  cta?: Nav;
}) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <h2 className="max-w-3xl font-display text-4xl sm:text-6xl">{title}</h2>
        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="aspect-[16/10] overflow-hidden bg-muted">
              <img decoding="async"
                src={image}
                alt={imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{body}</p>
            {cta ? (
              <Link
                to={cta.to}
                {...(cta.params ? { params: cta.params } : {})}
                className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-burgundy"
              >
                {cta.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 12. FramedBanner — burgundy panel + photo with L-frame title ── */
export function FramedBanner({
  title,
  body,
  image,
  imageAlt,
  overlay,
  cta,
}: {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  overlay: string;
  cta?: Nav;
}) {
  return (
    <section className="px-5 py-10 sm:px-8">
      <div className="mx-auto grid max-w-[100rem] overflow-hidden lg:grid-cols-2">
        <div className="flex flex-col justify-between bg-burgundy px-8 py-14 text-burgundy-foreground sm:px-12 sm:py-16 rounded-[1.25rem]">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-burgundy-foreground/80">
              {body}
            </p>
          </div>
          {cta ? (
            <Link
              to={cta.to}
              {...(cta.params ? { params: cta.params } : {})}
              className="mt-10 inline-flex w-fit items-center gap-2 bg-burgundy-foreground px-7 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-burgundy rounded-full"
            >
              {cta.label} →
            </Link>
          ) : null}
        </div>
        <div className="relative min-h-[320px]">
          <img decoding="async"
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/35" aria-hidden />
          <div className="absolute inset-10 flex items-center justify-center">
            <p className="border border-white/70 px-8 py-10 text-center font-display text-3xl text-white sm:text-5xl">
              {overlay}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 13. OpsStrip — three image+label service tiles ── */
export function OpsStrip({
  title,
  items,
}: {
  title: string;
  items: {
    image: string;
    imageAlt: string;
    label: string;
    to?: string;
    params?: Record<string, string>;
  }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <h2 className="font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.slice(0, 3).map((item) => {
            const inner = (
              <>
                <div className="aspect-[16/9] overflow-hidden bg-muted">
                  <img decoding="async"
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-5 font-display text-xl">{item.label}</h3>
              </>
            );
            return item.to ? (
              <Link
                key={item.label}
                to={item.to}
                {...(item.params ? { params: item.params } : {})}
                className="group block"
              >
                {inner}
              </Link>
            ) : (
              <article key={item.label}>{inner}</article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── 14. MarketOutlook — dark field, statement, four markers ── */
export function MarketOutlook({
  kicker = "Market outlook",
  title,
  body,
  stats,
}: {
  kicker?: string;
  title: string;
  body: string;
  stats: { value: string; label: string }[];
}) {
  return (
    <section className="surface-ink">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <p className="eyebrow-invert">{kicker}</p>
        <div className="mt-6 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl text-white sm:text-5xl">{title}</h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75">{body}</p>
          </div>
          <dl className="grid grid-cols-2 gap-8 lg:col-span-5">
            {stats.slice(0, 4).map((s) => (
              <div key={s.label} className="border-t border-white/20 pt-4">
                <dt className="font-display text-2xl text-white sm:text-3xl">{s.value}</dt>
                <dd className="mt-2 text-[0.62rem] uppercase tracking-[0.2em] text-white/55">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ── 15. ImageQuad — four 16:9 editorial frames ── */
export function ImageQuad({
  kicker,
  title,
  images,
}: {
  kicker?: string;
  title?: string;
  images: { image: string; alt: string; caption?: string }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20">
        {kicker ? <p className="eyebrow-gold">{kicker}</p> : null}
        {title ? (
          <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl">{title}</h2>
        ) : null}
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {images.slice(0, 4).map((img) => (
            <figure key={img.image + img.alt} className="group relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
              <img decoding="async"
                src={img.image}
                alt={img.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden />
              {img.caption ? (
                <figcaption className="absolute inset-x-0 bottom-0 p-5">
                  <span className="inline-block rounded bg-burgundy px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white">Plate</span>
                  <span className="mt-2 block font-display text-base leading-snug text-white sm:text-lg">{img.caption}</span>
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 16. NumberedFindings — institutional numbered ledger ── */
export function NumberedFindings({
  kicker = "Key findings",
  title,
  items,
  image,
  imageAlt,
}: {
  kicker?: string;
  title: string;
  items: { title: string; body: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = image ? { image, alt: imageAlt ?? "" } : pickPic(title);
  return (
    <section className="bg-background" data-testid="numbered-findings">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-gold">{kicker}</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
          </div>
          <figure className="relative aspect-[21/9] overflow-hidden lg:col-span-5">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute bottom-3 right-3 bg-burgundy px-4 py-2 font-display text-lg text-white rounded-full">
              {String(items.length).padStart(2, "0")} findings
            </span>
          </figure>
        </div>
        <ol className="mt-12">
          {items.map((item, i) => (
            <li
              key={item.title}
              className="group grid gap-6 border-t border-border py-9 last:border-b lg:grid-cols-12"
            >
              <span className="font-display text-4xl leading-none text-burgundy/30 transition-colors group-hover:text-burgundy lg:col-span-2">
                <KitMark />
              </span>
              <h3 className="font-display text-2xl lg:col-span-4">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-6">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── 17. QuoteRule — large typographic statement ── */
export function QuoteRule({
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
  const pic = image ? { image, alt: imageAlt ?? "" } : pickPic(text);
  return (
    <section className="bg-background" data-testid="quote-rule">
      <div className="mx-auto grid max-w-[100rem] items-center gap-10 px-5 md:px-8 lg:px-10 py-20 sm:py-28 lg:grid-cols-12">
        <figure className="relative aspect-[4/5] overflow-hidden lg:col-span-4 lg:col-start-2">
          <img decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span
            className="absolute -bottom-2 -right-2 h-full w-full border-2 border-burgundy"
            aria-hidden
          />
        </figure>
        <blockquote className="lg:col-span-6 lg:col-start-7">
          <span className="rule-gold" aria-hidden />
          <p className="mt-8 font-display text-3xl leading-[1.15] sm:text-5xl">{text}</p>
          <footer className="mt-8 text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
            {attrib}
          </footer>
        </blockquote>
      </div>
    </section>
  );
}

/* ── 18. OverlayCards — tall photo cards, pill tag, glass overlay ── */
export function OverlayCards({
  kicker,
  items,
}: {
  kicker?: string;
  items: {
    tag: string;
    kind?: string;
    date?: string;
    title: string;
    image: string;
    imageAlt: string;
    to: string;
    params?: Record<string, string>;
  }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20">
        {kicker ? <p className="eyebrow-gold mb-10">{kicker}</p> : null}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 4).map((item) => (
            <Link
              key={item.title}
              to={item.to}
              {...(item.params ? { params: item.params } : {})}
              className="group relative block aspect-[4/5] overflow-hidden"
            >
              <img decoding="async"
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent"
                aria-hidden
              />
              <span className="absolute left-4 top-4 border border-white/70 px-3 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-white rounded-full">
                {item.tag}
              </span>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/85 to-transparent p-5 pt-16">
                <p className="text-[0.58rem] uppercase tracking-[0.2em] text-white/60">
                  <span className="font-semibold text-burgundy-bright">{item.kind ?? "Brief"}</span>
                  {item.date ? `  ${item.date}` : ""}
                </p>
                <h3 className="mt-2 font-display text-lg leading-snug text-white">{item.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 19. ImpactSplit — burgundy field, serif left, body + CTA right ── */
export function ImpactSplit({ title, body, cta }: { title: string; body: string; cta?: Nav }) {
  return (
    <section className="px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-[100rem] bg-burgundy px-8 py-16 text-burgundy-foreground sm:px-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <h2 className="font-display text-3xl leading-[1.08] sm:text-5xl lg:col-span-5">
            {title}
          </h2>
          <div className="flex flex-col justify-between lg:col-span-7">
            <p className="max-w-xl text-base leading-relaxed text-burgundy-foreground/80">{body}</p>
            {cta ? (
              <Link
                to={cta.to}
                {...(cta.params ? { params: cta.params } : {})}
                className="mt-10 inline-flex w-fit items-center gap-2 bg-burgundy-foreground px-7 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-burgundy rounded-full"
              >
                {cta.label} →
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 20. PioneerDuo — editorial photo + dark thought-leadership panel ── */
export function PioneerDuo({
  photo,
  panel,
}: {
  photo: { image: string; alt: string };
  panel: { kicker: string; title: string; body?: string; cta?: Nav };
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-[100rem] gap-5 px-5 md:px-8 lg:px-10 py-16 lg:grid-cols-2 sm:py-20">
        <div className="relative min-h-[380px] overflow-hidden">
          <img decoding="async"
            src={photo.image}
            alt={photo.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-burgundy/25 mix-blend-multiply" aria-hidden />
        </div>
        <div className="relative min-h-[380px] overflow-hidden bg-ink p-8 sm:p-12 rounded-[1.25rem]">
          <p className="text-[0.62rem] uppercase tracking-[0.22em] text-white/55">{panel.kicker}</p>
          <h3 className="mt-6 max-w-md font-display text-3xl leading-[1.12] text-white sm:text-4xl">
            {panel.title}
          </h3>
          {panel.body ? (
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">{panel.body}</p>
          ) : null}
          {panel.cta ? (
            <Link
              to={panel.cta.to}
              {...(panel.cta.params ? { params: panel.cta.params } : {})}
              className="absolute bottom-8 right-8 inline-flex items-center gap-2 bg-burgundy px-6 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-burgundy-foreground rounded-full"
            >
              {panel.cta.label} →
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ── 21. AnswerFeature — muted field, serif, CTA, graphic with prompt ── */
export function AnswerFeature({
  kicker,
  title,
  body,
  image,
  imageAlt,
  prompt,
  cta,
}: {
  kicker: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  prompt?: string;
  cta?: Nav;
}) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto grid max-w-[100rem] items-center gap-12 px-5 md:px-8 lg:px-10 py-20 lg:grid-cols-12 sm:py-24">
        <div className="lg:col-span-5">
          <p className="text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
            {kicker}
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">{title}</h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">{body}</p>
          {cta ? (
            <Link
              to={cta.to}
              {...(cta.params ? { params: cta.params } : {})}
              className="mt-8 inline-flex items-center gap-2 bg-burgundy px-7 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-burgundy-foreground rounded-full"
            >
              {cta.label} →
            </Link>
          ) : null}
        </div>
        <div className="relative min-h-[360px] overflow-hidden lg:col-span-7">
          <img decoding="async"
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/35" aria-hidden />
          {prompt ? (
            <div className="absolute inset-x-8 bottom-10 border border-white/15 bg-ink/85 px-6 py-4 backdrop-blur-md rounded-full">
              <p className="text-sm text-white/80">{prompt}</p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ── 22. InsightsHero — split ink + photo, glass subscribe bar ── */
export function InsightsHero({
  kicker = "Featured insights",
  title,
  image,
  imageAlt,
}: {
  kicker?: string;
  title: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative">
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-ink px-8 py-20 sm:px-14 sm:py-24 rounded-[1.25rem]">
          <p className="eyebrow-invert">{kicker}</p>
          <h2 className="mt-6 max-w-lg font-display text-3xl leading-[1.12] text-white sm:text-5xl">
            {title}
          </h2>
        </div>
        <div className="relative min-h-[320px]">
          <img decoding="async"
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-burgundy/30 mix-blend-multiply" aria-hidden />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center px-5 pb-6 lg:pb-8">
        <form
          action="mailto:info@h-hunters.com"
          method="get"
          className="pointer-events-auto flex w-full max-w-4xl flex-col gap-4 border border-white/15 bg-ink/90 px-6 py-5 backdrop-blur-md sm:flex-row sm:items-center rounded-[1.25rem]"
        >
          <p className="flex-1 text-sm text-muted-foreground">
            Get the latest practice briefings delivered to you.
          </p>
          <input type="hidden" name="subject" value="H-Hunters insights briefing" />
          <input
            name="body"
            type="email"
            required
            placeholder="Enter email"
            className="h-12 flex-1 border border-border bg-background px-4 text-sm outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-12 items-center bg-burgundy px-6 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy-foreground rounded-full"
          >
            Subscribe →
          </button>
        </form>
      </div>
    </section>
  );
}

/* ── 23. ColorField — full-bleed burgundy, centered serif, white button ── */
export function ColorField({ title, body, cta }: { title: string; body: string; cta?: Nav }) {
  return (
    <section className="bg-burgundy">
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:py-28">
        <h2 className="font-display text-3xl leading-[1.08] text-burgundy-foreground sm:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-burgundy-foreground/80">
          {body}
        </p>
        {cta ? (
          <Link
            to={cta.to}
            {...(cta.params ? { params: cta.params } : {})}
            className="mt-10 inline-flex items-center bg-white px-8 py-3.5 text-sm font-semibold text-ink rounded-full"
          >
            {cta.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}

/* ── 24. RegionIntro — welcome + serif title, architectural image ── */
export function RegionIntro({
  welcome = "Welcome to",
  title,
  body,
  image,
  imageAlt,
  hrefLabel,
  hrefTo,
  hrefParams,
}: {
  welcome?: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  hrefLabel?: string;
  hrefTo?: string;
  hrefParams?: Record<string, string>;
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-[100rem] items-start gap-12 px-5 md:px-8 lg:px-10 py-20 lg:grid-cols-12 sm:py-28">
        <div className="lg:col-span-5">
          <p className="text-sm text-muted-foreground">{welcome}</p>
          <h2 className="mt-3 font-display text-4xl sm:text-6xl">{title}</h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">{body}</p>
          {hrefTo && hrefLabel ? (
            <Link
              to={hrefTo}
              {...(hrefParams ? { params: hrefParams } : {})}
              className="mt-6 inline-block border-b border-burgundy pb-0.5 text-sm text-ink"
            >
              {hrefLabel}
            </Link>
          ) : null}
        </div>
        <div className="lg:col-span-7">
          <div className="aspect-[16/10] overflow-hidden bg-muted">
            <img decoding="async" src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 25. BeigeServices — warm tiles, 16:9 image + label ── */
export function BeigeServices({
  title,
  items,
}: {
  title: string;
  items: {
    image: string;
    imageAlt: string;
    label: string;
    to?: string;
    params?: Record<string, string>;
  }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <h2 className="font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.slice(0, 3).map((item) => {
            const inner = (
              <>
                <div className="aspect-[16/9] overflow-hidden bg-muted">
                  <img decoding="async"
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="px-5 pb-6 pt-5 font-display text-lg">{item.label}</h3>
              </>
            );
            return item.to ? (
              <Link
                key={item.label}
                to={item.to}
                {...(item.params ? { params: item.params } : {})}
                className="block bg-secondary"
              >
                {inner}
              </Link>
            ) : (
              <article key={item.label} className="bg-secondary">
                {inner}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AtelierRule() {
  return <hr className="mx-auto max-w-[100rem] border-border" />;
}

export function hashKey(s: string): number {
  return [...s].reduce((a, c) => a + c.charCodeAt(0), 0);
}

export type { Nav };
export type AtelierChild = ReactNode;
