import { KitMark } from "@/components/site/editorial-kit";
import { Link } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";
import type { ExecBlock, ExecBrief } from "@/lib/briefs";
import type { HumanBlock } from "@/lib/human-types";
import { getBrief } from "@/lib/briefs";
import { getHuman } from "@/lib/human-briefs";
import { getPageModel } from "@/lib/page-models";
import { renderHumanBlock } from "@/components/site/human";
import { renderPageModel } from "@/components/site/models";
import { pickPic, type Pic } from "./pool";

type WithPic = { pic: Pic };

function Plate({
  pic,
  className = "",
  children,
}: {
  pic: Pic;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <figure className={`relative overflow-hidden ${className}`}>
      <img decoding="async"
        src={pic.image}
        alt={pic.alt}
        loading="lazy"
        className="no-reveal absolute inset-0 h-full w-full object-cover"
      />
      {children}
    </figure>
  );
}

function Fig({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return <img loading="lazy" decoding="async" src={src} alt={alt} className={className ?? "absolute inset-0 h-full w-full object-cover"} />;
}

function ThesisBand({
  kicker,
  title,
  lead,
  image,
  imageAlt,
}: Extract<ExecBlock, { type: "thesis" }>) {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="grid lg:grid-cols-12">
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:col-span-7 lg:px-16 lg:py-24">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-burgundy">
            {kicker}
          </p>
          <h2 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            {title}
          </h2>
          <p className="mt-6 max-w-2xl text-[16px] leading-8 text-muted-foreground">{lead}</p>
        </div>
        <div className="reveal relative min-h-[280px] overflow-hidden lg:col-span-5 lg:min-h-[420px]">
          <Fig src={image} alt={imageAlt} />
        </div>
      </div>
    </section>
  );
}

