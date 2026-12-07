import type { ReactNode } from "react";
import { pickPic } from "./pool";

/** Wraps a copy-only block with a photographic plate; variant rotates per section. */
export function PlatedSection({
  className = "",
  seed,
  variant = 0,
  children,
}: {
  className?: string;
  seed: string;
  variant?: number;
  children: ReactNode;
}) {
  const pic = pickPic(seed, variant);
  const dark = /surface-ink|bg-ink|bg-burgundy|on-ink/.test(className);
  const v = variant % 9;
  const cls = className
    .replace(/\bmx-auto\b|\bmax-w-\S+|\bpx-\d+|\bpy-\d+|\bsm:py-\d+/g, "")
    .trim();
  const inner = /\bmx-auto\b/.test(className)
    ? (className.match(/\b(?:mx-auto|max-w-\S+|px-\d+|py-\d+|sm:py-\d+)\b/g)?.join(" ") ?? "")
    : "";
  const plateCls = dark ? "no-reveal" : "";
  const lbl = (
    <span className="absolute bottom-3 left-3 bg-burgundy px-3 py-1.5 font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-white rounded-full">
      {String((variant % 9) + 1).padStart(2, "0")}
    </span>
  );

  if (v === 2) {
    return (
      <section className={cls} data-testid="plated-section">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 pt-12">
          <figure className="relative h-40 w-full overflow-hidden sm:aspect-[21/7] sm:h-auto">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className={`${plateCls} absolute inset-0 h-full w-full object-cover`}
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-burgundy/60 to-transparent"
              aria-hidden
            />
            {lbl}
          </figure>
        </div>
        <div className={inner}>{children}</div>
      </section>
    );
  }

  if (v === 0) {
    return (
      <section className={`${cls} relative overflow-hidden`} data-testid="plated-section">
        <img decoding="async"
          src={pic.image}
          alt={pic.alt}
          loading="lazy"
          className={`${plateCls} absolute inset-y-0 right-0 hidden h-full w-1/4 object-cover lg:block`}
        />
        <span className="absolute inset-y-0 right-[25%] hidden w-1.5 bg-burgundy lg:block" aria-hidden />
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10">
          <div className="min-w-0 lg:pr-[28%] [&>*]:max-w-none [&>*]:px-0">
            <div className={inner}>{children}</div>
          </div>
        </div>
        <figure className="relative mx-5 mb-10 aspect-[16/7] overflow-hidden lg:hidden">
          <img decoding="async" src={pic.image} alt={pic.alt} loading="lazy" className={`${plateCls} absolute inset-0 h-full w-full object-cover`} />
          {lbl}
        </figure>
      </section>
    );
  }

  if (v === 5) {
    return (
      <section className={cls} data-testid="plated-section">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10">
          <div className="grid gap-10 py-6 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <figure className="relative my-10 aspect-[3/4] lg:sticky lg:top-28">
                <span className="absolute -bottom-3 -right-3 h-full w-full border-2 border-burgundy" aria-hidden />
                <img decoding="async"
                  src={pic.image}
                  alt={pic.alt}
                  loading="lazy"
                  className={`${plateCls} absolute inset-0 h-full w-full object-cover`}
                />
                {lbl}
              </figure>
            </aside>
            <div className="min-w-0 lg:col-span-8 [&>*]:max-w-none [&>*]:px-0">
              <div className={inner}>{children}</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (v === 3) {
    return (
      <section className={cls} data-testid="plated-section">
        <div className={inner || "mx-auto max-w-[100rem] px-5"}>{children}</div>
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 pb-12">
          <figure className="relative aspect-[21/6] w-full overflow-hidden">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className={`${plateCls} absolute inset-0 h-full w-full object-cover`}
            />
            <span className="absolute inset-x-0 bottom-0 h-1.5 bg-burgundy" aria-hidden />
            {lbl}
          </figure>
        </div>
      </section>
    );
  }

  if (v === 6) {
    return (
      <section className={`${cls} relative`} data-testid="plated-section">
        <div className="flex flex-col lg:flex-row-reverse">
          <figure className="relative h-56 w-full overflow-hidden lg:h-auto lg:w-[34%] lg:shrink-0">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className={`${plateCls} absolute inset-0 h-full w-full object-cover`}
            />
            <span className="absolute inset-x-0 top-0 h-1.5 bg-burgundy lg:inset-y-0 lg:left-0 lg:right-auto lg:h-full lg:w-1.5" aria-hidden />
            {lbl}
          </figure>
          <div className="min-w-0 flex-1 [&>*]:max-w-none lg:pl-[max(1.25rem,calc((100vw-80rem)/2+1.25rem))]">
            <div className={inner}>{children}</div>
          </div>
        </div>
      </section>
    );
  }

  if (v === 7) {
    return (
      <section className={cls} data-testid="plated-section">
        <div className="flex flex-col lg:flex-row">
          <figure className="relative h-56 w-full overflow-hidden lg:h-auto lg:w-[30%] lg:shrink-0">
            <img decoding="async"
              src={pic.image}
              alt={pic.alt}
              loading="lazy"
              className={`${plateCls} absolute inset-0 h-full w-full object-cover`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy/50 to-transparent" aria-hidden />
            {lbl}
          </figure>
          <div className="min-w-0 flex-1 [&>*]:max-w-none lg:pr-[max(1.25rem,calc((100vw-80rem)/2+1.25rem))]">
            <div className={inner}>{children}</div>
          </div>
        </div>
      </section>
    );
  }

  if (v === 8) {
    return (
      <section className={cls} data-testid="plated-section">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10">
          <div className="grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_16rem]">
            <div className="min-w-0 [&>*]:max-w-none [&>*]:px-0">
              <div className={inner}>{children}</div>
            </div>
            <aside className="mb-10 border-t border-border pt-6 lg:my-14 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <figure className="relative aspect-[4/3] w-full overflow-hidden lg:sticky lg:top-28">
                <img decoding="async"
                  src={pic.image}
                  alt={pic.alt}
                  loading="lazy"
                  className={`${plateCls} absolute inset-0 h-full w-full object-cover`}
                />
                {lbl}
              </figure>
            </aside>
          </div>
        </div>
      </section>
    );
  }

  const plate = (
    <figure
      className={`relative my-10 overflow-hidden sm:my-14 ${v === 1 ? "aspect-[4/5] lg:col-span-4" : "aspect-square lg:col-span-3"} ${v === 1 ? "lg:order-first" : ""} lg:aspect-auto lg:min-h-[18rem]`}
    >
      <img decoding="async"
        src={pic.image}
        alt={pic.alt}
        loading="lazy"
        className={`${plateCls} absolute inset-0 h-full w-full object-cover`}
      />
      {v === 0 ? (
        <span className="absolute inset-y-0 left-0 w-1.5 bg-burgundy" aria-hidden />
      ) : null}
      {v === 1 ? (
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
          aria-hidden
        />
      ) : null}
      {lbl}
    </figure>
  );

  return (
    <section className={cls} data-testid="plated-section">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <div
            className={`min-w-0 ${v === 1 ? "lg:col-span-8" : "lg:col-span-9"} [&>*]:max-w-none [&>*]:px-0`}
          >
            <div className={inner}>{children}</div>
          </div>
          {plate}
        </div>
      </div>
    </section>
  );
}
