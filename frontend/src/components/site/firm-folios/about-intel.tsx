import { Link } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import type { FirmBriefingData } from "@/lib/firm-pages";
import { FolioCrumbs, FolioImageHero, SHELL, pad } from "./shared";

function CloseLink({ page, className }: { page: FirmBriefingData; className: string }) {
  return (
    <Link
      to={page.closeTo}
      {...(page.closeParams ? { params: page.closeParams } : {})}
      className={className}
    >
      {page.closeCta}
    </Link>
  );
}

/**
 * Practice CASCADE — paper hero whose body is the capability register
 * as 12-column rows (numeral 2 | title 3 | body 7).
 */
export function CapabilitiesFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="about" />

      <section className="bg-background">
        <div className={`${SHELL} pb-6 pt-20 sm:pt-28`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
          <ol className="mt-10">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-4 border-t border-border py-8 last:border-b md:grid-cols-12 md:items-baseline"
              >
                <span className="font-display text-2xl text-burgundy md:col-span-2">{pad(i)}</span>
                <h3 className="font-display text-xl md:col-span-3">{item.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground md:col-span-7">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.plateKicker}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{page.plateTitle}</h2>
          <figure className="mt-10">
            <img loading="lazy" decoding="async"
              src={page.plateImage}
              alt={page.plateAlt}
              className="no-reveal aspect-[21/9] w-full object-cover"
            />
            <figcaption className="mt-3 flex flex-wrap justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              <span>
                {page.plateKicker} — {page.plateTitle}
              </span>
              <span>{page.plateAlt}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <div className="h-px bg-foreground" aria-hidden />
          <div className="mt-1 h-px bg-foreground" aria-hidden />
          <div className="grid gap-12 py-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">{page.thesisKicker}</p>
              <h2 className="mt-4 font-display text-3xl leading-[1.08] sm:text-4xl">
                {page.thesisTitle}
              </h2>
              <img loading="lazy" decoding="async"
                src={photos.civicBuilding}
                alt="A European civic façade — the public rooms a capability must survive"
                className="no-reveal mt-10 aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="grid gap-10 lg:col-span-7">
              <p className="text-base leading-8 text-muted-foreground">{page.thesisLeft}</p>
              <p className="text-base leading-8 text-muted-foreground">{page.thesisRight}</p>
            </div>
          </div>
          <div className="h-px bg-foreground" aria-hidden />
          <div className="mt-1 h-px bg-foreground" aria-hidden />
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl">{page.measuresTitle}</h2>
          <dl className="mt-12 grid border border-foreground sm:grid-cols-2">
            {page.measures.map((m, i) => (
              <div
                key={m.label}
                className={`px-7 py-10 ${i % 2 === 0 ? "sm:border-r sm:border-foreground" : ""} ${
                  i < 2 ? "border-b border-foreground" : ""
                }`}
              >
                <dt
                  className={`font-display leading-none ${
                    i === 0 ? "text-6xl text-burgundy sm:text-7xl" : "text-3xl"
                  }`}
                >
                  {m.value}
                </dt>
                <dd className="eyebrow mt-4">{m.label}</dd>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{m.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="eyebrow">{page.essayKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.08] sm:text-5xl">
            {page.essayTitle}
          </h2>
          <span className="rule-gold mt-7" aria-hidden />
          <p className="mt-8 max-w-3xl text-lg leading-8 text-muted-foreground">{page.essayBody}</p>
          <ol className="mt-12 max-w-3xl">
            {page.essayPoints.map((pt, i) => (
              <li
                key={pt}
                className="grid gap-4 border-t border-border py-6 last:border-b sm:grid-cols-[4rem_1fr]"
              >
                <span className="font-display text-burgundy">{pad(i)}</span>
                <p className="text-base leading-7">{pt}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-burgundy text-burgundy-foreground">
        <div className={`${SHELL} py-20 sm:py-24`}>
          <p className="eyebrow-invert">Continue the register</p>
          <h2 className="mt-5 max-w-3xl font-display text-3xl leading-[1.08] sm:text-5xl">
            {page.closeTitle}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/75">{page.closeBody}</p>
          <CloseLink
            page={page}
            className="mt-10 inline-flex border border-white/30 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:border-white rounded-full"
          />
        </div>
      </section>
    </>
  );
}

/**
 * Industry MATRIX on ink, then a theatre film, a ruled checklist, and a paper close.
 */
export function IndustryExpertiseFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="about" />

      <section className="surface-ink">
        <div className={`${SHELL} py-14 sm:py-20`}>
          <blockquote className="max-w-3xl border-l-2 border-burgundy pl-6">
            <p className="font-display text-2xl leading-snug text-ink-foreground sm:text-3xl">
              {page.thesisTitle}
            </p>
            <p className="eyebrow-invert mt-5">{page.thesisKicker}</p>
          </blockquote>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <p className="text-sm leading-7 text-ink-muted">{page.thesisLeft}</p>
            <p className="text-sm leading-7 text-ink-muted">{page.thesisRight}</p>
          </div>
          <p className="eyebrow-invert mt-20">{page.registerKicker}</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl text-ink-foreground sm:text-4xl">
            {page.registerTitle}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-px bg-white/10 md:grid-cols-2">
            {page.register.map((item, i) => (
              <article key={item.title} className="bg-[#0a0a0a] px-7 py-10 rounded-[1.25rem]">
                <p className="font-display text-sm text-burgundy-bright">{pad(i)}</p>
                <h3 className="mt-4 font-display text-2xl text-ink-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative min-h-[70vh] overflow-hidden">
        <img loading="lazy" decoding="async"
          src={page.plateImage}
          alt={page.plateAlt}
          className="no-reveal absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
        <div className={`relative ${SHELL} flex min-h-[70vh] items-center py-20`}>
          <div className="max-w-xl text-white">
            <p className="eyebrow-invert">{page.plateKicker}</p>
            <h2 className="mt-4 font-display text-3xl leading-tight sm:text-5xl">
              {page.plateTitle}
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-base leading-8 text-white/80">{page.plateBody}</p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} grid gap-10 py-16 sm:py-24 lg:grid-cols-12`}>
          <figure className="lg:col-span-5">
            <img loading="lazy" decoding="async"
              src={photos.railStation}
              alt="A European rail hall — industries as rooms that must keep running"
              className="no-reveal aspect-[4/5] w-full object-cover"
            />
            <figcaption className="mt-3 border-t-2 border-burgundy pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">
              Theatre — a public system, not a hashtag
            </figcaption>
          </figure>
          <div className="lg:col-span-7">
            <p className="eyebrow">{page.essayKicker}</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">{page.essayTitle}</h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">{page.essayBody}</p>
            <ul className="mt-10">
              {page.essayPoints.map((pt) => (
                <li key={pt} className="flex gap-5 border-t border-foreground py-5 last:border-b">
                  <span className="mt-3 h-px w-10 shrink-0 bg-burgundy" aria-hidden />
                  <p className="text-sm leading-7">{pt}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{page.measuresTitle}</h2>
          <ol className="mt-12">
            {page.measures.map((m, i) => (
              <li
                key={m.label}
                className="grid gap-3 border-t border-border py-7 last:border-b sm:grid-cols-[4rem_10rem_12rem_1fr] sm:items-baseline"
              >
                <span className="font-display text-burgundy">{pad(i)}</span>
                <p className="font-display text-2xl">{m.value}</p>
                <p className="eyebrow">{m.label}</p>
                <p className="text-sm leading-7 text-muted-foreground">{m.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} grid gap-10 py-20 md:grid-cols-12 md:items-end`}>
          <div className="md:col-span-3">
            <p className="eyebrow">Next theatre</p>
            <img loading="lazy" decoding="async"
              src={photos.londonStreet}
              alt="A London street — the market as it is walked"
              className="no-reveal mt-6 aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="md:col-span-9">
            <h2 className="font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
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

/**
 * Intelligence DESK — the page opens as a framed protocol document.
 */
export function MarketIntelligenceFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="about" />

      <section className="bg-background">
        <div className={`${SHELL} py-12 sm:py-16`}>
          <article className="border border-foreground">
            <header className="grid gap-8 border-b border-foreground px-6 py-10 sm:px-10 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
              <div>
                <p className="eyebrow">{page.thesisKicker}</p>
                <p className="mt-4 font-display text-2xl leading-snug sm:text-3xl">
                  {page.thesisTitle}
                </p>
              </div>
              <aside className="md:border-l md:border-foreground md:pl-8">
                <p className="eyebrow">Desk protocol</p>
                <p className="mt-4 font-display text-4xl leading-none">{pad(page.register.length)}</p>
                <p className="eyebrow mt-3">Working stages</p>
                <p className="mt-6 font-display text-4xl leading-none">{pad(page.measures.length)}</p>
                <p className="eyebrow mt-3">Standing measures</p>
              </aside>
            </header>
            <div className="px-6 py-12 sm:px-10">
              <div className="grid gap-10 md:grid-cols-2">
                <p className="text-base leading-8 text-muted-foreground">{page.thesisLeft}</p>
                <p className="text-base leading-8 text-muted-foreground">{page.thesisRight}</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
          <ol className="mt-10">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-3 border-t border-border py-7 last:border-b md:grid-cols-[3.5rem_16rem_1fr] md:items-baseline"
              >
                <span className="font-display text-burgundy">{pad(i)}</span>
                <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.measuresTitle}</h2>
          <dl className="mt-10 grid gap-8 border-t-2 border-burgundy pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m) => (
              <div key={m.label}>
                <dt className="font-display text-3xl leading-none">{m.value}</dt>
                <dd className="eyebrow mt-3">{m.label}</dd>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{m.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-burgundy text-burgundy-foreground">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow-invert">{page.essayKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{page.essayTitle}</h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/80">{page.essayBody}</p>
        </div>
      </section>

      <section className="bg-background">
        <figure>
          <img loading="lazy" decoding="async"
            src={photos.tradingFloor}
            alt={page.plateAlt}
            className="no-reveal h-44 w-full object-cover sm:h-56"
          />
          <figcaption
            className={`${SHELL} flex flex-wrap justify-between gap-3 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground`}
          >
            <span>
              {page.plateKicker} — {page.plateTitle}
            </span>
            <span>A European dealing room — facts before a name</span>
          </figcaption>
        </figure>
        <div className={`${SHELL} max-w-3xl pb-16`}>
          <p className="text-base leading-8 text-muted-foreground">{page.plateBody}</p>
        </div>
      </section>

      <section className="surface-ink">
        <div
          className={`${SHELL} flex flex-col gap-8 py-20 sm:flex-row sm:items-end sm:justify-between`}
        >
          <div>
            <p className="eyebrow-invert">Close of desk</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl text-ink-foreground sm:text-4xl">
              {page.closeTitle}
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-ink-muted">{page.closeBody}</p>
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

/**
 * Folio DESK — publication masthead, ruled register, kicker essay, sparse cadence.
 */
export function ResearchInsightsFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <section className="bg-background">
        <div className={`${SHELL} py-14 sm:py-20`}>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-foreground pb-4">
            <p className="font-display text-sm uppercase tracking-[0.22em]">Folio 01</p>
            <p className="eyebrow">{page.eyebrow}</p>
          </div>
          <div className="mt-8">
            <FolioCrumbs kind="about" title={page.label} />
          </div>
          <h1 className="mt-2 max-w-4xl font-display text-4xl leading-[1.05] sm:text-6xl">
            {page.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
            {page.standfirst}
          </p>
          <figure className="mt-12">
            <img loading="lazy" decoding="async"
              src={photos.libraryStacks}
              alt="Library stacks — a note that can still be used in a meeting"
              className="no-reveal aspect-[16/7] w-full object-cover"
            />
            <figcaption className="mt-3 border-t-2 border-burgundy pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">
              Folio plate — stacks, not a content calendar
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
          <ol className="mt-10 border-t-2 border-foreground">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-4 border-b border-border py-8 md:grid-cols-[7rem_1fr] md:items-baseline"
              >
                <span className="eyebrow">Folio {pad(i)}</span>
                <div>
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <div className="grid gap-8 md:grid-cols-[14rem_minmax(0,1fr)]">
            <p className="eyebrow">{page.essayKicker}</p>
            <div>
              <h2 className="font-display text-3xl leading-[1.08] sm:text-4xl">
                {page.essayTitle}
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">{page.essayBody}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-20 text-center sm:py-24`}>
          <p className="eyebrow">Sparse cadence</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl sm:text-4xl">
            {page.measuresTitle}
          </h2>
          <ul className="mx-auto mt-12 max-w-xl">
            {page.essayPoints.map((pt) => (
              <li key={pt} className="border-t border-border py-6 text-sm leading-7 last:border-b">
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} grid gap-10 py-16 lg:grid-cols-12 lg:items-center`}>
          <figure className="lg:col-span-7">
            <img loading="lazy" decoding="async"
              src={page.plateImage}
              alt={page.plateAlt}
              className="no-reveal aspect-[16/10] w-full object-cover"
            />
            <figcaption className="mt-3 border-t-2 border-burgundy pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">
              {page.plateKicker} — {page.plateTitle}
            </figcaption>
          </figure>
          <div className="lg:col-span-5">
            <p className="text-base leading-8 text-muted-foreground">{page.plateBody}</p>
            <img loading="lazy" decoding="async"
              src={photos.universityCampus}
              alt="A university campus — dated evidence, a room that can be named"
              className="no-reveal mt-8 aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="eyebrow">{page.thesisKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{page.thesisTitle}</h2>
          <span className="rule-gold mt-7" aria-hidden />
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <p className="text-base leading-8 text-muted-foreground">{page.thesisLeft}</p>
            <p className="text-base leading-8 text-muted-foreground">{page.thesisRight}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background">
        <div
          className={`${SHELL} flex flex-col gap-6 py-14 sm:flex-row sm:items-center sm:justify-between`}
        >
          <div>
            <h2 className="font-display text-2xl sm:text-3xl">{page.closeTitle}</h2>
            <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
              {page.closeBody}
            </p>
          </div>
          <CloseLink
            page={page}
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
          />
        </div>
      </section>
    </>
  );
}

/**
 * Argument STACK — paper hero, pull-quote thesis, stacked arguments, portrait plate.
 */
export function ThoughtLeadershipFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="about" />

      <section className="bg-background">
        <div className={`${SHELL} py-6 pb-16 pt-16`}>
          <blockquote className="max-w-4xl">
            <p className="font-display text-3xl leading-snug sm:text-4xl">{page.thesisTitle}</p>
            <p className="eyebrow mt-6">{page.thesisKicker}</p>
          </blockquote>
          <div className="mt-10 grid gap-10 border-t border-border pt-10 md:grid-cols-2">
            <p className="text-base leading-8 text-muted-foreground">{page.thesisLeft}</p>
            <p className="text-base leading-8 text-muted-foreground">{page.thesisRight}</p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} pb-10`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
          <div className="mt-6">
            {page.register.map((item, i) => (
              <article key={item.title} className="border-t border-border py-14 last:border-b">
                <p className="eyebrow">Argument {i + 1}</p>
                <h3 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{item.title}</h3>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} grid gap-12 py-16 lg:grid-cols-12`}>
          <figure className="lg:col-span-5">
            <img loading="lazy" decoding="async"
              src={page.image}
              alt={page.imageAlt}
              className="no-reveal aspect-[4/5] w-full object-cover"
            />
            <figcaption className="mt-3 border-t-2 border-burgundy pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">
              Voice — {page.imageAlt}
            </figcaption>
          </figure>
          <div className="lg:col-span-7">
            <p className="eyebrow">{page.plateKicker}</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">{page.plateTitle}</h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-base leading-8 text-muted-foreground">{page.plateBody}</p>
            <p className="eyebrow mt-14">{page.essayKicker}</p>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl">{page.essayTitle}</h3>
            <p className="mt-5 text-base leading-8 text-muted-foreground">{page.essayBody}</p>
            <ol className="mt-8">
              {page.essayPoints.map((pt, i) => (
                <li
                  key={pt}
                  className="border-t border-border py-4 text-sm leading-7 last:border-b"
                >
                  <span className="mr-3 font-display text-burgundy">{pad(i)}</span>
                  {pt}
                </li>
              ))}
            </ol>
            <img loading="lazy" decoding="async"
              src={photos.parisArchitecture}
              alt="A civic portico — a public sentence that can be read aloud"
              className="no-reveal mt-10 aspect-[16/8] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} pb-16`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-3 font-display text-2xl">{page.measuresTitle}</h2>
          <ol className="mt-8 max-w-3xl">
            {page.measures.map((m, i) => (
              <li
                key={m.label}
                className="border-t border-border py-4 text-sm leading-7 text-muted-foreground last:border-b"
              >
                <sup className="mr-2 text-burgundy">{i + 1}</sup>
                <span className="font-display text-foreground">{m.value}</span>
                {" — "}
                {m.label}. {m.note}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} border-t-8 border-burgundy py-16 sm:py-20`}>
          <p className="eyebrow">Sign note</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">{page.closeBody}</p>
          <CloseLink
            page={page}
            className="mt-8 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
          />
        </div>
      </section>
    </>
  );
}
