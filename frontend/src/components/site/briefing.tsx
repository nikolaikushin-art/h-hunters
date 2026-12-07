import { KitMark } from "@/components/site/editorial-kit";
import { hashKey } from "./atelier";
import { distinctPics, pickPic, pickPics, resolvePic, type Pic } from "./pool";

type ImgProps = { image?: string; imageAlt?: string };

function Intro({
  eyebrow,
  title,
  body,
  invert,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  invert?: boolean;
}) {
  return (
    <header className="max-w-3xl">
      <p className={invert ? "eyebrow-invert" : "eyebrow-gold"}>{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl leading-[1.12] sm:text-5xl">{title}</h2>
      <span className="rule-gold mt-5" aria-hidden />
      {body ? <p className="mt-6 text-base leading-relaxed text-muted-foreground">{body}</p> : null}
    </header>
  );
}

function Plate({ pic, className = "", label }: { pic: Pic; className?: string; label?: string }) {
  return (
    <figure className={`relative overflow-hidden ${className}`}>
      <img decoding="async"
        src={pic.image}
        alt={pic.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {label ? (
        <figcaption className="absolute bottom-3 left-3 bg-burgundy px-4 py-2 font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-burgundy-foreground rounded-full">
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
}

/* ── LayerModel — portrait plate left, nested narrowing stack right ── */
export function LayerModel({
  eyebrow = "Operating model",
  title,
  body,
  layers,
  image,
  imageAlt,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  layers: { layer: string; owner: string; body: string }[];
} & ImgProps) {
  const mid = Math.floor((layers.length - 1) / 2);
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="layer-model">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <Intro eyebrow={eyebrow} title={title} {...(body ? { body } : {})} />
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="relative lg:col-span-5">
            <Plate
              pic={pic}
              className="aspect-[4/5] w-full lg:absolute lg:inset-0 lg:aspect-auto"
              label="Direction → Delivery"
            />
            <span
              className="absolute -right-3 top-8 hidden h-24 w-1 bg-burgundy lg:block"
              aria-hidden
            />
          </div>
          <div className="space-y-3 lg:col-span-7">
            {layers.map((l, i) => {
              const emphasis = i === mid;
              return (
                <div
                  key={l.layer}
                  className={`grid gap-4 border-l-2 px-7 py-8 md:grid-cols-[11rem_1fr] md:items-baseline ${
                    emphasis
                      ? "border-l-burgundy bg-burgundy text-burgundy-foreground"
                      : "border-l-burgundy/25 bg-secondary"
                  } rounded-[1.25rem]`}
                  style={{ marginLeft: `${i * 1.5}rem` }}
                >
                  <div>
                    <p
                      className={`text-[0.58rem] font-semibold uppercase tracking-[0.24em] ${emphasis ? "text-burgundy-foreground/70" : "text-burgundy"}`}
                    >
                      Layer <KitMark />
                    </p>
                    <p className="mt-2 font-display text-xl leading-tight">{l.owner}</p>
                    <p
                      className={`mt-1 text-[0.66rem] uppercase tracking-[0.18em] ${emphasis ? "text-burgundy-foreground/60" : "text-muted-foreground"}`}
                    >
                      {l.layer}
                    </p>
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${emphasis ? "text-burgundy-foreground/90" : "text-muted-foreground"}`}
                  >
                    {l.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── FindingsLedger — full-bleed photograph, glass finding tiles ── */
export function FindingsLedger({
  eyebrow = "Key findings",
  title,
  items,
  image,
  imageAlt,
}: {
  eyebrow?: string;
  title: string;
  items: { title: string; body: string }[];
} & ImgProps) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="relative overflow-hidden text-white" data-testid="findings-ledger">
      <img decoding="async"
        src={pic.image}
        alt={pic.alt}
        loading="lazy"
        className="no-reveal absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(105deg,oklch(0.12_0.02_16/0.96)_0%,oklch(0.14_0.02_16/0.9)_45%,oklch(0.16_0.03_16/0.7)_100%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <header className="lg:col-span-4">
            <p className="eyebrow-invert">{eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl leading-[1.12] sm:text-5xl">{title}</h2>
            <span className="rule-gold mt-5" aria-hidden />
            <p className="mt-8 text-[0.62rem] uppercase tracking-[0.22em] text-white/50">
              {items.length} findings · field evidence
            </p>
          </header>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {items.slice(0, 6).map((item, i) => (
              <article
                key={item.title}
                className="border border-white/15 bg-white/[0.07] p-7 backdrop-blur-md transition-colors hover:border-burgundy-bright/70 rounded-[1.25rem]"
              >
                <span className="font-display text-4xl leading-none text-burgundy-bright">
                  <KitMark />
                </span>
                <h3 className="mt-5 font-display text-xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── PrincipleStack — sticky framed portrait, numbered thesis column ── */
export function PrincipleStack({
  eyebrow,
  title,
  items,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  items: { title: string; body: string }[];
} & ImgProps) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="principle-stack">
      <div className="mx-auto max-w-[100rem] px-5 py-16 lg:px-8 sm:py-20">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-burgundy">{eyebrow}</p>
            <h2 className="mt-4 max-w-[16ch] font-display text-3xl leading-[1.08] text-foreground sm:text-4xl">{title}</h2>
          </div>
          <div className="reveal relative aspect-[16/10] overflow-hidden rounded-xl lg:col-span-7 lg:aspect-[21/9]">
            <Plate pic={pic} className="h-full w-full" />
          </div>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-2xl border border-border bg-background"
            >
              <figure className="relative aspect-[16/10] overflow-hidden">
                <Plate pic={pic} className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" aria-hidden />
                <span className="absolute left-4 top-4 rounded bg-burgundy px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white">
                  <KitMark />
                </span>
              </figure>
              <div className="p-6 sm:p-7">
                <h3 className="font-display text-xl leading-snug text-foreground sm:text-2xl">{item.title}</h3>
                <p className="mt-3 text-[14px] leading-7 text-muted-foreground">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── HeatPanel — dark pressure meter with field photograph ── */
export function HeatPanel({
  eyebrow,
  title,
  rows,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  rows: { label: string; level: "high" | "mid" | "low" }[];
} & ImgProps) {
  const fill = { high: 10, mid: 6, low: 3 };
  const sorted = [...rows].sort((a, b) => fill[b.level] - fill[a.level]);
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="surface-ink" data-testid="heat-panel">
      <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
        <div className="px-5 py-20 sm:py-24 lg:col-span-7 lg:pr-14">
          <p className="eyebrow-invert">{eyebrow}</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl leading-[1.12] text-ink-foreground sm:text-5xl">
            {title}
          </h2>
          <span className="rule-gold mt-5" aria-hidden />
          <div className="mt-14 divide-y divide-ink-muted/15 border-t border-ink-muted/15">
            {sorted.map((r, idx) => (
              <div
                key={r.label}
                className="grid items-center gap-x-5 gap-y-3 py-6 sm:grid-cols-[2.5rem_minmax(0,13rem)_1fr_5rem]"
              >
                <span className="font-display text-lg text-ink-muted">
                  <KitMark />
                </span>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-foreground">
                  {r.label}
                </p>
                <div className="flex gap-1" aria-hidden>
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-6 flex-1 ${
                        i < fill[r.level]
                          ? r.level === "high"
                            ? "bg-burgundy-bright"
                            : "bg-burgundy"
                          : "bg-ink-muted/15"
                      }`}
                    />
                  ))}
                </div>
                <span
                  className={`justify-self-start text-[0.6rem] font-semibold uppercase tracking-[0.2em] sm:justify-self-end ${
                    r.level === "high" ? "text-burgundy-bright" : "text-ink-muted"
                  }`}
                >
                  {r.level === "high" ? "Acute" : r.level === "mid" ? "Elevated" : "Watch"}
                </span>
              </div>
            ))}
          </div>
        </div>
        <figure className="relative min-h-[20rem] lg:col-span-5">
          <img decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className="no-reveal absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[oklch(0.155_0.01_18)] via-transparent to-transparent"
            aria-hidden
          />
          <figcaption className="absolute bottom-8 left-8 right-8 border-l-2 border-burgundy-bright pl-4 text-xs leading-relaxed text-white/80">
            Pressure is ranked by where the brief actually breaks — not by where it is discussed.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ── ControlSpine — node spine beside two offset plates ── */
export function ControlSpine({
  eyebrow,
  title,
  items,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  items: { title: string; body: string; tag: string }[];
} & ImgProps) {
  const a = resolvePic(title, image, imageAlt);
  const b = pickPic(title, 3);
  return (
    <section className="bg-background" data-testid="control-spine">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <Intro eyebrow={eyebrow} title={title} />
        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          <ol className="relative ml-2 border-l border-burgundy/30 pl-10 lg:col-span-6">
            {items.map((item, i) => (
              <li key={item.title} className="relative pb-12 last:pb-0">
                <span
                  className="absolute -left-[3.1rem] top-0 flex h-9 w-9 items-center justify-center bg-background font-display text-sm text-burgundy ring-1 ring-burgundy rounded-full"
                  aria-hidden
                >
                  <KitMark />
                </span>
                <h3 className="font-display text-2xl">{item.title}</h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
                <p className="mt-3 inline-block bg-secondary px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-burgundy rounded-full">
                  {item.tag}
                </p>
              </li>
            ))}
          </ol>
          <div className="relative grid grid-cols-6 gap-4 lg:col-span-6">
            <Plate pic={a} className="col-span-4 aspect-[4/5]" label="On the file" />
            <Plate pic={b} className="col-span-2 mt-16 aspect-[3/4]" />
            <p className="col-span-6 border-t border-border pt-4 text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
              Control points are held on the file until the appointment is live.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── OpenTable — specification ledger with full-height plate ── */
export function OpenTable({
  eyebrow,
  title,
  body,
  columns,
  rows,
  image,
  imageAlt,
  banner = false,
  tag = "Specification",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  columns: string[];
  rows: string[][];
  banner?: boolean;
  tag?: string;
} & ImgProps) {
  const pic = resolvePic(title, image, imageAlt);
  if (banner)
    return (
      <section className="bg-secondary" data-testid="open-table">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
          <figure className="relative h-44 w-full overflow-hidden sm:h-60">
            <img decoding="async" src={pic.image} alt={pic.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <figcaption className="absolute bottom-3 right-3 bg-burgundy px-3 py-1.5 font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white rounded-full">
              {tag}
            </figcaption>
          </figure>
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Intro eyebrow={eyebrow} title={title} {...(body ? { body } : {})} />
            </div>
            <div className="min-w-0 overflow-x-auto lg:col-span-8">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-foreground">
                    {columns.map((c) => (
                      <th key={c} className="py-3 pr-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em]">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr key={i} className="border-b border-border align-top">
                      {row.map((cell, j) => (
                        <td key={j} className={`py-4 pr-6 ${j === 0 ? "font-semibold" : "text-muted-foreground"}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    );
  return (
    <section className="on-ink bg-background" data-testid="open-table">
      <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
        <figure className="relative min-h-[18rem] lg:col-span-4 lg:min-h-full">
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
          <figcaption className="absolute left-6 top-6 bg-burgundy px-3 py-1.5 font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white rounded-full">
            {tag}
          </figcaption>
        </figure>
        <div className="min-w-0 px-5 py-20 sm:py-24 lg:col-span-8 lg:pl-14">
          <Intro eyebrow={eyebrow} title={title} invert {...(body ? { body } : {})} />
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-foreground">
                  {columns.map((c) => (
                    <th
                      key={c}
                      className="py-3 pr-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em]"
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className="border-b border-border align-top">
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className={`py-5 pr-6 ${j === 0 ? "font-semibold" : "text-muted-foreground"}`}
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
      </div>
    </section>
  );
}

/* ── HopFlow — cinematic banner with four markers, steps below ── */
export function HopFlow({
  eyebrow,
  title,
  hops,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  hops: { title: string; body: string }[];
} & ImgProps) {
  const steps = hops.slice(0, 4);
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="hop-flow">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <Intro eyebrow={eyebrow} title={title} />
        <figure className="relative mt-12 h-56 w-full overflow-hidden sm:aspect-[21/8] sm:h-auto">
          <img decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className="no-reveal absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
            aria-hidden
          />
          <div className="absolute inset-x-8 bottom-10 hidden sm:block" aria-hidden>
            <span className="absolute inset-x-0 top-1/2 h-px bg-white/50" />
            <div className="relative flex justify-between">
              {steps.map((s, i) => (
                <span key={s.title} className="flex flex-col items-center gap-2">
                  <span className="h-3 w-3 bg-burgundy-bright ring-4 ring-black/40" />
                  <span className="font-display text-xs text-white/80">
                    <KitMark />
                  </span>
                </span>
              ))}
            </div>
          </div>
        </figure>
        <ol className="grid divide-y divide-border border-b border-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {steps.map((h, i) => (
            <li
              key={h.title}
              className="group py-8 sm:px-6 sm:first:pl-0 lg:border-l lg:border-border lg:first:border-l-0"
            >
              <span className="font-display text-4xl leading-none text-burgundy/30 transition-colors group-hover:text-burgundy">
                <KitMark />
              </span>
              <h3 className="mt-4 font-display text-xl">{h.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{h.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── AxisMatrix — 2×2 with a plate on the axis, one quadrant lit ── */
export function AxisMatrix({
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
} & ImgProps) {
  const pic = resolvePic(title, image, imageAlt);
  const lit = hashKey(title) % 4;
  return (
    <section className="bg-secondary" data-testid="axis-matrix">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Intro eyebrow={eyebrow} title={title} {...(body ? { body } : {})} />
            <Plate pic={pic} className="mt-10 aspect-[4/3]" label={`${yLabel[1]} · ${xLabel[1]}`} />
          </div>
          <div className="lg:col-span-8">
            <div className="grid grid-cols-[auto_1fr] gap-4">
              <span className="text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground [writing-mode:vertical-rl] rotate-180">
                {yLabel[0]} ← → {yLabel[1]}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {quadrants.slice(0, 4).map((q, i) => (
                  <article
                    key={q.title}
                    className={`min-h-[200px] p-7 ${i === lit ? "bg-burgundy text-burgundy-foreground" : "bg-background"} rounded-[1.25rem] overflow-hidden`}
                  >
                    <span
                      className={`font-display text-xs ${i === lit ? "text-burgundy-foreground/70" : "text-muted-foreground"}`}
                    >
                      <KitMark />
                    </span>
                    <h3 className="mt-4 font-display text-xl">{q.title}</h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${i === lit ? "text-burgundy-foreground/85" : "text-muted-foreground"}`}
                    >
                      {q.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <div className="mt-3 flex justify-between pl-8 text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">
              <span>{xLabel[0]}</span>
              <span>{xLabel[1]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── MappingGrid — six map tiles, each with its own thumbnail ── */
export function MappingGrid({
  eyebrow,
  title,
  body,
  steps,
  images,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  steps: { title: string; body: string }[];
  images?: Pic[];
}) {
  const cells = steps.slice(0, 6);
  const pics = distinctPics(title, cells.length, images);
  return (
    <section className="on-ink bg-background" data-testid="mapping-grid">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <Intro eyebrow={eyebrow} title={title} invert {...(body ? { body } : {})} />
        <ol className={`mt-14 grid gap-px bg-border sm:grid-cols-2 ${cells.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
          {cells.map((s, i) => {
            const p = pics[i % pics.length]!;
            return (
              <li key={s.title} className="group bg-background">
                <figure className="relative aspect-[16/9] overflow-hidden">
                  <img decoding="async"
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="no-reveal absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-burgundy px-3 py-1.5 font-display text-sm text-white rounded-full">
                    <KitMark />
                  </span>
                </figure>
                <div className="p-7">
                  <h3 className="font-sans text-base font-semibold uppercase tracking-[0.08em]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ── ArchitectureGrid — 3×3 discipline matrix with a photographic keystone ── */
export function ArchitectureGrid({
  eyebrow,
  title,
  items,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  items: { title: string; body: string }[];
} & ImgProps) {
  const pic = resolvePic(title, image, imageAlt);
  const cells = items.slice(0, 8);
  return (
    <section className="bg-background" data-testid="architecture-grid">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <Intro eyebrow={eyebrow} title={title} />
        <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {cells.map((it, i) => {
            const node = (
              <article
                key={it.title}
                className="flex gap-4 bg-background px-7 py-8 transition-colors hover:bg-secondary rounded-[1.25rem]"
              >
                <span className="font-display text-2xl leading-none text-burgundy/40">
                  <KitMark />
                </span>
                <div>
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.1em]">
                    {it.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
                </div>
              </article>
            );
            if (i === 4) {
              return [
                <Plate
                  key="keystone"
                  pic={pic}
                  className="min-h-[14rem] bg-background"
                  label="Keystone"
                />,
                node,
              ];
            }
            return node;
          })}
          {cells.length < 5 ? <Plate pic={pic} className="min-h-[14rem]" label="Keystone" /> : null}
        </div>
      </div>
    </section>
  );
}

/* ── MethodTrack — burgundy field, portrait plate, four-step 2×2 ── */
export function MethodTrack({
  eyebrow,
  title,
  steps,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  steps: { title: string; body: string }[];
} & ImgProps) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-burgundy text-burgundy-foreground" data-testid="method-track">
      <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
        <figure className="relative min-h-[20rem] lg:col-span-5">
          <img decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className="no-reveal absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-burgundy/80 to-transparent lg:bg-gradient-to-l"
            aria-hidden
          />
          <figcaption className="absolute bottom-8 left-8 font-display text-6xl leading-none text-white/90 sm:text-8xl">
            {String(steps.slice(0, 4).length).padStart(2, "0")}
            <span className="ml-3 align-middle text-[0.6rem] font-sans font-semibold uppercase tracking-[0.24em] text-white/70">
              steps
            </span>
          </figcaption>
        </figure>
        <div className="px-5 py-20 sm:py-24 lg:col-span-7 lg:pl-14">
          <p className="font-label text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-white/70">
            {eyebrow}
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl leading-[1.12] sm:text-5xl">
            {title}
          </h2>
          <span className="mt-5 block h-0.5 w-14 bg-white/60" aria-hidden />
          <ol className="mt-12 grid gap-px bg-white/20 sm:grid-cols-2">
            {steps.slice(0, 4).map((s, i) => (
              <li key={s.title} className="bg-burgundy p-7 rounded-[1.25rem]">
                <span className="font-display text-xs tracking-[0.2em] text-white/70">
                  STEP <KitMark />
                </span>
                <h3 className="mt-4 font-display text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export type BriefingData = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  images: Pic[];
  layers: { layer: string; owner: string; body: string }[];
  findings: { title: string; body: string }[];
  principles: { title: string; body: string }[];
  heat: { label: string; level: "high" | "mid" | "low" }[];
  spine: { title: string; body: string; tag: string }[];
  hops: { title: string; body: string }[];
  table: { eyebrow: string; title: string; body?: string; columns: string[]; rows: string[][] };
  matrix: {
    eyebrow: string;
    title: string;
    body?: string;
    xLabel: [string, string];
    yLabel: [string, string];
    quadrants: { title: string; body: string }[];
  };
  mapping: { title: string; body: string }[];
  architecture: { title: string; body: string }[];
  method: { title: string; body: string }[];
};

const defaultLayers = [
  {
    layer: "Board",
    owner: "Owner / director",
    body: "Names the decision, the date and the cost of a miss.",
  },
  {
    layer: "Practice",
    owner: "H-Hunters",
    body: "Specifies the work, maps the market and puts a name on the table.",
  },
  {
    layer: "Floor",
    owner: "Managers & producers",
    body: "The work only counts when it is used without a consultant in the room.",
  },
];

const defaultMethod = [
  {
    title: "Specify",
    body: "Write the decision, the owner and the date before anyone is approached.",
  },
  {
    title: "Map",
    body: "Name the market as it actually sits — incumbents, movers, and what would shift them.",
  },
  { title: "Recommend", body: "A shortlist that is an argument, not a folder of CVs." },
  { title: "Land", body: "Stay on the file through the first hundred days." },
];

export function packBriefing(
  input: Pick<BriefingData, "id" | "kicker" | "title" | "body"> & Partial<BriefingData>,
): BriefingData {
  const method = input.method?.length ? input.method : defaultMethod;
  const findings = input.findings?.length
    ? input.findings
    : method.map((m) => ({ title: m.title, body: m.body }));
  const layers = input.layers?.length ? input.layers : defaultLayers;
  const heat = input.heat?.length
    ? input.heat
    : findings.slice(0, 5).map((f, i) => ({
        label: f.title,
        level: (i < 2 ? "high" : i < 4 ? "mid" : "low") as "high" | "mid" | "low",
      }));
  const hops = input.hops?.length ? input.hops : method.slice(0, 4);
  const mapping = input.mapping?.length ? input.mapping : method;
  const architecture = input.architecture?.length
    ? input.architecture
    : findings.slice(0, 9).map((f) => ({ title: f.title, body: f.body }));
  const principles = input.principles?.length ? input.principles : findings.slice(0, 4);
  const spine = input.spine?.length
    ? input.spine
    : method.map((m, i) => ({
        title: m.title,
        body: m.body,
        tag: ["Specify", "Evidence", "Decision", "Hold"][i] ?? "Hold",
      }));
  const quadrants = [
    ...(input.matrix?.quadrants?.length
      ? input.matrix.quadrants
      : findings.slice(0, 4).map((f) => ({ title: f.title, body: f.body }))),
  ];
  while (quadrants.length < 4) {
    quadrants.push({
      title: method[quadrants.length]?.title ?? "Hold",
      body: method[quadrants.length]?.body ?? input.body,
    });
  }
  const rows = input.table?.rows?.length
    ? input.table.rows
    : findings.slice(0, 6).map((f) => [f.title, f.body]);

  return {
    id: input.id,
    kicker: input.kicker,
    title: input.title,
    body: input.body,
    images: input.images?.length ? input.images : pickPics(input.id, 6),
    layers,
    findings,
    principles,
    heat,
    spine,
    hops,
    table: {
      eyebrow: input.table?.eyebrow ?? `${input.kicker} · Specification`,
      title: input.table?.title ?? "What we validate before the work starts.",
      ...(input.table?.body ? { body: input.table.body } : {}),
      columns: input.table?.columns ?? ["Element", "What good looks like"],
      rows,
    },
    matrix: {
      eyebrow: input.matrix?.eyebrow ?? `${input.kicker} · How we respond`,
      title: input.matrix?.title ?? "The right model for the shape of the mandate.",
      ...(input.matrix?.body ? { body: input.matrix.body } : {}),
      xLabel: input.matrix?.xLabel ?? ["Operational role", "Business-critical role"],
      yLabel: input.matrix?.yLabel ?? ["Available talent", "Scarce talent"],
      quadrants: quadrants.slice(0, 4),
    },
    mapping,
    architecture: architecture.slice(0, 9),
    method: method.slice(0, 4),
  };
}

function mix(id: string, salt: string) {
  return hashKey(`${id}::${salt}`);
}

type Slot =
  | "layers"
  | "findings"
  | "principles"
  | "heat"
  | "spine"
  | "hops"
  | "table"
  | "mapping"
  | "architecture"
  | "method";

const SLOTS: Slot[] = [
  "layers",
  "findings",
  "principles",
  "heat",
  "spine",
  "hops",
  "table",
  "mapping",
  "architecture",
  "method",
];

function renderSlot(data: BriefingData, slot: Slot, i: number) {
  const p = data.images[i % data.images.length]!;
  const img = { image: p.image, imageAlt: p.alt };
  switch (slot) {
    case "layers":
      return (
        <LayerModel
          eyebrow={`${data.kicker} · Operating model`}
          title="How this practice sits inside the organisation."
          body={data.body}
          layers={data.layers}
          {...img}
        />
      );
    case "findings":
      return (
        <FindingsLedger
          eyebrow={`${data.kicker} · Key findings`}
          title="What we typically find before the work starts."
          items={data.findings}
          {...img}
        />
      );
    case "principles":
      return (
        <PrincipleStack
          eyebrow={`${data.kicker} · Principles`}
          title="How we talk about this work."
          items={data.principles}
          {...img}
        />
      );
    case "heat":
      return (
        <HeatPanel
          eyebrow={`${data.kicker} · Pressure`}
          title="Where the brief usually concentrates."
          rows={data.heat}
          {...img}
        />
      );
    case "spine":
      return (
        <ControlSpine
          eyebrow={`${data.kicker} · Control`}
          title={data.title}
          items={data.spine}
          {...img}
        />
      );
    case "hops":
      return (
        <HopFlow
          eyebrow={`${data.kicker} · How the flow works`}
          title="From first fact to a working system."
          hops={data.hops}
          {...img}
        />
      );
    case "table":
      return (
        <OpenTable
          eyebrow={data.table.eyebrow}
          title={data.table.title}
          {...(data.table.body ? { body: data.table.body } : {})}
          columns={data.table.columns}
          rows={data.table.rows}
          {...img}
        />
      );
    case "mapping":
      return (
        <MappingGrid
          eyebrow={`${data.kicker} · Market mapping`}
          title="How the work is actually sequenced."
          body={data.body}
          steps={data.mapping}
          images={data.images}
        />
      );
    case "architecture":
      return (
        <ArchitectureGrid
          eyebrow={`${data.kicker} · Architecture`}
          title="The disciplines this brief actually uses."
          items={data.architecture}
          {...img}
        />
      );
    case "method":
      return (
        <MethodTrack
          eyebrow={`${data.kicker} · How we work`}
          title="From mandate to a result someone will still defend."
          steps={data.method}
          {...img}
        />
      );
  }
}

export function BriefingStack({ data }: { data: BriefingData }) {
  const start = mix(data.id, "seq") % SLOTS.length;
  const stride = 3;
  const picked = [0, 1, 2, 3, 4, 5].map((i) => SLOTS[(start + i * stride) % SLOTS.length]!);
  return (
    <>
      {picked.map((slot, i) => (
        <div key={slot}>{renderSlot(data, slot, i)}</div>
      ))}
    </>
  );
}
