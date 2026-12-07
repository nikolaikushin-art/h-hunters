import { KitMark } from "@/components/site/editorial-kit";
import type { ReactNode } from "react";

/** Original executive visual models — not card grids, not renamed headings. */

type ModelVisual = {
  image?: string;
  imageAlt?: string;
};

export type PageModel = ModelVisual & (
  | {
      kind: "spine";
      kicker: string;
      statement: string;
      implication: string;
      objective: string;
      constraints: { label: string; copy: string }[];
      choices: { label: string; copy: string }[];
      paths: { label: string; copy: string }[];
    }
  | {
      kind: "funnel";
      kicker: string;
      statement: string;
      implication: string;
      stages: { gate: string; title: string; leak: string }[];
    }
  | {
      kind: "equation";
      kicker: string;
      statement: string;
      implication: string;
      factors: { symbol: string; name: string; copy: string }[];
      product: string;
    }
  | {
      kind: "matrix";
      kicker: string;
      statement: string;
      implication: string;
      x: { low: string; high: string };
      y: { low: string; high: string };
      cells: { q: string; title: string; copy: string }[];
    }
  | {
      kind: "chain";
      kicker: string;
      statement: string;
      implication: string;
      links: { cause: string; effect: string; ifFails: string }[];
    }
  | {
      kind: "curve";
      kicker: string;
      statement: string;
      implication: string;
      stages: { x: string; title: string; copy: string }[];
    }
  | {
      kind: "fork";
      kicker: string;
      statement: string;
      question: string;
      left: { title: string; copy: string; consequence: string };
      right: { title: string; copy: string; consequence: string };
    }
  | {
      kind: "ring";
      kicker: string;
      statement: string;
      implication: string;
      stages: { mark: string; title: string; copy: string }[];
    }
  | {
      kind: "tree";
      kicker: string;
      statement: string;
      implication: string;
      root: string;
      branches: { title: string; leaves: string[] }[];
    }
  | {
      kind: "layers";
      kicker: string;
      statement: string;
      implication: string;
      bands: { altitude: string; title: string; copy: string }[];
    });

