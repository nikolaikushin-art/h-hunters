import { KitMark } from "@/components/site/editorial-kit";
import { pickPics, resolvePic, distinctPics } from "./pool";
import { GlassTag, glass } from "./editorial-kit";

/**
 * Editorial visual production blocks.
 * Designed as compositions, not card grids.
 */

export type VisualChapter = {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  flip?: boolean;
  points?: string[];
};

export function FullBleedMoment({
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
}) {
  return (
    <section className="reveal-media relative min-h-[70vh] overflow-hidden">
      <img loading="lazy" decoding="async" src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
      <div className="relative mx-auto flex min-h-[70vh] max-w-[100rem] flex-col justify-end px-5 lg:px-8 py-16 sm:py-24">
        <p className="eyebrow-invert">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.08] text-white sm:text-5xl">
          {title}
        </h2>
        {body ? (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75">{body}</p>
        ) : null}
      </div>
    </section>
  );
}

export function VisualChapterSplit({ chapter }: { chapter: VisualChapter }) {
  return (
    <section className="border-b border-border bg-background">
      <div
        className={`mx-auto grid max-w-[100rem] items-stretch lg:grid-cols-2 ${
          chapter.flip ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="reveal relative min-h-[28rem] overflow-hidden">
          <img decoding="async"
            src={chapter.image}
            alt={chapter.alt}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col justify-center px-5 py-16 sm:px-12 sm:py-24">
          <p className="eyebrow-gold">{chapter.eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl leading-[1.1] sm:text-4xl">{chapter.title}</h2>
          <span className="rule-gold mt-6" aria-hidden />
          <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">{chapter.body}</p>
          {chapter.points?.length ? (
            <ul className="mt-8 space-y-3">
              {chapter.points.map((p) => (
                <li
                  key={p}
                  className="border-l-2 border-burgundy/60 pl-4 text-sm leading-relaxed text-muted-foreground"
                >
                  {p}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** Rounded photographic panel with floating glass indicator tiles. */
export function MonumentStats({
  eyebrow,
  title,
  items,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  items: { value: string; label: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="monument-stats">
      <div className="mx-auto max-w-[100rem] px-5 py-8 sm:py-12 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink">
          <img
            decoding="async"
            src={pic.image}
            alt={pic.alt}
            loading="lazy"
            className="no-reveal absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-burgundy/85 via-ink/55 to-transparent" aria-hidden />
          <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:p-14">
            <div>
              <GlassTag dark>{eyebrow}</GlassTag>
              <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.08] text-white sm:text-5xl">{title}</h2>
            </div>
            <dl className="grid grid-cols-2 gap-3">
              {items.map((item) => (
                <div key={item.label} className={`rounded-3xl p-5 ${glass}`}>
                  <dt className="font-display text-3xl text-ink">{item.value}</dt>
                  <dd className="mt-2 font-label text-[0.62rem] font-bold uppercase leading-snug tracking-[0.1em] text-ink/75">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MethodologySpine({
  eyebrow,
  title,
  body,
  steps,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  steps: { index: string; title: string; body: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const pic = resolvePic(title, image, imageAlt);
  return (
    <section className="bg-background" data-testid="methodology-spine">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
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
                <span className="absolute bottom-3 left-3 bg-burgundy px-4 py-2 font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white rounded-full">
                  {steps.length} stages
                </span>
              </figure>
            </div>
          </div>
          <ol className="grid gap-4 lg:col-span-7 lg:pt-4 sm:grid-cols-2">
            {steps.map((step, i) => (
              <li
                key={step.index}
                className={`rounded-xl border border-border bg-background p-6 shadow-sm ${i % 2 === 1 ? "sm:mt-8" : ""}`}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-burgundy font-display text-sm text-white">
                  {step.index}
                </span>
                <h3 className="mt-4 font-display text-xl sm:text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function DarkPerspective({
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
  body: string;
}) {
  return (
    <section className="surface-ink-gradient">
      <div className="mx-auto grid max-w-[100rem] items-center gap-0 lg:grid-cols-12">
        <div className="px-5 py-16 sm:py-24 lg:col-span-5 lg:px-10">
          <p className="eyebrow-invert">{eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl text-ink-foreground sm:text-4xl">{title}</h2>
          <p className="mt-6 leading-relaxed text-ink-muted">{body}</p>
        </div>
        <div className="reveal relative overflow-hidden lg:col-span-7">
          <img decoding="async"
            src={image}
            alt={alt}
            loading="lazy"
            className="h-[28rem] w-full object-cover lg:h-[36rem]"
          />
        </div>
      </div>
    </section>
  );
}

export function SceneStrip({
  eyebrow,
  title,
  scenes,
}: {
  eyebrow: string;
  title: string;
  scenes: { image: string; alt: string; caption: string; kicker: string }[];
}) {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-20 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-14 grid gap-8">
          {scenes.map((scene, i) => (
            <figure
              key={scene.caption}
              className={`group grid items-end gap-6 lg:grid-cols-12 ${i % 2 === 1 ? "lg:[&>img]:order-2" : ""}`}
            >
              <img decoding="async"
                src={scene.image}
                alt={scene.alt}
                loading="lazy"
                className="h-[22rem] w-full object-cover lg:col-span-8 lg:h-[28rem]"
              />
              <figcaption className="lg:col-span-4 lg:pb-4">
                <p className="text-[0.62rem] uppercase tracking-[0.24em] text-burgundy">
                  {scene.kicker}
                </p>
                <p className="mt-3 font-display text-2xl leading-snug">{scene.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FineLineFramework({
  eyebrow,
  title,
  columns,
  images,
}: {
  eyebrow: string;
  title: string;
  columns: { heading: string; body: string }[];
  images?: { image: string; alt: string }[];
}) {
  const pics = distinctPics(title, columns.length, images);
  return (
    <section className="bg-background" data-testid="fine-line-framework">
      <div className="mx-auto max-w-[100rem] px-5 lg:px-8 py-20 sm:py-24">
        <p className="eyebrow-gold">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{title}</h2>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((col, i) => {
            const p = pics[i % pics.length]!;
            return (
              <article key={col.heading} className="group">
                <figure
                  className={`relative overflow-hidden ${i % 2 === 0 ? "aspect-[4/5]" : "aspect-[4/3] mt-0 lg:mt-12"}`}
                >
                  <img decoding="async"
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-burgundy px-3 py-1.5 font-display text-sm text-white rounded-full">
                    <KitMark />
                  </span>
                </figure>
                <h3 className="mt-5 border-t-2 border-burgundy pt-4 font-display text-xl">
                  {col.heading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{col.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PullQuoteBreak({ text, attrib }: { text: string; attrib: string }) {
  return (
    <section className="bg-secondary">
      <blockquote className="mx-auto max-w-4xl px-5 py-20 text-center sm:py-28">
        <p className="font-display text-2xl leading-snug sm:text-4xl">“{text}”</p>
        <footer className="mt-8 text-[0.68rem] uppercase tracking-[0.22em] text-muted-foreground">
          {attrib}
        </footer>
      </blockquote>
    </section>
  );
}

function VisualChapterVariant({ chapter, variant }: { chapter: VisualChapter; variant: number }) {
  if (variant === 0) return <VisualChapterSplit chapter={chapter} />;
  const points = chapter.points?.length ? (
    <ul className="mt-6 space-y-3">
      {chapter.points.map((p) => (
        <li key={p} className="border-l-2 border-burgundy/60 pl-4 text-sm leading-relaxed text-muted-foreground">
          {p}
        </li>
      ))}
    </ul>
  ) : null;
  if (variant === 1)
    return (
      <section className="relative overflow-hidden bg-ink">
        <figure className="absolute inset-0">
          <img decoding="async" src={chapter.image} alt={chapter.alt} className="h-full w-full object-cover opacity-60" loading="lazy" />
          <figcaption className="sr-only">{chapter.alt}</figcaption>
        </figure>
        <aside className="relative mx-auto max-w-[100rem] px-5 lg:px-8 py-20 sm:py-28">
          <article className="ml-auto max-w-xl border border-white/15 border-t-4 border-t-burgundy bg-ink/90 p-8 backdrop-blur-md sm:p-12 rounded-[1.25rem]">
            <header>
              <p className="eyebrow-gold text-burgundy-bright">{chapter.eyebrow}</p>
              <h2 className="mt-4 font-display text-3xl leading-[1.1] text-white sm:text-4xl">{chapter.title}</h2>
            </header>
            <blockquote className="mt-6 border-l-2 border-burgundy/50 pl-5 leading-relaxed text-white/75">
              {chapter.body}
            </blockquote>
            {points}
          </article>
        </aside>
      </section>
    );
  if (variant === 2)
    return (
      <section className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-[100rem] gap-10 px-5 lg:px-8 py-16 sm:py-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="eyebrow-gold">{chapter.eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl leading-[1.08] sm:text-5xl">{chapter.title}</h2>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{chapter.body}</p>
            {points}
          </div>
          <div className="reveal relative aspect-[21/8] overflow-hidden lg:col-span-12">
            <img decoding="async" src={chapter.image} alt={chapter.alt} className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>
    );
  return (
    <section className="surface-ink">
      <div className="mx-auto grid max-w-[100rem] items-center gap-12 px-5 lg:px-8 py-16 sm:py-24 lg:grid-cols-[1fr_22rem]">
        <div>
          <p className="eyebrow-invert">{chapter.eyebrow}</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl leading-[1.1] text-white sm:text-4xl">{chapter.title}</h2>
          <p className="mt-6 max-w-xl leading-relaxed text-white/75">{chapter.body}</p>
        </div>
        <div className="reveal relative aspect-[4/5] overflow-hidden border border-white/20 p-2">
          <img decoding="async" src={chapter.image} alt={chapter.alt} className="h-full w-full object-cover" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export function VisualStory({ chapters }: { chapters: VisualChapter[] }) {
  if (!chapters.length) return null;
  return (
    <>
      {chapters.map((chapter, i) => (
        <VisualChapterVariant key={chapter.title} chapter={chapter} variant={i % 4} />
      ))}
    </>
  );
}
