import { KitMark } from "@/components/site/editorial-kit";
import type { HumanBlock, HumanBrief } from "@/lib/human-types";
import { getHuman } from "@/lib/human-briefs";

function Fig({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return <img decoding="async" src={src} alt={alt} className={className ?? "absolute inset-0 h-full w-full object-cover"} loading="lazy" />;
}

function Inhabited({
  kicker,
  title,
  lead,
  image,
  alt,
  observations,
}: Extract<HumanBlock, { layout: "inhabited" }>) {
  return (
    <section className="border-y border-border bg-background">
      <div className="grid lg:grid-cols-12">
        <div className="reveal relative min-h-[340px] overflow-hidden lg:col-span-7 lg:min-h-[560px]">
          <Fig src={image} alt={alt} />
          <div className="absolute inset-x-5 bottom-5 max-w-sm border border-white/20 bg-ink/80 p-5 backdrop-blur-md sm:inset-x-8 sm:bottom-8 rounded-[1.25rem]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-burgundy">{kicker}</p>
            <p className="mt-2 font-display text-lg leading-snug text-white">{observations[0]?.title}</p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-white/70">{observations.length} principles</p>
          </div>
        </div>
        <div className="flex flex-col justify-center bg-secondary px-6 py-16 sm:px-10 lg:col-span-5 lg:px-12 lg:py-20 rounded-[1.25rem]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-burgundy">{kicker}</p>
          <h2 className="mt-5 font-display text-3xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="mt-5 text-[16px] leading-8 text-muted-foreground">{lead}</p>
          <ol className="mt-10 space-y-6 border-t border-border pt-8">
            {observations.map((o) => (
              <li key={o.mark} className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="font-display text-sm text-burgundy">{o.mark}</span>
                <div>
                  <h3 className="font-display text-lg text-foreground">{o.title}</h3>
                  <p className="mt-2 text-[14px] leading-7 text-muted-foreground">{o.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Room({ kicker, title, lead, image, alt, notes }: Extract<HumanBlock, { layout: "room" }>) {
  return (
    <section className="reveal-media relative min-h-[78vh] overflow-hidden">
      <Fig src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
      <div className="relative mx-auto flex min-h-[78vh] max-w-[100rem] flex-col justify-end px-6 py-16 sm:py-24">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/55">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-[1.08] text-white sm:text-5xl">
          {title}
        </h2>
        <p className="mt-5 max-w-xl text-[16px] leading-8 text-white/75">{lead}</p>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {notes.map((n, i) => (
            <article key={n.title} className="rounded-xl border border-white/15 bg-ink/70 p-5 backdrop-blur-md">
              <span className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-burgundy-bright"><KitMark /></span>
              <h3 className="mt-2 font-display text-xl text-white">{n.title}</h3>
              <p className="mt-3 text-[14px] leading-7 text-white/70">{n.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faces({ kicker, title, lead, scenes }: Extract<HumanBlock, { layout: "faces" }>) {
  return (
    <section className="bg-ink py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[100rem] px-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/45">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-medium tracking-tight sm:text-5xl">{title}</h2>
        <p className="mt-5 max-w-2xl text-[16px] leading-8 text-white/65">{lead}</p>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {scenes.map((s) => (
            <figure key={s.caption} className="group relative overflow-hidden">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Fig src={s.image} alt={s.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" aria-hidden />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 p-5 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy-bright">{s.caption}</p>
                <p className="mt-2 text-[14px] leading-7 text-white/85">{s.copy}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Table({ kicker, title, lead, image, alt, questions }: Extract<HumanBlock, { layout: "table" }>) {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto grid max-w-[100rem] items-stretch lg:grid-cols-2">
        <div className="reveal relative min-h-[420px] overflow-hidden">
          <Fig src={image} alt={alt} />
        </div>
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 sm:py-24">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-burgundy">{kicker}</p>
          <h2 className="mt-4 font-display text-3xl font-medium leading-[1.1] sm:text-4xl">{title}</h2>
          <p className="mt-5 text-[16px] leading-8 text-muted-foreground">{lead}</p>
          <dl className="mt-10 divide-y divide-border border-y border-border">
            {questions.map((q) => (
              <div key={q.q} className="py-5">
                <dt className="font-display text-lg text-foreground">{q.q}</dt>
                <dd className="mt-2 text-[14px] leading-7 text-muted-foreground">{q.why}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Good({ kicker, title, lead, image, alt, standards }: Extract<HumanBlock, { layout: "good" }>) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-[100rem] px-6 py-20 sm:py-28">
        <div className="grid items-stretch gap-0 overflow-hidden rounded-2xl lg:grid-cols-12">
          <div className="flex flex-col justify-end bg-ink px-8 py-12 text-white sm:px-10 lg:col-span-5 lg:py-14 rounded-[1.25rem]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-burgundy-bright">{kicker}</p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl">{title}</h2>
            <p className="mt-5 text-[15px] leading-8 text-white/70">{lead}</p>
          </div>
          <div className="reveal relative min-h-[280px] overflow-hidden lg:col-span-7 lg:min-h-[380px]">
            <Fig src={image} alt={alt} />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/40 to-transparent" aria-hidden />
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((s, i) => (
            <article
              key={s.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-background p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="inline-block rounded bg-burgundy px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-white">
                <KitMark />
              </span>
              <h3 className="mt-4 font-display text-xl text-foreground">{s.title}</h3>
              <p className="mt-3 text-[14px] leading-7 text-muted-foreground">{s.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pair({ kicker, title, left, right }: Extract<HumanBlock, { layout: "pair" }>) {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto max-w-[100rem] px-6 py-16 sm:py-20">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-burgundy">{kicker}</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-medium tracking-tight">{title}</h2>
      </div>
      <div className="grid lg:grid-cols-2">
        {[left, right].map((col) => (
          <article key={col.title} className="border-t border-border lg:border-l lg:first:border-l-0">
            <div className="reveal relative aspect-[16/10] overflow-hidden">
              <Fig src={col.image} alt={col.alt} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 px-6 pb-8 pt-16 sm:px-10">
                <h3 className="font-display text-2xl text-white">{col.title}</h3>
                <p className="mt-3 max-w-lg text-[15px] leading-8 text-white/75">{col.copy}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Dispatch({ kicker, title, lead, image, alt, items }: Extract<HumanBlock, { layout: "dispatch" }>) {
  return (
    <section className="bg-ink text-white">
      <div className="grid lg:grid-cols-12">
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:col-span-5 lg:px-16 lg:py-24">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/45">{kicker}</p>
          <h2 className="mt-5 font-display text-3xl font-medium leading-[1.08] sm:text-4xl">{title}</h2>
          <p className="mt-5 text-[16px] leading-8 text-white/65">{lead}</p>
          <ol className="mt-10 space-y-3">
            {items.map((item) => (
              <li key={item.mark} className="grid grid-cols-[2.5rem_1fr] gap-3 rounded-lg border border-white/12 bg-white/5 px-4 py-4">
                <span className="font-display text-sm text-burgundy-bright">{item.mark}</span>
                <p className="text-[14px] leading-7 text-white/85">{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="reveal relative min-h-[320px] overflow-hidden lg:col-span-7 lg:min-h-[560px]">
          <Fig src={image} alt={alt} />
        </div>
      </div>
    </section>
  );
}

export function renderHumanBlock(block: HumanBlock, key: string | number) {
  switch (block.layout) {
    case "inhabited":
      return <Inhabited key={key} {...block} />;
    case "room":
      return <Room key={key} {...block} />;
    case "faces":
      return <Faces key={key} {...block} />;
    case "table":
      return <Table key={key} {...block} />;
    case "good":
      return <Good key={key} {...block} />;
    case "pair":
      return <Pair key={key} {...block} />;
    case "dispatch":
      return <Dispatch key={key} {...block} />;
    default:
      return null;
  }
}

export function HumanSlot({
  id,
  slot,
}: {
  id: string;
  slot: "open" | "close";
}) {
  const human = getHuman(id);
  if (!human) return null;
  const block = slot === "open" ? human.open : human.close;
  return <div data-human-slot={`${id}-${slot}`}>{renderHumanBlock(block, slot)}</div>;
}

export function HumanPass({ brief }: { brief: HumanBrief }) {
  return (
    <div data-human-pass={brief.id}>
      {renderHumanBlock(brief.open, "open")}
      {renderHumanBlock(brief.close, "close")}
    </div>
  );
}