function Shell({
  kicker,
  statement,
  implication,
  children,
  invert = false,
  image,
  imageAlt,
}: {
  kicker: string;
  statement: string;
  implication: string;
  children: ReactNode;
  invert?: boolean | undefined;
  image?: string | undefined;
  imageAlt?: string | undefined;
}) {
  return (
    <section className={invert ? "bg-ink py-20 text-white sm:py-28" : "border-y border-border bg-background py-20 sm:py-28"}>
      <div className="mx-auto max-w-6xl px-6">
        <p className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${invert ? "text-white/45" : "text-burgundy"}`}>
          {kicker}
        </p>
        <h2 className="mt-4 max-w-4xl font-display text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl">
          {statement}
        </h2>
        {image ? (
          <figure className="reveal group relative mt-10 overflow-hidden">
            <img loading="lazy" decoding="async" src={image} alt={imageAlt ?? ""} className="aspect-[21/9] w-full object-cover" />
            {imageAlt ? (
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent p-5 sm:p-6">
                <span className="block max-w-2xl font-display text-base leading-snug text-white sm:text-lg">{imageAlt}</span>
              </figcaption>
            ) : null}
          </figure>
        ) : null}
        {children}
        <p className={`mt-12 max-w-3xl border-t pt-8 text-[15px] leading-8 ${invert ? "border-white/15 text-white/70" : "border-border text-muted-foreground"}`}>
          <span className={`mr-3 text-[10px] font-semibold uppercase tracking-[0.2em] ${invert ? "text-white/40" : "text-burgundy"}`}>
            Therefore
          </span>
          {implication}
        </p>
      </div>
    </section>
  );
}

function Spine(m: Extract<PageModel, { kind: "spine" }>) {
  return (
    <Shell kicker={m.kicker} statement={m.statement} implication={m.implication} image={m.image} imageAlt={m.imageAlt}>
      <p className="mt-8 font-display text-xl text-foreground">{m.objective}</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">Constraints that bind the work</p>
          <ol className="mt-5 space-y-5">
            {m.constraints.map((c, i) => (
              <li key={c.label} className="rounded-md border border-border bg-background p-4">
                <p className="font-display text-lg">
                  <span className="mr-2 text-burgundy"><KitMark /></span>
                  {c.label}
                </p>
                <p className="mt-2 text-[14px] leading-7 text-muted-foreground">{c.copy}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">Choices management must make</p>
          <ol className="mt-5 space-y-5">
            {m.choices.map((c) => (
              <li key={c.label} className="border-l-2 border-burgundy/50 pl-4">
                <p className="font-display text-lg">{c.label}</p>
                <p className="mt-2 text-[14px] leading-7 text-muted-foreground">{c.copy}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-4 bg-secondary p-7 rounded-[1.25rem]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">Execution paths</p>
          <ol className="mt-5 space-y-6">
            {m.paths.map((p) => (
              <li key={p.label}>
                <p className="font-display text-lg">{p.label}</p>
                <p className="mt-2 text-[14px] leading-7 text-muted-foreground">{p.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Shell>
  );
}

function Funnel(m: Extract<PageModel, { kind: "funnel" }>) {
  return (
    <Shell kicker={m.kicker} statement={m.statement} implication={m.implication} invert image={m.image} imageAlt={m.imageAlt}>
      <ol className="mt-14 space-y-0">
        {m.stages.map((s, i) => (
          <li
            key={s.gate}
            className="mx-auto border border-white/15 bg-white/5 px-6 py-5 rounded-[1.25rem]"
            style={{ width: `${100 - i * 12}%`, minWidth: "42%" }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="font-display text-lg">
                <span className="mr-3 text-white/40">{s.gate}</span>
                {s.title}
              </p>
            </div>
            <p className="mt-2 text-[13px] leading-6 text-white/55">Leak if skipped: {s.leak}</p>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

function Equation(m: Extract<PageModel, { kind: "equation" }>) {
  return (
    <Shell kicker={m.kicker} statement={m.statement} implication={m.implication} image={m.image} imageAlt={m.imageAlt}>
      <div className="mt-12 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
        {m.factors.map((f, i) => (
          <div key={f.symbol} className="flex flex-1 items-center gap-4">
            <article className="flex-1 border border-border p-6 rounded-[1.25rem]">
              <p className="font-display text-4xl text-burgundy">{f.symbol}</p>
              <h3 className="mt-3 font-display text-xl">{f.name}</h3>
              <p className="mt-2 text-[14px] leading-7 text-muted-foreground">{f.copy}</p>
            </article>
            {i < m.factors.length - 1 ? (
              <span className="hidden font-display text-3xl text-burgundy lg:block" aria-hidden>
                ×
              </span>
            ) : (
              <span className="hidden font-display text-3xl text-burgundy lg:block" aria-hidden>
                =
              </span>
            )}
          </div>
        ))}
        <article className="border border-burgundy bg-burgundy px-6 py-8 text-white lg:max-w-[16rem] rounded-[1.25rem]">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">The product</p>
          <p className="mt-3 font-display text-2xl leading-snug">{m.product}</p>
        </article>
      </div>
    </Shell>
  );
}

function Matrix(m: Extract<PageModel, { kind: "matrix" }>) {
  return (
    <Shell kicker={m.kicker} statement={m.statement} implication={m.implication} image={m.image} imageAlt={m.imageAlt}>
      <div className="mt-12 grid grid-cols-[auto_1fr_1fr] gap-px bg-border">
        <div className="bg-background" />
        <p className="bg-secondary px-4 py-3 text-center text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {m.x.low}
        </p>
        <p className="bg-secondary px-4 py-3 text-center text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {m.x.high}
        </p>
        <p className="flex items-center bg-secondary px-3 py-6 text-[11px] uppercase tracking-[0.16em] text-muted-foreground [writing-mode:vertical-rl] rotate-180">
          {m.y.high}
        </p>
        {m.cells.slice(0, 2).map((c) => (
          <article key={c.q} className="bg-background p-6 rounded-[1.25rem]">
            <p className="text-[10px] text-burgundy">{c.q}</p>
            <h3 className="mt-2 font-display text-xl">{c.title}</h3>
            <p className="mt-2 text-[14px] leading-7 text-muted-foreground">{c.copy}</p>
          </article>
        ))}
        <p className="flex items-center bg-secondary px-3 py-6 text-[11px] uppercase tracking-[0.16em] text-muted-foreground [writing-mode:vertical-rl] rotate-180">
          {m.y.low}
        </p>
        {m.cells.slice(2, 4).map((c) => (
          <article key={c.q} className="bg-background p-6 rounded-[1.25rem]">
            <p className="text-[10px] text-burgundy">{c.q}</p>
            <h3 className="mt-2 font-display text-xl">{c.title}</h3>
            <p className="mt-2 text-[14px] leading-7 text-muted-foreground">{c.copy}</p>
          </article>
        ))}
      </div>
    </Shell>
  );
}

function Chain(m: Extract<PageModel, { kind: "chain" }>) {
  return (
    <Shell kicker={m.kicker} statement={m.statement} implication={m.implication} invert image={m.image} imageAlt={m.imageAlt}>
      <ol className="mt-12">
        {m.links.map((l, i) => (
          <li key={l.cause} className="grid gap-2 border-t border-white/15 py-7 lg:grid-cols-12 lg:items-start">
            <p className="font-display text-sm text-white/35 lg:col-span-1"><KitMark /></p>
            <p className="font-display text-xl lg:col-span-4">{l.cause}</p>
            <p className="text-[15px] leading-7 text-white/75 lg:col-span-4">→ {l.effect}</p>
            <p className="text-[13px] leading-6 text-white/45 lg:col-span-3">If this fails: {l.ifFails}</p>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

function Curve(m: Extract<PageModel, { kind: "curve" }>) {
  return (
    <Shell kicker={m.kicker} statement={m.statement} implication={m.implication} image={m.image} imageAlt={m.imageAlt}>
      <svg viewBox="0 0 800 160" className="mt-10 w-full text-burgundy" aria-hidden>
        <path d="M20 140 C 180 140, 220 40, 400 70 S 620 20, 780 30" fill="none" stroke="currentColor" strokeWidth="2" />
        {m.stages.map((s, i) => {
          const x = 40 + i * (720 / Math.max(m.stages.length - 1, 1));
          return <circle key={s.x} cx={x} cy={140 - i * 28} r="5" fill="currentColor" />;
        })}
      </svg>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {m.stages.map((s) => (
          <article key={s.x} className="border-t border-border pt-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-burgundy">{s.x}</p>
            <h3 className="mt-2 font-display text-xl">{s.title}</h3>
            <p className="mt-2 text-[14px] leading-7 text-muted-foreground">{s.copy}</p>
          </article>
        ))}
      </div>
    </Shell>
  );
}

function Fork(m: Extract<PageModel, { kind: "fork" }>) {
  return (
    <Shell kicker={m.kicker} statement={m.statement} implication={`${m.left.consequence} ${m.right.consequence}`} image={m.image} imageAlt={m.imageAlt}>
      <p className="mt-10 max-w-2xl font-display text-2xl">{m.question}</p>
      <div className="mt-10 grid lg:grid-cols-2">
        <article className="border border-border p-8 rounded-[1.25rem]">
          <p className="text-[10px] uppercase tracking-[0.2em] text-burgundy">Path A</p>
          <h3 className="mt-3 font-display text-2xl">{m.left.title}</h3>
          <p className="mt-4 text-[15px] leading-8 text-muted-foreground">{m.left.copy}</p>
          <p className="mt-6 border-t border-border pt-5 text-[14px] leading-7">{m.left.consequence}</p>
        </article>
        <article className="border border-border border-t-0 bg-ink p-8 text-white lg:border-l-0 lg:border-t rounded-[1.25rem]">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Path B</p>
          <h3 className="mt-3 font-display text-2xl">{m.right.title}</h3>
          <p className="mt-4 text-[15px] leading-8 text-white/70">{m.right.copy}</p>
          <p className="mt-6 border-t border-white/15 pt-5 text-[14px] leading-7">{m.right.consequence}</p>
        </article>
      </div>
    </Shell>
  );
}

function Ring(m: Extract<PageModel, { kind: "ring" }>) {
  return (
    <Shell kicker={m.kicker} statement={m.statement} implication={m.implication} image={m.image} imageAlt={m.imageAlt}>
      <ol className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
        {m.stages.map((s) => (
          <li key={s.mark} className="bg-background p-6 rounded-[1.25rem]">
            <p className="font-display text-sm text-burgundy">{s.mark}</p>
            <h3 className="mt-4 font-display text-xl">{s.title}</h3>
            <p className="mt-3 text-[14px] leading-7 text-muted-foreground">{s.copy}</p>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

function Tree(m: Extract<PageModel, { kind: "tree" }>) {
  return (
    <Shell kicker={m.kicker} statement={m.statement} implication={m.implication} invert image={m.image} imageAlt={m.imageAlt}>
      <p className="mt-10 border border-white/20 px-6 py-5 font-display text-2xl">{m.root}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {m.branches.map((b) => (
          <article key={b.title} className="border-t border-white/20 pt-6">
            <h3 className="font-display text-xl">{b.title}</h3>
            <ul className="mt-4 space-y-3">
              {b.leaves.map((leaf) => (
                <li key={leaf} className="border-l border-white/25 pl-4 text-[14px] leading-7 text-white/70">
                  {leaf}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Shell>
  );
}

function Layers(m: Extract<PageModel, { kind: "layers" }>) {
  return (
    <Shell kicker={m.kicker} statement={m.statement} implication={m.implication} image={m.image} imageAlt={m.imageAlt}>
      <ol className="mt-12">
        {m.bands.map((b, i) => (
          <li
            key={b.title}
            className="border-x border-t border-border px-6 py-6 last:border-b"
            style={{ marginLeft: `${i * 1.5}rem`, marginRight: `${(m.bands.length - 1 - i) * 1.5}rem` }}
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-burgundy">{b.altitude}</p>
            <h3 className="mt-2 font-display text-2xl">{b.title}</h3>
            <p className="mt-2 max-w-3xl text-[15px] leading-8 text-muted-foreground">{b.copy}</p>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

export function renderPageModel(model: PageModel) {
  switch (model.kind) {
    case "spine":
      return <Spine {...model} />;
    case "funnel":
      return <Funnel {...model} />;
    case "equation":
      return <Equation {...model} />;
    case "matrix":
      return <Matrix {...model} />;
    case "chain":
      return <Chain {...model} />;
    case "curve":
      return <Curve {...model} />;
    case "fork":
      return <Fork {...model} />;
    case "ring":
      return <Ring {...model} />;
    case "tree":
      return <Tree {...model} />;
    case "layers":
      return <Layers {...model} />;
    default:
      return null;
  }
}