function DriverColumns({
  kicker,
  title,
  drivers,
  pic,
}: Extract<ExecBlock, { type: "drivers" }> & WithPic) {
  return (
    <section className="bg-background" data-testid="exec-drivers">
      <Plate pic={pic} className="mx-auto h-[22rem] max-w-[100rem] sm:h-[26rem]">
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"
          aria-hidden
        />
        <div className="absolute inset-x-6 bottom-10 sm:inset-x-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy-bright">
            {kicker}
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-tight text-white sm:text-5xl">
            {title}
          </h2>
        </div>
      </Plate>
      <div className="mx-auto max-w-[100rem] px-6 pb-20 sm:pb-28">
        <div className="-mt-10 grid gap-px bg-border shadow-2xl sm:grid-cols-2 lg:grid-cols-4">
          {drivers.map((d) => (
            <article
              key={d.label}
              className="bg-background p-7 transition-colors hover:bg-secondary rounded-[1.25rem]"
            >
              <p className="font-display text-4xl font-medium text-burgundy">{d.mark}</p>
              <h3 className="mt-5 font-display text-xl text-foreground">{d.label}</h3>
              <p className="mt-3 text-[14px] leading-7 text-muted-foreground">{d.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TwoPath({
  kicker,
  title,
  left,
  right,
  pic,
}: Extract<ExecBlock, { type: "paths" }> & WithPic) {
  const alt = pickPic(title, 5);
  return (
    <section className="bg-ink py-20 text-white sm:py-28" data-testid="exec-paths">
      <div className="mx-auto max-w-[100rem] px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy-bright">
          {kicker}
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-tight">{title}</h2>
        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {[
            { col: left, p: pic, tone: "bg-burgundy" },
            { col: right, p: alt, tone: "bg-white/10" },
          ].map(({ col, p, tone }, i) => (
            <div key={col.heading} className={i === 1 ? "lg:mt-16" : ""}>
              <Plate pic={p} className="aspect-[16/9]">
                <span
                  className={`absolute left-3 top-3 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white ${tone}`}
                >
                  Path {i === 0 ? "A" : "B"}
                </span>
              </Plate>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                {col.eyebrow}
              </p>
              <h3 className="mt-3 font-display text-3xl">{col.heading}</h3>
              <p className="mt-4 text-[15px] leading-8 text-white/70">{col.copy}</p>
              <ul className="mt-6 space-y-2 border-t border-white/15 pt-5">
                {col.points.map((pt) => (
                  <li key={pt} className="text-[13px] text-white/60">
                    — {pt}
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

function Ladder({ kicker, title, rungs, pic }: Extract<ExecBlock, { type: "ladder" }> & WithPic) {
  return (
    <section className="bg-secondary py-20 sm:py-28" data-testid="exec-ladder">
      <div className="mx-auto grid max-w-[100rem] gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
            {kicker}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground">
            {title}
          </h2>
          <ol className="mt-12">
            {rungs.map((r, i) => (
              <li
                key={r.title}
                className="grid gap-4 border-t border-foreground/15 py-8 last:border-b sm:grid-cols-[72px_1fr]"
                style={{ marginLeft: `${i * 1.25}rem` }}
              >
                <p className="font-display text-4xl leading-none text-burgundy">
                  <KitMark />
                </p>
                <div>
                  <h3 className="font-display text-2xl text-foreground">{r.title}</h3>
                  <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-burgundy">
                    {r.stage}
                  </p>
                  <p className="mt-3 text-[15px] leading-7 text-muted-foreground">{r.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-5">
          <Plate pic={pic} className="aspect-[3/4] lg:sticky lg:top-28">
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"
              aria-hidden
            />
            <figcaption className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <span className="font-display text-7xl leading-none text-white">
                {String(rungs.length).padStart(2, "0")}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                rungs on the ladder
              </span>
            </figcaption>
          </Plate>
        </div>
      </div>
    </section>
  );
}

function WeightTable({
  kicker,
  title,
  rows,
  pic,
}: Extract<ExecBlock, { type: "weights" }> & WithPic) {
  return (
    <section className="bg-background py-20 sm:py-28" data-testid="exec-weights">
      <div className="mx-auto max-w-[100rem] px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              {kicker}
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground">
              {title}
            </h2>
          </div>
          <Plate pic={pic} className="aspect-[21/9] lg:col-span-5">
            <span className="absolute bottom-3 left-3 bg-burgundy px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white rounded-full">
              Weighted read
            </span>
          </Plate>
        </div>
        <div className="mt-10 border-t-2 border-foreground">
          {rows.map((row, i) => (
            <div
              key={row.criterion}
              className="grid gap-3 border-b border-border py-6 sm:grid-cols-[3rem_1fr_9rem_1.4fr] sm:items-center"
            >
              <span className="font-display text-lg text-burgundy/50">
                <KitMark />
              </span>
              <p className="font-display text-xl text-foreground">{row.criterion}</p>
              <p className="font-display text-3xl text-burgundy">{row.weight}</p>
              <p className="text-[14px] leading-7 text-muted-foreground">{row.reading}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HeatRows({ kicker, title, rows, pic }: Extract<ExecBlock, { type: "heat" }> & WithPic) {
  return (
    <section className="bg-secondary" data-testid="exec-heat">
      <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
        <Plate pic={pic} className="min-h-[18rem] lg:col-span-4">
          <div className="absolute inset-0 bg-burgundy/40 mix-blend-multiply" aria-hidden />
          <figcaption className="absolute bottom-8 left-8 right-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
            {title}
          </figcaption>
        </Plate>
        <div className="px-6 py-20 sm:py-28 lg:col-span-8 lg:pl-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
            {kicker}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground">
            {title}
          </h2>
          <div className="mt-10 space-y-3">
            {rows.map((row) => (
              <div
                key={row.axis}
                className="grid items-center gap-3 bg-background p-4 sm:grid-cols-[200px_1fr_88px] rounded-[1.25rem]"
              >
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-foreground">
                  {row.axis}
                </p>
                <div className="h-3 bg-secondary">
                  <div
                    className={`h-3 ${row.level === "high" ? "w-11/12 bg-burgundy" : row.level === "mid" ? "w-7/12 bg-burgundy/60" : "w-4/12 bg-ink/25"}`}
                  />
                </div>
                <span
                  className={`justify-self-end px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${row.level === "high" ? "bg-burgundy text-white" : row.level === "mid" ? "bg-burgundy/20 text-foreground" : "bg-secondary text-muted-foreground"}`}
                >
                  {row.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LayerCake({
  kicker,
  title,
  layers,
  pic,
}: Extract<ExecBlock, { type: "layers" }> & WithPic) {
  return (
    <section className="bg-background py-20 sm:py-28" data-testid="exec-layers">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
          {kicker}
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-tight text-foreground">
          {title}
        </h2>
        <Plate pic={pic} className="mt-12 aspect-[21/9]">
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
            aria-hidden
          />
        </Plate>
        <div className="relative z-10 -mt-20 space-y-2 px-4 sm:px-12">
          {layers.map((layer, i) => (
            <div
              key={layer.name}
              className={`px-6 py-5 shadow-lg ${i === layers.length - 1 ? "bg-burgundy text-white" : "bg-background"} rounded-[1.25rem]`}
              style={{ marginLeft: `${i * 18}px`, marginRight: `${i * 18}px` }}
            >
              <p
                className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${i === layers.length - 1 ? "text-white/70" : "text-burgundy"}`}
              >
                {layer.band}
              </p>
              <h3 className="mt-1 font-display text-2xl">{layer.name}</h3>
              <p
                className={`mt-2 text-[14px] leading-7 ${i === layers.length - 1 ? "text-white/80" : "text-muted-foreground"}`}
              >
                {layer.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuestionLedger({
  kicker,
  title,
  questions,
  pic,
}: Extract<ExecBlock, { type: "questions" }> & WithPic) {
  return (
    <section className="bg-ink py-20 text-white sm:py-28" data-testid="exec-questions">
      <div className="mx-auto grid max-w-[100rem] gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy-bright">
              {kicker}
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tight">{title}</h2>
            <Plate pic={pic} className="mt-10 aspect-[4/5]">
              <span className="absolute -bottom-4 right-4 font-display text-[8rem] leading-none text-burgundy-bright">
                ?
              </span>
            </Plate>
          </div>
        </div>
        <ol className="lg:col-span-8">
          {questions.map((q, i) => (
            <li
              key={q.q}
              className="grid gap-4 border-t border-white/10 py-8 last:border-b sm:grid-cols-[56px_1fr]"
            >
              <p className="font-display text-3xl leading-none text-burgundy-bright">
                <KitMark />
              </p>
              <div>
                <p className="font-display text-2xl leading-snug">{q.q}</p>
                <p className="mt-3 border-l border-white/20 pl-4 text-[14px] leading-7 text-white/60">
                  {q.why}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Horizon({
  kicker,
  title,
  near,
  mid,
  far,
  pic,
}: Extract<ExecBlock, { type: "horizon" }> & WithPic) {
  const pics = [pic, pickPic(title, 2), pickPic(title, 3)];
  const heights = ["aspect-[16/9]", "aspect-[4/3]", "aspect-[4/5]"];
  return (
    <section className="bg-secondary py-20 sm:py-28" data-testid="exec-horizon">
      <div className="mx-auto max-w-[100rem] px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
          {kicker}
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-tight text-foreground">
          {title}
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:items-end">
          {[
            { label: "Near", ...near },
            { label: "Mid", ...mid },
            { label: "Far", ...far },
          ].map((h, i) => (
            <article key={h.label}>
              <Plate pic={pics[i]!} className={heights[i]!}>
                <span className="absolute left-3 top-3 bg-burgundy px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white rounded-full">
                  {h.label} horizon
                </span>
              </Plate>
              <h3 className="mt-6 border-t-2 border-burgundy pt-5 font-display text-2xl text-foreground">
                {h.title}
              </h3>
              <p className="mt-3 text-[14px] leading-7 text-muted-foreground">{h.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tension({ kicker, title, pairs, pic }: Extract<ExecBlock, { type: "tension" }> & WithPic) {
  return (
    <section className="bg-background py-20 sm:py-28" data-testid="exec-tension">
      <div className="mx-auto grid max-w-[100rem] gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
            {kicker}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground">
            {title}
          </h2>
          <Plate pic={pic} className="mt-10 aspect-[4/5]">
            <span className="absolute inset-y-0 left-1/2 w-px bg-white/70" aria-hidden />
            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-burgundy px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white rounded-full">
              hold both
            </span>
          </Plate>
        </div>
        <div className="space-y-8 lg:col-span-8">
          {pairs.map((p) => (
            <div key={p.left} className="grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
              <div className="bg-secondary p-6 text-right rounded-[1.25rem]">
                <p className="font-display text-xl text-foreground">{p.left}</p>
              </div>
              <div className="flex items-center justify-center px-3">
                <span className="h-full w-px bg-burgundy" aria-hidden />
              </div>
              <div className="bg-burgundy p-6 text-white rounded-[1.25rem]">
                <p className="font-display text-xl">{p.right}</p>
              </div>
              <p className="border-b border-border pb-6 text-[13px] leading-7 text-muted-foreground sm:col-span-3">
                {p.resolution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SequenceFilm({ kicker, title, frames }: Extract<ExecBlock, { type: "film" }>) {
  return (
    <section className="bg-ink py-16 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
          {kicker}
        </p>
        <h2 className="mt-3 font-display text-3xl font-medium tracking-tight">{title}</h2>
      </div>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4">
        {frames.map((f, i) => (
          <figure key={f.caption} className="relative min-h-[280px]">
            <Fig src={f.image} alt={f.alt} />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/50">
                <KitMark />
              </p>
              <p className="mt-1 font-display text-lg">{f.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function PrincipleStack({
  kicker,
  title,
  principles,
  pic,
}: Extract<ExecBlock, { type: "principles" }> & WithPic) {
  return (
    <section className="bg-burgundy py-20 text-white sm:py-28" data-testid="exec-principles">
      <div className="mx-auto max-w-[100rem] px-6">
        <Plate pic={pic} className="aspect-[21/7]">
          <div className="absolute inset-0 bg-gradient-to-r from-burgundy/80 via-burgundy/20 to-transparent" aria-hidden />
          <div className="absolute inset-y-0 left-0 flex max-w-xl flex-col justify-end p-6 sm:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">{kicker}</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">{title}</h2>
          </div>
        </Plate>
        <ol className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {principles.map((p, i) => (
            <li key={p.title} className="relative border-l-2 border-white/40 pl-6">
              <span className="font-display text-6xl leading-none text-white/15"><KitMark /></span>
              <h3 className="-mt-3 font-display text-2xl">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-white/75">{p.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function MapGrid({ kicker, title, cells, pic }: Extract<ExecBlock, { type: "map" }> & WithPic) {
  return (
    <section className="bg-secondary py-20 sm:py-28" data-testid="exec-map">
      <div className="mx-auto max-w-[100rem] px-6">
        <div className="grid gap-6 border-t-2 border-burgundy pt-6 lg:grid-cols-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy lg:col-span-3">
            {kicker}
          </p>
          <h2 className="font-display text-4xl font-medium tracking-tight text-foreground lg:col-span-9">
            {title}
          </h2>
        </div>
        <div className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          <Plate pic={pic} className="min-h-[16rem] sm:col-span-2 lg:col-span-1 lg:row-span-2">
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"
              aria-hidden
            />
            <figcaption className="absolute bottom-6 left-6">
              <span className="font-display text-6xl leading-none text-white">
                {String(cells.length).padStart(2, "0")}
              </span>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                territories mapped
              </p>
            </figcaption>
          </Plate>
          {cells.map((c, i) => (
            <article
              key={c.title}
              className="bg-background p-7 transition-colors hover:bg-secondary rounded-[1.25rem]"
            >
              <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy">
                <span className="font-display text-lg normal-case tracking-normal text-burgundy/40">
                  <KitMark />
                </span>
                {c.region}
              </p>
              <h3 className="mt-3 font-display text-xl text-foreground">{c.title}</h3>
              <p className="mt-3 text-[14px] leading-7 text-muted-foreground">{c.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gate({ kicker, title, gates, pic }: Extract<ExecBlock, { type: "gates" }> & WithPic) {
  return (
    <section className="bg-secondary py-20 sm:py-28" data-testid="exec-gates">
      <div className="mx-auto max-w-[100rem] px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
          {kicker}
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-tight text-foreground">
          {title}
        </h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <Plate pic={pic} className="aspect-[4/5] lg:col-span-4">
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"
              aria-hidden
            />
            <figcaption className="absolute bottom-6 left-6 right-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              {gates.length} gates · none skipped
            </figcaption>
          </Plate>
          <div className="lg:col-span-8">
            {gates.map((g, i) => (
              <div
                key={g.name}
                className="grid gap-4 border-t border-foreground/15 py-7 last:border-b sm:grid-cols-[4rem_1fr]"
                style={{ marginLeft: `${i * 1.5}rem` }}
              >
                <span className="flex h-10 w-10 items-center justify-center bg-burgundy font-display text-sm text-white rounded-full">
                  <KitMark />
                </span>
                <div>
                  <h3 className="font-display text-2xl text-foreground">{g.name}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-muted-foreground">{g.copy}</p>
                  {g.test ? (
                    <p className="mt-2 inline-block bg-background px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-burgundy rounded-full">
                      {g.test}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Ledger({ kicker, title, items, pic }: Extract<ExecBlock, { type: "ledger" }> & WithPic) {
  return (
    <section className="bg-ink text-white" data-testid="exec-ledger">
      <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
        <Plate pic={pic} className="min-h-[18rem] lg:col-span-5">
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent lg:bg-gradient-to-l"
            aria-hidden
          />
        </Plate>
        <div className="px-6 py-20 sm:py-28 lg:col-span-7 lg:pl-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy-bright">
            {kicker}
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-tight">
            {title}
          </h2>
          <dl className="mt-12 grid gap-px bg-white/15 sm:grid-cols-2">
            {items.map((item) => (
              <div key={item.label} className="bg-ink p-7 rounded-[1.25rem]">
                <dt className="font-display text-5xl text-burgundy-bright">{item.mark}</dt>
                <dd className="mt-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/60">
                  {item.label}
                </dd>
                <p className="mt-3 text-[13px] leading-6 text-white/65">{item.copy}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function SplitPriorities({
  kicker,
  title,
  lead,
  image,
  imageAlt,
  items,
  flip,
}: Extract<ExecBlock, { type: "split" }>) {
  return (
    <section className="bg-secondary">
      <div className={`grid lg:grid-cols-2 ${flip ? "lg:[&>figure]:order-2" : ""}`}>
        <figure className="relative min-h-[320px] lg:min-h-[520px]">
          <Fig src={image} alt={imageAlt} />
        </figure>
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
            {kicker}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-8 text-muted-foreground">{lead}</p>
          <ol className="mt-8 space-y-5">
            {items.map((item, i) => (
              <li key={item.title} className="grid grid-cols-[2rem_1fr] gap-4">
                <span className="font-display text-xl text-burgundy">
                  <KitMark />
                </span>
                <div>
                  <h3 className="font-display text-xl text-foreground">{item.title}</h3>
                  <p className="mt-1 text-[14px] leading-7 text-muted-foreground">{item.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Compass({
  kicker,
  title,
  quadrants,
  pic,
}: Extract<ExecBlock, { type: "compass" }> & WithPic) {
  const q = quadrants.slice(0, 4);
  const cell = (item: (typeof q)[number] | undefined, tone: string) =>
    item ? (
      <article key={item.title} className={`min-h-[200px] overflow-hidden rounded-[1.25rem] p-7 ${tone}`}>
        <p
          className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${tone.includes("burgundy") ? "text-white/70" : "text-burgundy"}`}
        >
          {item.pole}
        </p>
        <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
        <p
          className={`mt-3 text-[14px] leading-7 ${tone.includes("burgundy") ? "text-white/80" : "text-muted-foreground"}`}
        >
          {item.copy}
        </p>
      </article>
    ) : null;
  return (
    <section className="bg-background py-20 sm:py-28" data-testid="exec-compass">
      <div className="mx-auto max-w-[100rem] px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
          {kicker}
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-tight text-foreground">
          {title}
        </h2>
        <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1fr]">
          {cell(q[0], "bg-secondary")}
          <Plate pic={pic} className="hidden min-h-[200px] lg:block lg:row-span-2">
            <span
              className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70"
              aria-hidden
            />
            <span
              className="absolute left-1/2 top-1/2 h-px w-32 -translate-x-1/2 bg-white/70"
              aria-hidden
            />
            <span
              className="absolute left-1/2 top-1/2 h-32 w-px -translate-y-1/2 bg-white/70"
              aria-hidden
            />
          </Plate>
          {cell(q[1], "bg-background")}
          {cell(q[2], "bg-burgundy text-white")}
          {cell(q[3], "bg-secondary")}
        </div>
      </div>
    </section>
  );
}

function YieldChain({
  kicker,
  title,
  steps,
  pic,
}: Extract<ExecBlock, { type: "yield" }> & WithPic) {
  return (
    <section className="bg-background py-20 sm:py-28" data-testid="exec-yield">
      <div className="mx-auto max-w-[100rem] px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy">
          {kicker}
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-tight text-foreground">
          {title}
        </h2>
        <div
          className="mt-12 grid gap-px bg-border lg:grid-cols-[1.2fr_repeat(var(--n),1fr)]"
          style={{ "--n": steps.length } as CSSProperties}
        >
          <Plate pic={pic} className="min-h-[16rem]">
            <div
              className="absolute inset-0 bg-gradient-to-r from-transparent to-black/50"
              aria-hidden
            />
            <span className="absolute right-6 top-1/2 -translate-y-1/2 font-display text-5xl text-white">
              →
            </span>
          </Plate>
          {steps.map((s, i) => (
            <div key={s.from} className="relative bg-background p-6 rounded-[1.25rem]">
              <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {s.from}
              </p>
              <p className="mt-3 font-display text-2xl text-foreground">{s.to}</p>
              <p className="mt-3 text-[13px] leading-6 text-muted-foreground">{s.how}</p>
              <span className="absolute bottom-4 right-4 font-display text-lg text-burgundy/40">
                <KitMark />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function briefPics(blocks: ExecBlock[]): Pic[] {
  const out: Pic[] = [];
  for (const b of blocks) {
    if (b.type === "thesis" || b.type === "split") out.push({ image: b.image, alt: b.imageAlt });
    if (b.type === "film") out.push(...b.frames.map((f) => ({ image: f.image, alt: f.alt })));
  }
  return out;
}

function renderBlock(block: ExecBlock, i: number, pics: Pic[]) {
  const seed = "title" in block ? String(block.title) : String(i);
  const pic = pics[i % Math.max(1, pics.length)] ?? pickPic(seed, i);
  switch (block.type) {
    case "thesis":
      return <ThesisBand key={i} {...block} />;
    case "drivers":
      return <DriverColumns key={i} {...block} pic={pic} />;
    case "paths":
      return <TwoPath key={i} {...block} pic={pic} />;
    case "ladder":
      return <Ladder key={i} {...block} pic={pic} />;
    case "weights":
      return <WeightTable key={i} {...block} pic={pic} />;
    case "heat":
      return <HeatRows key={i} {...block} pic={pic} />;
    case "layers":
      return <LayerCake key={i} {...block} pic={pic} />;
    case "questions":
      return <QuestionLedger key={i} {...block} pic={pic} />;
    case "horizon":
      return <Horizon key={i} {...block} pic={pic} />;
    case "tension":
      return <Tension key={i} {...block} pic={pic} />;
    case "film":
      return <SequenceFilm key={i} {...block} />;
    case "principles":
      return <PrincipleStack key={i} {...block} pic={pic} />;
    case "map":
      return <MapGrid key={i} {...block} pic={pic} />;
    case "gates":
      return <Gate key={i} {...block} pic={pic} />;
    case "yield":
      return <YieldChain key={i} {...block} pic={pic} />;
    case "ledger":
      return <Ledger key={i} {...block} pic={pic} />;
    case "split":
      return <SplitPriorities key={i} {...block} />;
    case "compass":
      return <Compass key={i} {...block} pic={pic} />;
    default:
      return null;
  }
}

/** Narrative roles a section can play. A page should carry each role at most once. */
export type SectionRole = "faq" | "process" | "perspective";

const EXEC_ROLE: Partial<Record<ExecBlock["type"], SectionRole>> = {
  questions: "faq",
  ladder: "process",
  gates: "process",
  yield: "process",
  horizon: "process",
  thesis: "perspective",
};

const HUMAN_ROLE: Partial<Record<HumanBlock["layout"], SectionRole>> = {
  table: "faq",
};

export function ExecutivePass({
  id,
  includeOpen = true,
  includeModel = true,
  covered = [],
}: {
  id: string;
  includeOpen?: boolean;
  includeModel?: boolean;
  /** Roles the host page already renders itself — this pass will not repeat them. */
  covered?: SectionRole[];
}) {
  const brief = getBrief(id);
  const human = getHuman(id);
  if (!brief && !human) return null;

  // One section per narrative role, per page: roles the host already carries are skipped,
  // and the pass never repeats a role within itself.
  const taken = new Set<SectionRole>(covered);
  const claim = (role: SectionRole | undefined) => {
    if (!role) return true;
    if (taken.has(role)) return false;
    taken.add(role);
    return true;
  };

  const exec = (brief?.blocks ?? []).filter((b) => claim(EXEC_ROLE[b.type]));
  const placement = human?.placement ?? "wrap";
  const open = human && includeOpen && claim(HUMAN_ROLE[human.open.layout]) ? human.open : null;
  const close = human && claim(HUMAN_ROLE[human.close.layout]) ? human.close : null;

  const pics = briefPics(exec);
  const execNodes = exec.map((b, i) => renderBlock(b, i, pics));
  const openNode = open ? renderHumanBlock(open, `${id}-open`) : null;
  const closeNode = close ? renderHumanBlock(close, `${id}-close`) : null;
  const model = includeModel ? getPageModel(id) : null;
  const modelNode = model ? renderPageModel(model) : null;

  let sequence: ReactNode[] = [];

  if (!includeOpen) {
    sequence = [...execNodes, closeNode];
  } else if (!human) {
    sequence = execNodes;
  } else {
    switch (placement) {
      case "before":
        sequence = [openNode, closeNode, ...execNodes];
        break;
      case "after":
        sequence = [...execNodes, openNode, closeNode];
        break;
      case "interleave": {
        const mid = Math.max(1, Math.ceil(execNodes.length / 2));
        sequence = [...execNodes.slice(0, mid), openNode, ...execNodes.slice(mid), closeNode];
        break;
      }
      case "open": {
        sequence = [openNode, execNodes[0], closeNode, ...execNodes.slice(1)];
        break;
      }
      default:
        sequence = [openNode, ...execNodes, closeNode];
    }
  }

  if (modelNode) {
    const filled = sequence.filter(Boolean);
    const slot =
      filled.length <= 1
        ? 0
        : Math.min(filled.length - 1, 1 + (id.length % Math.max(1, filled.length - 1)));
    sequence = [...filled.slice(0, slot), modelNode, ...filled.slice(slot)];
  }

  return (
    <div data-executive-pass={id}>
      {sequence.filter(Boolean).map((node, i) => (
        <div key={`${id}-seq-${i}`}>{node}</div>
      ))}
    </div>
  );
}

export function ExecClose({
  title,
  copy,
  to,
  cta,
}: {
  title: string;
  copy: string;
  to: string;
  cta: string;
}) {
  return (
    <section className="border-t border-border bg-background py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-3xl text-foreground">{title}</h2>
          <p className="mt-3 max-w-xl text-[15px] leading-7 text-muted-foreground">{copy}</p>
        </div>
        <Link
          to={to}
          className="text-[12px] font-semibold uppercase tracking-[0.16em] text-burgundy"
        >
          {cta} →
        </Link>
      </div>
    </section>
  );
}

export type { ExecBrief };
