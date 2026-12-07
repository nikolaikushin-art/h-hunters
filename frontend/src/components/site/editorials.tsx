import { KitMark } from "@/components/site/editorial-kit";
import { pickPic, resolvePic } from "./pool";

/**
 * Bespoke editorial / institutional sections. Each has its own composition and
 * visual identity — not a reusable card template. Deployed selectively per page.
 */

/* Data-led insight: oversized figure + statement, asymmetric supporting rail. */
export function BigStatement({
  eyebrow,
  figure,
  unit,
  statement,
  note,
  metrics,
}: {
  eyebrow: string;
  figure: string;
  unit?: string;
  statement: string;
  note?: string;
  metrics?: { value: string; label: string }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
        <p className="eyebrow-gold">{eyebrow}</p>
        <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p
              className="font-display leading-[0.82] text-burgundy"
              style={{ fontSize: "clamp(4.5rem, 14vw, 10rem)" }}
            >
              {figure}
              {unit ? (
                <span className="align-top text-[0.32em] text-burgundy/60"> {unit}</span>
              ) : null}
            </p>
            <h2 className="mt-6 max-w-xl font-display text-2xl leading-tight sm:text-4xl">
              {statement}
            </h2>
          </div>
          <div className="lg:pb-4">
            {note ? (
              <p className="max-w-md text-base leading-relaxed text-muted-foreground">{note}</p>
            ) : null}
            {metrics && metrics.length ? (
              <ul className="mt-8 flex flex-wrap gap-3">
                {metrics.map((m) => (
                  <li
                    key={m.label}
                    className="flex items-baseline gap-3 rounded-full bg-[oklch(0.955_0.02_14)] px-5 py-3"
                  >
                    <span className="font-display text-xl text-burgundy">{m.value}</span>
                    <span className="font-label text-[0.62rem] font-bold uppercase tracking-[0.12em] text-ink/70">
                      {m.label}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Strategic comparison: the default path vs the engineered path. */
export function TwoPaths({
  eyebrow,
  title,
  left,
  right,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  left: { label: string; caption: string; points: string[] };
  right: { label: string; caption: string; points: string[] };
  image?: string;
  imageAlt?: string;
}) {
  const a = resolvePic(title, image, imageAlt);
  const b = pickPic(title, 6);
  return (
    <section className="surface-ink-gradient" data-testid="two-paths">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
        <p className="eyebrow-invert">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.12] text-ink-foreground sm:text-5xl">
          {title}
        </h2>
        <div className="mt-14 grid gap-px bg-ink-muted/20 md:grid-cols-2">
          <div className="bg-ink">
            <figure className="relative aspect-[16/9] overflow-hidden">
              <img decoding="async"
                src={a.image}
                alt={a.alt}
                loading="lazy"
                className="no-reveal absolute inset-0 h-full w-full object-cover opacity-50 saturate-50"
              />
              <span className="absolute left-6 top-6 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                {left.caption}
              </span>
            </figure>
            <div className="px-8 py-10 sm:px-10">
              <h3 className="font-display text-2xl text-ink-foreground/70">{left.label}</h3>
              <ul className="mt-8 space-y-4">
                {left.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                    <span className="text-ink-muted/50">—</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="bg-burgundy text-burgundy-foreground">
            <figure className="relative aspect-[16/9] overflow-hidden">
              <img decoding="async"
                src={b.image}
                alt={b.alt}
                loading="lazy"
                className="no-reveal absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-burgundy to-transparent"
                aria-hidden
              />
              <span className="absolute left-6 top-6 bg-white px-3 py-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-burgundy rounded-full">
                {right.caption}
              </span>
            </figure>
            <div className="px-8 py-10 sm:px-10">
              <h3 className="font-display text-2xl text-white">{right.label}</h3>
              <ul className="mt-8 space-y-4">
                {right.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-white/90">
                    <span className="text-white/60">→</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Research / publication style: meta rail + numbered long-form notes. */
export function FieldNotes({
  eyebrow,
  title,
  dateline,
  notes,
}: {
  eyebrow: string;
  title: string;
  dateline?: string;
  notes: { tag: string; title: string; body: string }[];
}) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[17rem_1fr]">
          <div className="lg:border-r lg:border-border lg:pr-10">
            <p className="eyebrow-gold">{eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
            {dateline ? (
              <p className="mt-6 text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {dateline}
              </p>
            ) : null}
          </div>
          <ol>
            {notes.map((n, i) => (
              <li
                key={n.title}
                className="grid gap-4 border-b border-border py-8 first:pt-0 last:border-b-0 sm:grid-cols-[7rem_1fr] sm:gap-8"
              >
                <div>
                  <span className="font-display text-2xl text-burgundy/40">
                    <KitMark />
                  </span>
                  <p className="mt-2 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                    {n.tag}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl">{n.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{n.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* Layered capability architecture — pyramid of tiers, apex in burgundy. */
export function CapabilityArc({
  eyebrow,
  title,
  body,
  layers,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  layers: { tier: string; label: string; items: string[] }[];
}) {
  const n = layers.length;
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <span className="rule-gold mt-6" aria-hidden />
        {body ? (
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{body}</p>
        ) : null}
        <div className="mt-14 space-y-3">
          {layers.map((l, i) => {
            const apex = i === n - 1;
            const inset = (n - 1 - i) * 1.75;
            return (
              <div
                key={l.tier}
                className={`grid gap-4 border px-7 py-7 md:grid-cols-[13rem_1fr] md:items-center ${
                  apex
                    ? "border-burgundy bg-burgundy text-burgundy-foreground"
                    : "border-border bg-secondary"
                } rounded-[1.25rem]`}
                style={{ marginLeft: `${inset}rem`, marginRight: `${inset}rem` }}
              >
                <div>
                  <p
                    className={`text-[0.56rem] font-semibold uppercase tracking-[0.24em] ${apex ? "text-white/70" : "text-burgundy"}`}
                  >
                    {l.tier}
                  </p>
                  <h3 className="mt-2 font-display text-lg leading-tight">{l.label}</h3>
                </div>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {l.items.map((it) => (
                    <li
                      key={it}
                      className={`text-sm before:mr-2 before:content-['·'] ${apex ? "text-white/90 before:text-white/50" : "text-muted-foreground before:text-burgundy"}`}
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Editorial insights index — image + tag + date + title + excerpt (research grid). */
export function InsightIndex({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: {
    image: string;
    alt: string;
    kind: string;
    date: string;
    title: string;
    excerpt: string;
    to?: string;
  }[];
}) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <a key={it.title} href={it.to ?? "#"} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <img decoding="async"
                  src={it.image}
                  alt={it.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-5 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                {it.kind} · {it.date}
              </p>
              <h3 className="mt-3 font-display text-xl leading-snug">
                {it.title}
                <span className="ml-1 text-burgundy transition-transform group-hover:translate-x-0.5 inline-block">
                  ›
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.excerpt}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Sector landscape — three forces (demand, scarcity, regulation) with intensity. */
export function SectorLandscape({
  eyebrow,
  title,
  body,
  forces,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  forces: { axis: string; level: "high" | "mid" | "low"; headline: string; signals: string[] }[];
  image?: string;
  imageAlt?: string;
}) {
  const tag = { high: "Acute", mid: "Elevated", low: "Steady" } as const;
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="relative overflow-hidden text-white" data-testid="sector-landscape">
      <img decoding="async"
        src={pic.image}
        alt={pic.alt}
        loading="lazy"
        className="no-reveal absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.12_0.02_16/0.92)_0%,oklch(0.13_0.02_16/0.96)_60%,oklch(0.13_0.02_16)_100%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
        <p className="eyebrow-invert">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.12] sm:text-5xl">{title}</h2>
        {body ? <p className="mt-6 max-w-2xl leading-relaxed text-white/70">{body}</p> : null}
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {forces.map((f, i) => (
            <div
              key={f.axis}
              className="border border-white/15 bg-white/[0.06] px-8 py-10 backdrop-blur-md rounded-[1.25rem]"
              style={{ marginTop: `${i * 1.5}rem` }}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-4xl text-burgundy-bright">
                  <KitMark />
                </span>
                <span
                  className={`text-[0.56rem] font-semibold uppercase tracking-[0.2em] ${f.level === "high" ? "text-burgundy-bright" : "text-white/60"}`}
                >
                  {tag[f.level]}
                </span>
              </div>
              <div className="mt-4 flex gap-1" aria-hidden>
                {Array.from({ length: 8 }).map((_, k) => (
                  <span
                    key={k}
                    className={`h-1 flex-1 ${k < (f.level === "high" ? 7 : f.level === "mid" ? 4 : 2) ? "bg-burgundy-bright" : "bg-white/15"}`}
                  />
                ))}
              </div>
              <p className="mt-5 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-white/60">
                {f.axis}
              </p>
              <h3 className="mt-2 font-display text-xl">{f.headline}</h3>
              <ul className="mt-6 space-y-3">
                {f.signals.map((sg) => (
                  <li key={sg} className="flex gap-3 text-sm leading-relaxed text-white/70">
                    <span className="text-burgundy-bright">—</span>
                    <span>{sg}</span>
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

/* Strategy levers — ranked interventions with a leverage meter. */
export function StrategyLevers({
  eyebrow,
  title,
  body,
  levers,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  levers: { label: string; body: string; impact: number }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  const top = levers.reduce((m, l) => (l.impact > m.impact ? l : m), levers[0]!);
  return (
    <section className="bg-secondary" data-testid="strategy-levers">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow-gold">{eyebrow}</p>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl">{title}</h2>
              {body ? <p className="mt-6 leading-relaxed text-muted-foreground">{body}</p> : null}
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
                <figcaption className="absolute bottom-6 left-6 right-6">
                  <span className="font-display text-6xl leading-none text-white">
                    {top.impact}
                  </span>
                  <p className="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-white/80">
                    highest leverage · {top.label}
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="divide-y divide-border border-t border-border lg:col-span-8">
            {levers.map((l, i) => (
              <div
                key={l.label}
                className="grid gap-4 py-8 md:grid-cols-[3rem_1fr_13rem] md:items-center md:gap-8"
              >
                <span className="font-display text-3xl leading-none text-burgundy">
                  <KitMark />
                </span>
                <div>
                  <h3 className="font-display text-xl">{l.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{l.body}</p>
                </div>
                <div className="md:w-full md:justify-self-end">
                  <div className="flex items-center justify-between text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    <span>Leverage</span>
                    <span className="font-display text-base text-foreground">{l.impact}</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full bg-border">
                    <div className="h-1.5 bg-burgundy" style={{ width: `${l.impact}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Campaign rail — tall image tiles with category + title (feature collections). */
export function CampaignRail({
  eyebrow,
  title,
  items,
}: {
  eyebrow?: string;
  title: string;
  items: { image: string; alt: string; kind: string; label: string; to?: string }[];
}) {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
        {eyebrow ? <p className="eyebrow-invert">{eyebrow}</p> : null}
        <h2 className="mt-4 max-w-3xl font-display text-3xl text-ink-foreground sm:text-5xl">
          {title}
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <a
              key={it.label}
              href={it.to ?? "#"}
              className="group relative block aspect-[3/4] overflow-hidden"
            >
              <img decoding="async"
                src={it.image}
                alt={it.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/5"
                aria-hidden
              />
              <span className="absolute left-5 top-5 text-[0.54rem] font-semibold uppercase tracking-[0.22em] text-white/80">
                {it.kind}
              </span>
              <span className="absolute bottom-5 left-5 right-5 font-display text-xl leading-tight text-white">
                {it.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
