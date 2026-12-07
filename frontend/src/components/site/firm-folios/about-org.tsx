import { Link } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import type { FirmBriefingData } from "@/lib/firm-pages";
import { FolioCrumbs, FolioCrumbsInvert, FolioImageHero, SHELL, pad } from "./shared";
import { SeniorLeadershipBoard } from "../Leadership";

function CloseLink({
  page,
  className,
  children,
}: {
  page: FirmBriefingData;
  className: string;
  children?: string;
}) {
  return (
    <Link
      to={page.closeTo}
      {...(page.closeParams ? { params: page.closeParams } : {})}
      className={className}
    >
      {children ?? page.closeCta}
    </Link>
  );
}

/**
 * Leadership & Organisation folios.
 * Each page keeps a different hero, a different register, and a different close.
 */

/* ── 1. Leadership — L-frame paper hero, seat list, letter, control strip ── */

export function LeadershipFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <section className="bg-background">
        <div className={`${SHELL} py-14 sm:py-20`}>
          <div className="grid items-stretch border-l-[10px] border-t border-burgundy lg:grid-cols-12">
            <div className="px-6 py-12 sm:px-12 sm:py-16 lg:col-span-8">
              <FolioCrumbs kind="about" title={page.label} />
              <p className="eyebrow">{page.eyebrow}</p>
              <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.04] sm:text-6xl">
                {page.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
                {page.standfirst}
              </p>
            </div>
            <figure className="reveal relative min-h-[16rem] overflow-hidden lg:col-span-4">
              <img loading="lazy" decoding="async"
                src={photos.lwBooksShelf}
                alt="A reading room shelf — judgement kept in writing"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="surface-ink">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <p className="eyebrow-invert">{page.thesisKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.08] sm:text-4xl">
            {page.thesisTitle}
          </h2>
          <span className="rule-gold mt-6" aria-hidden />
          <div className="mt-12 divide-y divide-white/15 border-y border-white/15">
            <div className="grid gap-6 py-9 md:grid-cols-[minmax(0,14rem)_1fr] md:items-baseline">
              <h3 className="font-display text-xl">The desk</h3>
              <p className="text-base leading-8 text-ink-muted">{page.thesisLeft}</p>
            </div>
            <div className="grid gap-6 py-9 md:grid-cols-[minmax(0,14rem)_1fr] md:items-baseline">
              <h3 className="font-display text-xl">The edge</h3>
              <p className="text-base leading-8 text-ink-muted">{page.thesisRight}</p>
            </div>
          </div>
        </div>
      </section>

      <SeniorLeadershipBoard />

      <section className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-burgundy px-8 py-16 text-burgundy-foreground sm:px-14 sm:py-24 rounded-[1.25rem]">
          <p className="eyebrow-invert">{page.plateKicker}</p>
          <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight sm:text-4xl">
            {page.plateTitle}
          </h2>
          <span className="rule-gold mt-6" aria-hidden />
          <p className="mt-6 max-w-lg text-sm leading-7 text-white/75">{page.plateBody}</p>
        </div>
        <figure className="reveal-media relative min-h-[22rem] overflow-hidden lg:min-h-full">
          <img loading="lazy" decoding="async"
            src={page.image}
            alt={page.imageAlt}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </figure>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
          <ol className="mt-12 grid md:grid-cols-2">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="border-t border-border py-9 pr-0 md:pr-12 md:even:pl-12 md:even:pr-0"
              >
                <span className="font-display text-sm text-burgundy">{pad(i)}</span>
                <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <p className="eyebrow">{page.essayKicker}</p>
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <article className="font-display lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Port Saeed · Dubai
              </p>
              <h2 className="mt-6 max-w-[20ch] text-3xl leading-tight sm:text-5xl">{page.essayTitle}</h2>
              <p className="mt-8 max-w-2xl text-lg leading-9 sm:text-xl">{page.essayBody}</p>
              <p className="mt-12 text-sm">Yours faithfully,</p>
              <p className="mt-2">The partners</p>
            </article>
            <aside className="lg:col-span-5">
              <figure className="reveal relative aspect-[4/3] w-full overflow-hidden border border-border lg:aspect-[4/5] rounded-[1.25rem]">
                <img
                  decoding="async"
                  src={photos.lawLibrary}
                  alt="A law library — the letter is written as if it will be read aloud"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
              </figure>
              <ol className="mt-8 divide-y divide-border border-y border-border">
                {page.essayPoints.map((pt, i) => (
                  <li key={pt} className="grid grid-cols-[2.5rem_1fr] gap-3 py-5 text-base leading-7">
                    <span className="font-display text-sm text-burgundy">{pad(i)}</span>
                    <span className="text-muted-foreground">{pt}</span>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl">{page.measuresTitle}</h2>
          <dl className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m) => (
              <div key={m.label} className="border border-border px-5 py-8 rounded-[1.25rem]">
                <dt className="font-display text-2xl">{m.value}</dt>
                <dd className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {m.label}
                </dd>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{m.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-20`}>
          <p className="max-w-2xl font-display text-2xl leading-snug sm:text-3xl">
            {page.closeTitle}
          </p>
          <span className="rule-gold mt-8" aria-hidden />
          <CloseLink
            page={page}
            className="mt-8 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
          >
            {`${page.closeCta} →`}
          </CloseLink>
        </div>
      </section>
    </>
  );
}

/* ── 2. Our People — faces corridor, role columns, boxed scorecard ── */

const PEOPLE_FACES = [
  {
    src: photos.portraitManGlasses,
    alt: "A European consultant at the desk — judgement still in the room",
  },
  { src: photos.portraitWomanOffice, alt: "A practice lead in a working conversation" },
  { src: photos.portraitManSuit, alt: "A researcher prepared to present the map" },
  { src: photos.portraitWomanPro, alt: "A coordinator who still owns arrival" },
] as const;

export function OurPeopleFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <section className="surface-ink">
        <div className={`${SHELL} pt-14 sm:pt-20`}>
          <FolioCrumbsInvert kind="about" title={page.label} />
          <p className="eyebrow-invert">{page.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.04] sm:text-6xl">
            {page.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-ink-muted">{page.standfirst}</p>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
          {PEOPLE_FACES.map((face) => (
            <figure key={face.src} className="reveal relative aspect-[3/4] overflow-hidden">
              <img loading="lazy" decoding="async"
                src={face.src}
                alt={face.alt}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.thesisKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.08] sm:text-4xl">
            {page.thesisTitle}
          </h2>
          <div className="mt-10 grid gap-10 border-t border-border pt-10 lg:grid-cols-2">
            <p className="text-base leading-8 text-muted-foreground">{page.thesisLeft}</p>
            <p className="text-base leading-8 text-muted-foreground">{page.thesisRight}</p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} pb-4 pt-6`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
        </div>
        <div className="mt-10 grid border-y border-border md:grid-cols-5">
          {page.register.map((item, i) => (
            <div
              key={item.title}
              className="border-b border-border px-5 py-10 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
            >
              <span className="font-display text-sm text-burgundy">{pad(i)}</span>
              <h3 className="mt-4 font-display text-xl">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background">
        <div className="grid lg:grid-cols-12">
          <figure className="reveal-media relative min-h-[18rem] overflow-hidden lg:col-span-7 lg:min-h-[26rem]">
            <img decoding="async"
              src={photos.meetingGlass}
              alt={page.plateAlt}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
          </figure>
          <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:col-span-5">
            <p className="eyebrow">{page.plateKicker}</p>
            <h2 className="mt-4 font-display text-3xl leading-tight">{page.plateTitle}</h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-sm leading-7 text-muted-foreground">{page.plateBody}</p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl">{page.measuresTitle}</h2>
          <dl className="mt-10 grid border border-border md:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m, i) => (
              <div
                key={m.label}
                className={`px-6 py-10 ${i > 0 ? "border-t border-border lg:border-t-0 lg:border-l" : ""}`}
              >
                <dt className="font-display text-3xl">{m.value}</dt>
                <dd className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {m.label}
                </dd>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{m.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} grid gap-14 py-20 sm:py-28 lg:grid-cols-2`}>
          <div>
            <p className="eyebrow">{page.essayKicker}</p>
            <h2 className="mt-4 font-display text-3xl leading-[1.08] sm:text-4xl">
              {page.essayTitle}
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-base leading-8 text-muted-foreground">{page.essayBody}</p>
          </div>
          <ol className="space-y-0">
            {page.essayPoints.map((pt, i) => (
              <li
                key={pt}
                className="grid grid-cols-[3rem_1fr] gap-4 border-t border-border py-6 last:border-b"
              >
                <span className="font-display text-sm text-burgundy">{pad(i)}</span>
                <p className="text-sm leading-7">{pt}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="surface-ink">
        <div className={`${SHELL} py-20 sm:py-24`}>
          <p className="eyebrow-invert">Arrival</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.08] sm:text-5xl">
            {page.closeTitle}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-ink-muted">{page.closeBody}</p>
          <CloseLink
            page={page}
            className="mt-10 inline-flex border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:border-white rounded-full"
          />
        </div>
      </section>
    </>
  );
}

/* ── 3. Global Network — atlas film, city rows, two rooms, corridor ── */

export function AboutNetworkFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <section className="reveal-media relative min-h-[70vh] overflow-hidden">
        <img loading="lazy" decoding="async"
          src={photos.londonStreet}
          alt={page.imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-scrim photo-veil absolute inset-0" aria-hidden />
        <div className={`relative ${SHELL} flex min-h-[70vh] flex-col justify-end py-16 sm:py-24`}>
          <FolioCrumbsInvert kind="about" title={page.label} />
          <p className="eyebrow-invert">{page.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.04] text-white sm:text-6xl">
            {page.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/75">{page.standfirst}</p>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
          <ol className="mt-12">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-3 border-t border-border py-8 last:border-b sm:grid-cols-[4.5rem_16rem_1fr] sm:items-baseline"
              >
                <span className="font-display text-xl text-burgundy">{pad(i)}</span>
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.thesisKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.thesisTitle}</h2>
          <span className="rule-gold mt-6" aria-hidden />
          <div className="mt-12 grid gap-0 border-y border-border lg:grid-cols-2">
            <article className="border-b border-border py-10 lg:border-b-0 lg:border-r lg:pr-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                Room 01
              </p>
              <p className="mt-5 text-base leading-8">{page.thesisLeft}</p>
            </article>
            <article className="py-10 lg:pl-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                Room 02
              </p>
              <p className="mt-5 text-base leading-8">{page.thesisRight}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="grid lg:grid-cols-2">
          <figure className="reveal-media relative min-h-[20rem] overflow-hidden lg:min-h-[28rem]">
            <img decoding="async"
              src={photos.railStation}
              alt={page.plateAlt}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
          </figure>
          <div className="flex flex-col justify-center px-6 py-14 sm:px-12">
            <p className="eyebrow">{page.plateKicker}</p>
            <h2 className="mt-4 font-display text-3xl leading-tight">{page.plateTitle}</h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-sm leading-7 text-muted-foreground">{page.plateBody}</p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl">{page.measuresTitle}</h2>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m) => (
              <div key={m.label} className="border-t-2 border-burgundy pt-6">
                <dt className="font-display text-3xl">{m.value}</dt>
                <dd className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {m.label}
                </dd>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{m.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <p className="eyebrow">{page.essayKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.08] sm:text-4xl">
            {page.essayTitle}
          </h2>
          <span className="rule-gold mt-6" aria-hidden />
          <p className="mt-8 max-w-3xl text-base leading-8 text-muted-foreground">
            {page.essayBody}
          </p>
          <ol className="mt-12 max-w-3xl">
            {page.essayPoints.map((pt, i) => (
              <li
                key={pt}
                className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-border py-5 last:border-b"
              >
                <span className="font-display text-sm text-burgundy">{pad(i)}</span>
                <p className="text-sm leading-7">{pt}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} border-t border-border py-16`}>
          <h2 className="font-display text-2xl sm:text-3xl">{page.closeTitle}</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">{page.closeBody}</p>
          <CloseLink
            page={page}
            className="mt-8 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
          >
            {`${page.closeCta} →`}
          </CloseLink>
        </div>
      </section>
    </>
  );
}

/* ── 4. Governance — type monument, control ledger, audit table, L-close ── */

export function GovernanceFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="about" />

      <section className="bg-background">
        <div className={`${SHELL} grid gap-14 py-20 sm:py-28 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <p className="eyebrow">{page.thesisKicker}</p>
            <h2 className="mt-4 font-display text-3xl leading-[1.08] sm:text-4xl">
              {page.thesisTitle}
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-sm leading-7 text-muted-foreground">{page.thesisLeft}</p>
            <p className="mt-6 text-sm leading-7 text-muted-foreground">{page.thesisRight}</p>
          </div>
          <div className="border border-foreground lg:col-span-7">
            <div className="border-b border-foreground px-6 py-5 sm:px-8">
              <p className="eyebrow">{page.registerKicker}</p>
              <h3 className="mt-3 font-display text-2xl">{page.registerTitle}</h3>
            </div>
            <ol>
              {page.register.map((item, i) => (
                <li
                  key={item.title}
                  className="grid gap-2 border-b border-border px-6 py-6 last:border-b-0 sm:grid-cols-[3.5rem_1fr] sm:px-8"
                >
                  <span className="font-display text-sm text-burgundy">{pad(i)}</span>
                  <div>
                    <h4 className="font-display text-lg">{item.title}</h4>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">{page.essayKicker}</p>
            <h2 className="mt-4 font-display text-3xl leading-[1.08] sm:text-4xl">
              {page.essayTitle}
            </h2>
            <span className="rule-gold mx-auto mt-6" aria-hidden />
            <p className="mt-8 text-base leading-8 text-muted-foreground">{page.essayBody}</p>
            <ol className="mt-10 text-left">
              {page.essayPoints.map((pt, i) => (
                <li key={pt} className="border-t border-border py-4 last:border-b">
                  <span className="mr-4 font-display text-sm text-burgundy">{pad(i)}</span>
                  <span className="text-sm leading-7">{pt}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl">{page.measuresTitle}</h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left">
              <thead>
                <tr className="border-y border-foreground">
                  <th className="py-4 pr-6 text-[10px] font-semibold uppercase tracking-[0.2em]">
                    Control
                  </th>
                  <th className="py-4 pr-6 text-[10px] font-semibold uppercase tracking-[0.2em]">
                    Standard
                  </th>
                  <th className="py-4 text-[10px] font-semibold uppercase tracking-[0.2em]">
                    Note
                  </th>
                </tr>
              </thead>
              <tbody>
                {page.measures.map((m) => (
                  <tr key={m.label} className="border-b border-border">
                    <td className="py-5 pr-6 font-display text-lg">{m.label}</td>
                    <td className="py-5 pr-6 font-display text-lg text-burgundy">{m.value}</td>
                    <td className="py-5 text-sm leading-7 text-muted-foreground">{m.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.plateKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl">{page.plateTitle}</h2>
          <figure className="reveal mt-10">
            <img decoding="async"
              src={page.plateImage}
              alt={page.plateAlt}
              className="aspect-[21/9] w-full object-cover"
              loading="lazy"
            />
            <figcaption className="mt-0 grid gap-4 border border-t-0 border-border px-5 py-4 sm:grid-cols-[10rem_1fr] sm:items-baseline">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                Line plate
              </span>
              <p className="text-sm leading-7 text-muted-foreground">{page.plateBody}</p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <div className="border-l-[10px] border-t border-burgundy px-8 py-12 sm:px-12 sm:py-16">
            <h2 className="font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
              {page.closeBody}
            </p>
            <CloseLink
              page={page}
              className="mt-8 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
            >
              {`${page.closeCta} →`}
            </CloseLink>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── 5. Advisory Board — counsel chairs, numbered remits, independence ── */

export function AdvisoryBoardFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="about" />

      {page.register.map((item, i) => {
        const v = i % 6;
        if (v === 0)
          return (
            <section key={item.title} className="bg-burgundy text-burgundy-foreground">
              <div className={`${SHELL} grid gap-6 py-12 sm:grid-cols-[5rem_1fr] sm:items-baseline sm:py-16`}>
                <span className="font-display text-2xl text-white/50">{pad(i)}</span>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl">{item.title}</h2>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75">{item.body}</p>
                </div>
              </div>
            </section>
          );
        if (v === 1)
          return (
            <section key={item.title} className="border-y border-border bg-secondary">
              <div className={`${SHELL} grid gap-10 py-16 sm:py-20 md:grid-cols-12 md:items-center`}>
                <p className="font-display text-7xl leading-none text-burgundy/25 md:order-2 md:col-span-3 md:text-right sm:text-8xl">
                  {pad(i)}
                </p>
                <div className="md:order-1 md:col-span-9">
                  <span className="rule-gold" aria-hidden />
                  <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.1] sm:text-4xl">{item.title}</h2>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">{item.body}</p>
                </div>
              </div>
            </section>
          );
        if (v === 2)
          return (
            <section key={item.title} className="surface-ink">
              <div className={`${SHELL} py-20 text-center sm:py-24`}>
                <p className="eyebrow-invert">{`Remit ${pad(i)}`}</p>
                <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl leading-[1.12] sm:text-5xl">{item.title}</h2>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70">{item.body}</p>
              </div>
            </section>
          );
        if (v === 4)
          return (
            <section key={item.title} className="border-y border-border bg-background">
              <div className={`${SHELL} grid gap-0 py-0 md:grid-cols-[1fr_2fr]`}>
                <div className="border-b border-border py-10 md:border-b-0 md:border-r md:py-16 md:pr-10">
                  <p className="font-display text-5xl text-burgundy">{pad(i)}</p>
                </div>
                <div className="py-10 md:py-16 md:pl-10">
                  <h2 className="font-display text-2xl sm:text-3xl">{item.title}</h2>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">{item.body}</p>
                </div>
              </div>
            </section>
          );
        if (v === 5)
          return (
            <section key={item.title} className="bg-secondary">
              <div className={`${SHELL} py-16 sm:py-24`}>
                <h2 className="max-w-4xl font-display text-4xl leading-[1.05] sm:text-6xl">{item.title}</h2>
                <p className="mt-8 max-w-xl text-base leading-8 text-muted-foreground">{item.body}</p>
                <p className="eyebrow mt-10">{`Remit ${pad(i)}`}</p>
              </div>
            </section>
          );
        return (
          <section key={item.title} className="bg-background">
            <div className={`${SHELL} py-14 sm:py-20`}>
              <div className="border-l-4 border-burgundy pl-6 sm:pl-10">
                <p className="eyebrow">{pad(i)}</p>
                <h2 className="mt-3 font-display text-2xl sm:text-4xl">{item.title}</h2>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <p className="text-sm leading-7 text-muted-foreground">{item.body}</p>
                  <span className="hidden border-t border-border md:mt-3 md:block" aria-hidden />
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className="bg-background">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <p className="eyebrow">{page.thesisKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.08] sm:text-4xl">
            {page.thesisTitle}
          </h2>
          <span className="rule-gold mt-6" aria-hidden />
          <p className="mt-8 max-w-3xl text-base leading-8">{page.thesisLeft}</p>
          <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground">
            {page.thesisRight}
          </p>
          <ol className="mt-14 max-w-3xl">
            {page.register.map((item, i) => (
              <li
                key={`remit-${item.title}`}
                className="flex gap-5 border-t border-border py-4 last:border-b"
              >
                <span className="font-display text-sm text-burgundy">{pad(i)}</span>
                <p className="font-display text-lg">{item.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="surface-ink">
        <div className={`${SHELL} py-20 sm:py-28`}>
          <p className="eyebrow-invert">{page.plateKicker}</p>
          <p className="mt-8 max-w-4xl font-display text-3xl leading-[1.12] sm:text-5xl">
            {page.plateBody}
          </p>
          <dl className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m) => (
              <div key={m.label}>
                <dt className="font-display text-2xl">{m.value}</dt>
                <dd className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                  {m.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-background">
        <figure className="reveal-media relative min-h-[22rem] overflow-hidden sm:min-h-[32rem]">
          <img decoding="async"
            src={page.plateImage}
            alt={page.plateAlt}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        </figure>
        <div className={`${SHELL} py-8`}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {page.plateTitle}
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} grid gap-12 py-20 sm:py-28 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <p className="eyebrow">{page.essayKicker}</p>
            <h2 className="mt-4 font-display text-3xl leading-[1.08] sm:text-4xl">
              {page.essayTitle}
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-base leading-8 text-muted-foreground">{page.essayBody}</p>
          </div>
          <figure className="reveal lg:col-span-5">
            <img decoding="async"
              src={photos.boardroom}
              alt="An empty boardroom prepared for counsel, not performance"
              className="h-full min-h-[16rem] w-full object-cover"
              loading="lazy"
            />
          </figure>
          <ol className="grid gap-6 lg:col-span-12 lg:grid-cols-2">
            {page.essayPoints.map((pt, i) => (
              <li key={pt} className="grid grid-cols-[3rem_1fr] gap-4 rounded-md border border-border bg-background p-4">
                <span className="font-display text-sm text-burgundy">{pad(i)}</span>
                <p className="text-sm leading-7">{pt}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-20`}>
          <p className="eyebrow">{page.closeTitle}</p>
          <p className="mt-6 max-w-xl font-display text-2xl leading-snug">{page.closeBody}</p>
          <CloseLink
            page={page}
            className="mt-10 inline-flex bg-burgundy px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy-foreground rounded-full"
          />
        </div>
      </section>
    </>
  );
}
