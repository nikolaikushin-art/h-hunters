import { Link } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import type { FirmBriefingData } from "@/lib/firm-pages";
import { FolioImageHero, SHELL, pad } from "./shared";

/**
 * About · Our Firm folios.
 * Four page architectures — story spine, purpose monument, values grid, approach waterfall.
 * Fragments only: the route supplies Layout.
 */

function CloseLink({ page, className }: { page: FirmBriefingData; className: string }) {
  return (
    <Link
      to={page.closeTo}
      {...(page.closeParams ? { params: page.closeParams } : {})}
      className={className}
    >
      {page.closeCta} →
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* 1 · Our Story — ink split, chapter spine, photo essay, measure ribbon      */
/* -------------------------------------------------------------------------- */

export function OurStoryFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="about" />

      <section className="bg-background">
        <div className={`${SHELL} grid gap-12 py-20 sm:py-28 md:grid-cols-[4.5rem_minmax(0,1fr)]`}>
          <ol className="hidden md:flex md:flex-col md:gap-7" aria-hidden>
            {page.register.map((item, i) => (
              <li key={item.title} className="font-display text-2xl leading-none text-burgundy">
                {pad(i)}
              </li>
            ))}
          </ol>
          <div>
            <p className="eyebrow">{page.thesisKicker}</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.08] sm:text-4xl">
              {page.thesisTitle}
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
            <div className="mt-10 max-w-3xl space-y-6 text-base leading-8 text-muted-foreground">
              <p>{page.thesisLeft}</p>
              <p>{page.thesisRight}</p>
            </div>

            <ol className="relative mt-16 border-l border-burgundy/35 pl-10">
              {page.register.map((item, i) => (
                <li key={item.title} className="relative pb-12 last:pb-0">
                  <span
                    className="absolute -left-[calc(2.5rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-burgundy"
                    aria-hidden
                  />
                  <p className="font-display text-sm text-burgundy">{pad(i)}</p>
                  <h3 className="mt-2 font-sans text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} pb-20 sm:pb-28`}>
          <div className="grid gap-4 md:grid-cols-12">
            <figure className="md:col-span-7">
              <img loading="lazy" decoding="async"
                src={page.image}
                alt={page.imageAlt}
                className="no-reveal h-[22rem] w-full object-cover sm:h-[34rem]"
              />
            </figure>
            <figure className="md:col-span-5 md:mt-20">
              <img loading="lazy" decoding="async"
                src={photos.londonStreet}
                alt="A London street — the international room beside headquarters"
                className="no-reveal h-[16rem] w-full object-cover sm:h-[24rem]"
              />
            </figure>
          </div>
          <div className="mt-10 max-w-2xl border-t border-border pt-8">
            <p className="eyebrow">{page.plateKicker}</p>
            <h2 className="mt-3 font-display text-3xl leading-tight">{page.plateTitle}</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">{page.plateBody}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-background">
        <div className={SHELL}>
          <div className="flex flex-col gap-2 border-b border-border py-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="eyebrow">{page.measuresKicker}</p>
            <p className="font-display text-xl sm:text-2xl">{page.measuresTitle}</p>
          </div>
          <dl className="grid grid-cols-2 md:grid-cols-4">
            {page.measures.map((m, i) => (
              <div
                key={m.label}
                className={`py-10 pr-6 ${i > 0 ? "md:border-l md:border-border md:pl-8" : ""} ${
                  i % 2 === 1 ? "border-l border-border pl-6" : ""
                }`}
              >
                <dt className="font-display text-3xl leading-none">{m.value}</dt>
                <dd className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy">
                  {m.label}
                </dd>
                <dd className="mt-2 text-sm leading-6 text-muted-foreground">{m.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <p className="eyebrow">{page.essayKicker}</p>
          <div className="mx-auto mt-8 max-w-2xl">
            <h2 className="font-display text-3xl leading-tight sm:text-4xl">{page.essayTitle}</h2>
            <p className="mt-8 font-display text-xl leading-9">{page.essayBody}</p>
            <ol className="mt-12 ml-12">
              {page.essayPoints.map((pt, i) => (
                <li key={pt} className="relative py-3 font-display text-lg leading-8">
                  <span className="absolute -left-12 top-3 font-display text-sm text-burgundy">
                    {pad(i)}
                  </span>
                  {pt}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="bg-background">
        <div className={`${SHELL} border-t-8 border-burgundy py-16 sm:py-20`}>
          <h2 className="font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
          <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground">
            {page.closeBody}
          </p>
          <CloseLink
            page={page}
            className="mt-8 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
          />
        </div>
      </section>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 2 · Our Purpose — monument type, dual thesis, table, ink quote, score      */
/* -------------------------------------------------------------------------- */

export function OurPurposeFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="about" />

      <section className="bg-background">
        <div className={`${SHELL} pb-20 pt-20 sm:pb-28 sm:pt-28`}>
          <p className="eyebrow">{page.thesisKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.thesisTitle}</h2>
          <div className="mt-14 grid md:grid-cols-2">
            <article className="md:pr-12">
              <p className="eyebrow text-burgundy">I · The cost</p>
              <p className="mt-5 text-base leading-8 text-muted-foreground">{page.thesisLeft}</p>
            </article>
            <article className="mt-12 border-t border-foreground/15 pt-12 md:mt-0 md:border-l md:border-t-0 md:pl-12 md:pt-0">
              <p className="eyebrow text-burgundy">II · The obligation</p>
              <p className="mt-5 text-base leading-8 text-muted-foreground">{page.thesisRight}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} pb-20 sm:pb-28`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left">
              <thead>
                <tr className="border-y border-foreground/20">
                  <th className="eyebrow w-24 py-4 font-semibold">Mark</th>
                  <th className="eyebrow py-4 font-semibold">Test</th>
                  <th className="eyebrow py-4 font-semibold">Reading</th>
                </tr>
              </thead>
              <tbody>
                {page.register.map((item, i) => (
                  <tr key={item.title} className="border-b border-foreground/10 align-top">
                    <td className="py-6 font-display text-lg text-burgundy">{pad(i)}</td>
                    <td className="py-6 pr-8 font-sans text-base font-semibold">{item.title}</td>
                    <td className="py-6 text-sm leading-7 text-muted-foreground">{item.body}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="surface-ink">
        <div className={`${SHELL} py-24 sm:py-32`}>
          <blockquote>
            <p className="font-display text-3xl leading-[1.15] text-ink-foreground sm:text-5xl">
              “{page.plateBody}”
            </p>
            <footer className="mt-10">
              <p className="eyebrow-invert">{page.plateTitle}</p>
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="bg-background">
        <div
          className={`${SHELL} grid gap-16 py-20 sm:py-28 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]`}
        >
          <ol>
            {page.measures.map((m, i) => (
              <li key={m.label} className="border-t border-border py-6 first:border-t-0 first:pt-0">
                <p className="font-display text-[0.7rem] text-burgundy">{pad(i)}</p>
                <p className="mt-2 font-display text-3xl leading-none">{m.value}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em]">
                  {m.label}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{m.note}</p>
              </li>
            ))}
          </ol>
          <div className="md:pt-2">
            <p className="eyebrow">{page.measuresKicker}</p>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl">{page.measuresTitle}</h2>
            <span className="rule-gold mt-6" aria-hidden />
          </div>
        </div>
      </section>

      <section className="bg-burgundy text-burgundy-foreground">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <p className="eyebrow-invert">{page.essayKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{page.essayTitle}</h2>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-burgundy-foreground/80">
            {page.essayBody}
          </p>
          <ol className="mt-14 flex flex-wrap gap-x-10 gap-y-6">
            {page.essayPoints.map((pt, i) => (
              <li key={pt} className="flex max-w-xs gap-3">
                <span className="font-display text-lg text-burgundy-foreground/55">{pad(i)}</span>
                <span className="text-sm leading-7 text-burgundy-foreground/85">{pt}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="surface-ink">
        <div
          className={`${SHELL} flex flex-col gap-8 py-16 sm:flex-row sm:items-end sm:justify-between sm:py-20`}
        >
          <div>
            <h2 className="font-display text-3xl text-ink-foreground">{page.closeTitle}</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-ink-muted">{page.closeBody}</p>
          </div>
          <CloseLink
            page={page}
            className="inline-flex border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:border-white rounded-full"
          />
        </div>
      </section>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 3 · Our Values — paper rail, hairline grid, sixth plate, ticker, columns   */
/* -------------------------------------------------------------------------- */

export function OurValuesFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="about" />

      <section className="bg-background">
        <div className={`${SHELL} pb-20 pt-20 sm:pb-28 sm:pt-28`}>
          <p className="eyebrow">{page.thesisKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.thesisTitle}</h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground">
            {page.thesisLeft}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
            {page.thesisRight}
          </p>
          <div className="mt-14 grid grid-cols-1 gap-px bg-foreground/10 md:grid-cols-3">
            {page.register.map((item, i) => (
              <article
                key={item.title}
                className={`bg-background p-8 sm:p-10 ${i === 0 ? "md:row-span-2 md:flex md:flex-col md:justify-end" : ""} rounded-[1.25rem]`}
              >
                <p className="font-display text-2xl text-burgundy">{pad(i)}</p>
                <h3 className="mt-5 font-sans text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} grid gap-10 pb-20 sm:pb-28 md:grid-cols-12 md:items-stretch`}>
          <figure className="md:col-span-8">
            <img loading="lazy" decoding="async"
              src={page.plateImage}
              alt={page.plateAlt}
              className="no-reveal h-full min-h-[22rem] w-full object-cover sm:min-h-[32rem]"
            />
          </figure>
          <div className="flex flex-col justify-end border-t border-burgundy pt-8 md:col-span-4 md:border-t-0 md:border-l md:pl-8 md:pt-0">
            <p className="eyebrow text-burgundy">The sixth</p>
            <h2 className="mt-5 font-display text-3xl leading-tight">{page.plateTitle}</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">{page.plateBody}</p>
          </div>
        </div>
      </section>

      <section className="surface-ink overflow-hidden">
        <p className="sr-only">
          {page.measuresKicker}. {page.measuresTitle}
        </p>
        <div className="flex gap-0 py-6">
          <div className="flex min-w-full shrink-0 items-center justify-around gap-10 px-5">
            {page.measures.map((m) => (
              <p
                key={m.label}
                className="whitespace-nowrap font-display text-lg text-ink-foreground sm:text-xl"
              >
                {m.value}
                <span className="text-ink-muted"> · {m.label}</span>
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <p className="eyebrow">{page.essayKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.essayTitle}</h2>
          <div className="mt-10 font-display text-lg leading-9 md:columns-2 md:gap-12">
            <p>{page.essayBody}</p>
            {page.essayPoints.map((pt) => (
              <p key={pt} className="mt-5">
                {pt}
              </p>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <div className="border-l-8 border-t border-burgundy py-10 pl-8 sm:pl-12">
            <h2 className="font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground">
              {page.closeBody}
            </p>
            <CloseLink
              page={page}
              className="mt-8 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 4 · Our Approach — burgundy hero, waterfall, inspection, cascade, letter   */
/* -------------------------------------------------------------------------- */

const cascadeIndent = ["ml-0", "md:ml-[8%]", "md:ml-[16%]", "md:ml-[24%]"] as const;

export function OurApproachFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="about" tone="burgundy" />

      <section className="bg-background">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
          <ol className="relative mt-14 max-w-3xl border-l-2 border-burgundy/40 pl-12">
            {page.register.map((item, i) => (
              <li key={item.title} className="relative pb-14 last:pb-0">
                <span
                  className="absolute -left-[calc(3rem+5px)] top-1.5 h-3 w-3 rounded-full bg-burgundy"
                  aria-hidden
                />
                <p className="eyebrow text-burgundy">Stage {pad(i)}</p>
                <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative min-h-[28rem] sm:min-h-[36rem]">
        <img loading="lazy" decoding="async"
          src={page.plateImage}
          alt={page.plateAlt}
          className="no-reveal absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" aria-hidden />
        <div
          className={`${SHELL} relative flex min-h-[28rem] items-end py-16 sm:min-h-[36rem] sm:py-20`}
        >
          <div className="max-w-2xl">
            <p className="eyebrow-invert">{page.plateKicker}</p>
            <h2 className="mt-4 font-display text-3xl text-ink-foreground sm:text-4xl">
              {page.plateTitle}
            </h2>
            <p className="mt-5 text-base leading-8 text-ink-muted">{page.plateBody}</p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <p className="eyebrow">{page.thesisKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.thesisTitle}</h2>
          <div className="mx-auto mt-12 max-w-2xl">
            <p className="font-display text-xl leading-9">{page.thesisLeft}</p>
            <span className="rule-gold my-10" aria-hidden />
            <p className="font-display text-xl leading-9">{page.thesisRight}</p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} pb-20 sm:pb-28`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">{page.measuresTitle}</h2>
          <ol className="mt-12">
            {page.measures.map((m, i) => (
              <li
                key={m.label}
                className={`border-t border-border py-8 ${cascadeIndent[i] ?? "md:ml-[24%]"}`}
              >
                <p className="font-display text-4xl leading-none">{m.value}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy">
                  {m.label}
                </p>
                <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{m.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <article className="mx-auto max-w-2xl">
            <p className="eyebrow">{page.essayKicker}</p>
            <p className="mt-10 font-display text-lg italic text-muted-foreground">Dear client,</p>
            <h2 className="mt-6 font-display text-3xl leading-tight sm:text-4xl">
              {page.essayTitle}
            </h2>
            <p className="mt-8 text-base leading-8">{page.essayBody}</p>
            <ul className="mt-12">
              {page.essayPoints.map((pt) => (
                <li key={pt} className="border-t border-border py-4 text-sm leading-7">
                  — {pt}
                </li>
              ))}
            </ul>
            <p className="mt-12 font-display text-lg">The firm</p>
          </article>
        </div>
      </section>
      <section className="grid md:grid-cols-2">
        <div className="bg-background px-5 py-16 sm:px-12 sm:py-24 rounded-[1.25rem]">
          <div className="mx-auto max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">{page.closeBody}</p>
          </div>
        </div>
        <div className="surface-ink flex items-center px-5 py-16 sm:px-12 sm:py-24">
          <div className="mx-auto max-w-xl">
            <CloseLink
              page={page}
              className="inline-flex border border-white/25 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:border-white rounded-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}
