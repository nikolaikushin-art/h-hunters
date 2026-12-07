import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

export function Section({
  children,
  tone = "default",
  className = "",
  id,
}: {
  children: ReactNode;
  tone?: "default" | "muted" | "ink";
  className?: string;
  id?: string;
}) {
  const toneClass =
    tone === "muted"
      ? "mx-[var(--band-gap)] my-2 rounded-[var(--band-radius)] bg-secondary"
      : tone === "ink"
        ? "surface-ink-gradient"
        : "";
  return (
    <section id={id} className={`${toneClass} ${className}`}>
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  invert = false,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  invert?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className={invert ? "eyebrow-invert" : "eyebrow-gold"}>{eyebrow}</p>}
      <h2
        className={`mt-4 text-3xl font-bold leading-[1.08] sm:text-5xl ${
          invert ? "text-ink-foreground" : ""
        }`}
      >
        {title}
      </h2>
      <span className={`rule-gold mt-6 ${align === "center" ? "mx-auto" : ""}`} aria-hidden />
      {intro && (
        <p
          className={`mt-6 text-lg leading-relaxed ${
            invert ? "text-ink-muted" : "text-muted-foreground"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { label: string; to?: string; params?: Record<string, string> }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.18em]">
      <ol className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-ink-muted backdrop-blur-md">
        <li>
          <Link to="/" className="hover:text-ink-foreground" resetScroll>
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {item.to ? (
              <Link
                to={item.to}
                {...(item.params ? { params: item.params } : {})}
                className="hover:text-ink-foreground"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-burgundy-bright">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ButtonLink({
  to,
  params,
  children,
  variant = "solid",
  invert = false,
}: {
  to: string;
  params?: Record<string, string>;
  children: ReactNode;
  variant?: "solid" | "outline" | "burgundy";
  invert?: boolean;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300";
  const styles =
    variant === "burgundy"
      ? "border border-burgundy bg-burgundy text-burgundy-foreground hover:bg-burgundy-light hover:border-burgundy-light"
      : variant === "solid"
        ? invert
          ? "border border-ink-foreground bg-ink-foreground text-ink hover:bg-transparent hover:text-ink-foreground"
          : "border border-foreground bg-foreground text-background hover:bg-background hover:text-foreground"
        : invert
          ? "border border-ink-muted/60 text-ink-foreground hover:border-burgundy-light hover:text-burgundy-light"
          : "border border-border text-foreground hover:border-burgundy hover:text-burgundy";
  return (
    <Link to={to} {...(params ? { params } : {})} resetScroll className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}

export function ImageBand({
  image,
  alt,
  title,
  body,
  height = "h-[420px]",
}: {
  image: string;
  alt: string;
  title?: string;
  body?: string;
  height?: string;
}) {
  return (
    <section className={`relative mx-[var(--band-gap)] my-2 overflow-hidden rounded-[var(--band-radius)] ${height}`}>
      <img decoding="async"
        src={image}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {(title || body) && (
        <>
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
            aria-hidden
          />
          <div className="relative mx-auto flex h-full max-w-[100rem] items-end px-5 md:px-8 lg:px-10 pb-12">
            <div className="max-w-2xl text-ink-foreground">
              {title && <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>}
              {body && <p className="mt-4 text-ink-muted">{body}</p>}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export function ImageGrid({
  items,
}: {
  items: { image: string; alt: string; caption?: string }[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <figure key={item.image + item.alt} className="group reveal overflow-hidden rounded-[1.25rem] bg-card p-2 shadow-sm ring-1 ring-border">
          <img decoding="async"
            src={item.image}
            alt={item.alt}
            loading="lazy"
            className="h-56 w-full rounded-[1rem] object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {item.caption && (
            <figcaption className="reveal-copy px-2 pb-1.5 pt-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {item.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

export function StatBand({
  stats,
  invert = false,
}: {
  stats: { value: string; label: string }[];
  invert?: boolean;
}) {
  return (
    <dl
      className="grid grid-cols-2 gap-4 sm:grid-cols-4"
    >
      {stats.map((s) => (
        <div key={s.label} className={`rounded-[1.25rem] border p-6 ${invert ? "border-white/15 bg-white/5" : "border-border bg-card shadow-sm"}`}>
          <dt className={`font-display text-4xl font-bold ${invert ? "text-ink-foreground" : "text-burgundy"}`}>
            {s.value}
          </dt>
          <dd
            className={`mt-2 text-[0.65rem] uppercase tracking-[0.22em] ${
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

export function CheckList({ items, invert = false }: { items: string[]; invert?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-sm leading-relaxed">
          <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${invert ? "bg-white/10 text-gold" : "bg-burgundy/10 text-burgundy"}`}><Check className="h-3.5 w-3.5" /></span>
          <span className={invert ? "text-ink-muted" : "text-muted-foreground"}>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({ title, body, image }: { title: string; body: string; image: string }) {
  return (
    <section className="reveal-media relative mx-[var(--band-gap)] my-2 overflow-hidden rounded-[var(--band-radius)]">
      <img decoding="async"
        src={image}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-4xl px-5 py-24 text-center text-ink-foreground">
        <h2 className="text-3xl font-bold sm:text-5xl">{title}</h2>
        <span className="rule-gold mx-auto mt-6" aria-hidden />
        <p className="mt-6 text-lg text-ink-muted">{body}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink to="/contact" variant="burgundy">
            Request a consultation
          </ButtonLink>
          <ButtonLink to="/employers" variant="outline" invert>
            Hire talent
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
