import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

type Href = { label: string; to: string };

/* ------------------------------------------------------------------ */
/* FeaturedInsight — media-forward featured item + auto-rotating tabs   */
/* (institutional "author talks" pattern, brand palette)                */
/* ------------------------------------------------------------------ */
export function FeaturedInsight({
  eyebrow = "Latest thinking",
  items,
}: {
  eyebrow?: string;
  items: {
    date: string;
    title: string;
    dek: string;
    image: string;
    alt: string;
    length: string;
    href?: Href;
  }[];
}) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const DURATION = 7000;

  useEffect(() => {
    setProgress(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = Date.now();
    const id = window.setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / DURATION) * 100);
      setProgress(p);
      if (p >= 100) setActive((a) => (a + 1) % items.length);
    }, 50);
    return () => window.clearInterval(id);
  }, [active, items.length]);

  const cur = items[active] ?? items[0];
  if (!cur) return null;

  return (
    <section className="surface-ink-gradient">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <p className="eyebrow-invert text-center">{eyebrow}</p>

        <div className="mt-10 grid overflow-hidden border border-ink-muted/20 lg:grid-cols-2">
          {/* Editorial panel */}
          <div className="flex flex-col justify-between bg-background px-8 py-10 text-foreground sm:px-12 sm:py-14 rounded-[1.25rem]">
            <div>
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                {cur.date}
              </p>
              <h3 className="mt-6 font-display text-3xl leading-[1.1] text-foreground sm:text-4xl">
                {cur.href ? (
                  <Link
                    to={cur.href.to}
                    className="group inline transition-colors hover:text-burgundy"
                    data-testid="featured-insight-title-link"
                  >
                    {cur.title}
                    <span className="ml-2 inline-block text-burgundy transition-transform group-hover:translate-x-1">
                      ›
                    </span>
                  </Link>
                ) : (
                  cur.title
                )}
              </h3>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">{cur.dek}</p>
            </div>
          </div>

          {/* Media panel */}
          <div className="relative min-h-[320px] bg-ink sm:min-h-[420px] rounded-[1.25rem] overflow-hidden">
            <img decoding="async"
              key={cur.image}
              src={cur.image}
              alt={cur.alt}
              className="absolute inset-0 h-full w-full object-cover opacity-90 animate-[fadeUp_0.6s_ease]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden />
            <button
              type="button"
              onClick={() => cur.href && (window.location.href = cur.href.to)}
              className="group absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 backdrop-blur transition-transform hover:scale-105"
              aria-label={`Play ${cur.title}`}
              data-testid="featured-insight-play"
            >
              <span className="ml-1 border-y-[9px] border-l-[15px] border-y-transparent border-l-burgundy" aria-hidden />
            </button>
            {/* faux scrubber */}
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-6 py-5">
              <span className="text-xs tabular-nums text-white/80">0:00</span>
              <div className="relative h-0.5 flex-1 bg-white/25">
                <div className="h-0.5 bg-white" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-xs tabular-nums text-white/80">{cur.length}</span>
            </div>
          </div>
        </div>

        {/* Tab strip */}
        <div className="mt-px grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <button
              key={it.title}
              type="button"
              onClick={() => setActive(i)}
              className="group border-t-2 border-ink-muted/25 pt-4 text-left"
              data-testid={`featured-insight-tab-${i}`}
            >
              <span className="relative block h-0.5 w-full -translate-y-[calc(1rem+1px)] bg-transparent">
                <span
                  className="absolute left-0 top-0 h-0.5 bg-burgundy-bright transition-[width] duration-100 ease-linear"
                  style={{ width: i === active ? `${progress}%` : i < active ? "0%" : "0%" }}
                />
              </span>
              <p
                className={`-mt-3 text-sm leading-snug transition-colors ${
                  i === active ? "text-ink-foreground" : "text-ink-muted group-hover:text-white/80"
                }`}
              >
                {it.title}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* InsightsCarousel — scattered, varying-size editorial gallery         */
/* with prev / next / pause controls (institutional "featured insights")     */
/* ------------------------------------------------------------------ */
export function InsightsCarousel({
  title = "Latest Insights",
  items,
}: {
  title?: string;
  items: { image: string; alt: string; title: string; meta?: string; href?: Href }[];
}) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const m = items[active] ?? items[0];
  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % n), 4500);
    return () => window.clearInterval(id);
  }, [paused, n]);

  // window of 5 positions centred on active: -2,-1,0,1,2
  const offsets = [-2, -1, 0, 1, 2];
  const sizeByAbs: Record<number, string> = {
    0: "w-[42%] h-[24rem] sm:h-[26rem]",
    1: "w-[19%] h-56 sm:h-64",
    2: "w-[13%] h-40 sm:h-44",
  };
  const marginByOffset: Record<number, string> = {
    [-2]: "mt-20",
    [-1]: "mt-10",
    [0]: "mt-0",
    [1]: "mt-12",
    [2]: "mt-24",
  };

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <h2 className="font-display text-4xl text-burgundy sm:text-6xl">{title}</h2>

        <div className="mt-12 hidden items-start justify-center gap-4 lg:flex">
          {offsets.map((off) => {
            const item = items[(active + off + n) % n]!;
            const abs = Math.abs(off);
            const isCenter = off === 0;
            return (
              <figure
                key={`${off}-${item.title}`}
                className={`${sizeByAbs[abs]} ${marginByOffset[off]} shrink-0 transition-all duration-500`}
              >
                <div className="relative h-full w-full overflow-hidden bg-secondary">
                  <img decoding="async"
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  {isCenter && item.href ? (
                    <Link
                      to={item.href.to}
                      aria-label={item.title}
                      className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center bg-burgundy text-2xl leading-none text-burgundy-foreground transition-transform hover:scale-105 rounded-full"
                      data-testid="insights-carousel-feature-link"
                    >
                      +
                    </Link>
                  ) : null}
                </div>
                <figcaption
                  className={`mt-4 ${
                    isCenter
                      ? "font-display text-xl leading-snug sm:text-2xl"
                      : "text-sm leading-snug text-muted-foreground"
                  }`}
                >
                  {item.meta && isCenter ? (
                    <span className="mb-2 block text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-burgundy">
                      {item.meta}
                    </span>
                  ) : null}
                  {item.title}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* mobile: simple featured stack */}
        <div className="mt-10 lg:hidden">
          {m ? (
            <figure className="relative overflow-hidden">
              <div className="relative h-64 w-full overflow-hidden bg-secondary">
                <img decoding="async" src={m.image} alt={m.alt} className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 p-5 pt-16 font-display text-xl leading-snug text-white">
                {m.meta ? (
                  <span className="mb-2 block text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-burgundy-bright">
                    {m.meta}
                  </span>
                ) : null}
                {m.title}
              </figcaption>
            </figure>
          ) : null}
        </div>

        {/* controls */}
        <div className="mt-10 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="flex h-11 w-11 items-center justify-center border border-border text-foreground transition-colors hover:border-burgundy hover:text-burgundy rounded-full"
            aria-label={paused ? "Play" : "Pause"}
            data-testid="insights-carousel-pause"
          >
            {paused ? (
              <span className="ml-0.5 border-y-[7px] border-l-[11px] border-y-transparent border-l-current" aria-hidden />
            ) : (
              <span className="flex gap-1" aria-hidden>
                <span className="h-3.5 w-1 bg-current" />
                <span className="h-3.5 w-1 bg-current" />
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActive((a) => (a - 1 + n) % n)}
            className="flex h-11 w-11 items-center justify-center border border-border text-lg text-foreground transition-colors hover:border-burgundy hover:text-burgundy rounded-full"
            aria-label="Previous"
            data-testid="insights-carousel-prev"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setActive((a) => (a + 1) % n)}
            className="flex h-11 w-11 items-center justify-center border border-border text-lg text-foreground transition-colors hover:border-burgundy hover:text-burgundy rounded-full"
            aria-label="Next"
            data-testid="insights-carousel-next"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
