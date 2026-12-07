import { Link } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import type { FirmBriefingData } from "@/lib/firm-pages";
import { FolioCrumbs, FolioCrumbsInvert, FolioImageHero, SHELL, pad } from "./shared";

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
 * Residue FILM — a tall photographic hero, then impact as an HTML ledger.
 */
export function ClientImpactFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <section className="relative min-h-[62vh] overflow-hidden">
        <img loading="lazy" decoding="async"
          src={page.image}
          alt={page.imageAlt}
          className="no-reveal absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/15" />
        <div className={`relative ${SHELL} flex min-h-[62vh] flex-col justify-end pb-14 pt-16`}>
          <FolioCrumbsInvert kind="about" title={page.label} />
          <p className="eyebrow-invert">{page.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.05] text-white sm:text-6xl">
            {page.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/75">{page.standfirst}</p>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-t-2 border-foreground text-left">
              <thead>
                <tr className="border-b border-foreground">
                  <th className="eyebrow w-24 py-4 pr-6">Mark</th>
                  <th className="eyebrow py-4 pr-6">Residue</th>
                  <th className="eyebrow py-4">Reading</th>
                </tr>
              </thead>
              <tbody>
                {page.register.map((item, i) => (
                  <tr key={item.title} className="border-b border-border align-top">
                    <td className="py-6 pr-6 font-display text-burgundy">{pad(i)}</td>
                    <td className="py-6 pr-8 font-display text-lg">{item.title}</td>
                    <td className="py-6 text-sm leading-7 text-muted-foreground">{item.body}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="eyebrow">{page.essayKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.essayTitle}</h2>
          <span className="rule-gold mt-6" aria-hidden />
          <div className="mt-10 md:columns-2 md:gap-x-12 md:[column-rule:1px_solid_var(--color-border)]">
            <p className="mb-5 text-base leading-8 text-muted-foreground">{page.essayBody}</p>
            {page.essayPoints.map((pt) => (
              <p key={pt} className="mb-5 text-base leading-8">
                {pt}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.measuresTitle}</h2>
          <dl className="mt-10 divide-y divide-border border-y border-border">
            {page.measures.map((m) => (
              <div
                key={m.label}
                className="grid gap-3 py-7 sm:grid-cols-[10rem_12rem_1fr] sm:items-baseline"
              >
                <dt className="font-display text-3xl">{m.value}</dt>
                <dd className="eyebrow">{m.label}</dd>
                <p className="text-sm leading-7 text-muted-foreground">{m.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} grid gap-10 py-16 sm:py-24 lg:grid-cols-12`}>
          <figure className="lg:col-span-5">
            <img loading="lazy" decoding="async"
              src={photos.londonStreet}
              alt="A London street after the appointment — residue, not a handshake"
              className="no-reveal aspect-[4/5] w-full object-cover"
            />
          </figure>
          <div className="lg:col-span-7">
            <p className="eyebrow">{page.thesisKicker}</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">{page.thesisTitle}</h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">{page.thesisLeft}</p>
            <p className="mt-6 text-base leading-8 text-muted-foreground">{page.thesisRight}</p>
            <p className="mt-8 text-sm leading-7 text-muted-foreground">{page.plateBody}</p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} border-t-8 border-burgundy py-16 sm:py-20`}>
          <h2 className="font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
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

/**
 * Beside PACT — text left, tall photograph right, then kind rows and a ticker.
 */
export function PartnershipsFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <section className="bg-background">
        <div className={`${SHELL} grid gap-12 py-14 lg:grid-cols-12 lg:items-start`}>
          <div className="lg:col-span-6">
            <FolioCrumbs kind="about" title={page.label} />
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 className="mt-5 font-display text-4xl leading-[1.05] sm:text-6xl">{page.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
              {page.standfirst}
            </p>
          </div>
          <figure className="lg:col-span-6">
            <img loading="lazy" decoding="async"
              src={page.image}
              alt={page.imageAlt}
              className="no-reveal aspect-[4/5] w-full object-cover"
            />
            <figcaption className="mt-3 border-t-2 border-burgundy pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">
              Beside — {page.imageAlt}
            </figcaption>
          </figure>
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
                className="grid gap-4 border-t border-border py-8 last:border-b md:grid-cols-[4.5rem_18rem_1fr] md:items-baseline"
              >
                <span className="font-display text-xl text-burgundy">{pad(i)}</span>
                <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} grid gap-10 py-16 lg:grid-cols-12`}>
          <div className="border-t border-foreground pt-8 lg:col-span-7">
            <p className="eyebrow">{page.plateKicker}</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">{page.plateTitle}</h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">{page.plateBody}</p>
          </div>
          <figure className="lg:col-span-5">
            <img loading="lazy" decoding="async"
              src={photos.railStation}
              alt="A European terminus — rooms beside the firm, clearly owned"
              className="no-reveal aspect-[16/11] w-full object-cover"
            />
          </figure>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="eyebrow">{page.thesisKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.thesisTitle}</h2>
          <div className="mt-12 grid gap-0 border border-foreground md:grid-cols-2">
            <div className="border-b border-foreground px-8 py-10 md:border-b-0 md:border-r">
              <p className="eyebrow">Room 01</p>
              <p className="mt-5 text-base leading-8 text-muted-foreground">{page.thesisLeft}</p>
            </div>
            <div className="px-8 py-10">
              <p className="eyebrow">Room 02</p>
              <p className="mt-5 text-base leading-8 text-muted-foreground">{page.thesisRight}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-burgundy text-burgundy-foreground">
        <div className="overflow-hidden">
          <p className={`${SHELL} eyebrow-invert pt-8`}>{page.measuresKicker}</p>
          <div className="mt-6 flex gap-0 border-y border-white/20">
            {page.measures.map((m, i) => (
              <div
                key={m.label}
                className={`min-w-[14rem] flex-1 px-8 py-8 ${i > 0 ? "border-l border-white/20" : ""}`}
              >
                <p className="font-display text-3xl">{m.value}</p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
                  {m.label}
                </p>
                <p className="mt-3 text-xs leading-6 text-white/70">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.essayKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.essayTitle}</h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground">
            {page.essayBody}
          </p>
          <ul className="mt-10 max-w-3xl">
            {page.essayPoints.map((pt, i) => (
              <li
                key={pt}
                className="grid gap-4 border-t border-border py-5 last:border-b sm:grid-cols-[3rem_1fr]"
              >
                <span className="font-display text-burgundy">{pad(i)}</span>
                <p className="text-sm leading-7">{pt}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="surface-ink">
        <div className={`${SHELL} py-20 sm:py-24`}>
          <span className="rule-gold" aria-hidden />
          <h2 className="mt-8 max-w-2xl font-display text-3xl text-ink-foreground sm:text-5xl">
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

/**
 * Horizon DUTY — film as a horizon, duty rows on burgundy, L-frame close.
 */
export function SustainabilityFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <section className="bg-background">
        <figure className="relative">
          <img loading="lazy" decoding="async"
            src={page.image}
            alt={page.imageAlt}
            className="no-reveal h-[48vh] w-full object-cover object-[50%_25%] sm:h-[56vh]"
          />
          <figcaption className="sr-only">{page.imageAlt}</figcaption>
        </figure>
        <div className="relative -mt-16 bg-burgundy text-burgundy-foreground">
          <div className={`${SHELL} py-12 sm:py-16`}>
            <FolioCrumbsInvert kind="about" title={page.label} />
            <p className="eyebrow-invert">{page.eyebrow}</p>
            <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.05] sm:text-6xl">
              {page.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75">{page.standfirst}</p>
          </div>
        </div>
      </section>

      <section className="bg-burgundy text-burgundy-foreground">
        <div className={`${SHELL} pb-20`}>
          <p className="eyebrow-invert">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
          <ol className="mt-10">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-4 border-t border-white/20 py-8 last:border-b md:grid-cols-[4.5rem_18rem_1fr] md:items-baseline"
              >
                <span className="font-display text-xl text-white/55">{pad(i)}</span>
                <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                <p className="text-sm leading-7 text-white/75">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} grid gap-12 py-16 sm:py-24 lg:grid-cols-12`}>
          <figure className="lg:col-span-6">
            <img loading="lazy" decoding="async"
              src={page.plateImage}
              alt={page.plateAlt}
              className="no-reveal aspect-[3/4] w-full object-cover"
            />
            <figcaption className="mt-3 border-t-2 border-burgundy pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">
              {page.plateKicker} — {page.plateTitle}
            </figcaption>
          </figure>
          <div className="lg:col-span-6">
            <p className="eyebrow">{page.essayKicker}</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">{page.essayTitle}</h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">{page.essayBody}</p>
            <p className="mt-8 text-base leading-8 text-muted-foreground">{page.plateBody}</p>
            <ul className="mt-10">
              {page.essayPoints.map((pt) => (
                <li
                  key={pt}
                  className="border-t border-border py-5 text-sm leading-7 last:border-b"
                >
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.measuresTitle}</h2>
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {page.measures.map((m, i) => (
              <div key={m.label} className="border-t border-foreground pt-6">
                <p className="font-display text-burgundy">{pad(i)}</p>
                <dt className="mt-2 font-display text-3xl">{m.value}</dt>
                <dd className="eyebrow mt-3">{m.label}</dd>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{m.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.thesisKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{page.thesisTitle}</h2>
          <span className="rule-gold mt-7" aria-hidden />
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <p className="text-base leading-8 text-muted-foreground">{page.thesisLeft}</p>
            <p className="text-base leading-8 text-muted-foreground">{page.thesisRight}</p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <div className="border-b-8 border-l-8 border-burgundy px-8 py-12 sm:px-12 sm:py-16">
            <p className="eyebrow">Duty remaining</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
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
 * Join FRAME — bordered masthead, work rows on a burgundy bar, split close.
 */
export function CareersFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="about" />

      <section className="bg-background">
        <div className={`${SHELL} py-12 sm:py-16`}>
          <div className="border border-foreground">
            <div className="grid gap-0 md:grid-cols-12">
              <div className="border-b border-foreground px-6 py-10 md:col-span-7 md:border-b-0 md:border-r md:px-10 md:py-14">
                <p className="eyebrow">{page.thesisKicker}</p>
                <p className="mt-5 font-display text-3xl leading-[1.08] sm:text-4xl">
                  {page.thesisTitle}
                </p>
              </div>
              <div className="flex items-end px-6 py-10 md:col-span-5 md:px-10 md:py-14">
                <p className="text-base leading-8 text-muted-foreground">{page.thesisLeft}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
          <ol className="mt-10 border-l-8 border-burgundy pl-6 sm:pl-10">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-3 border-t border-border py-8 last:border-b md:grid-cols-12"
              >
                <span className="font-display text-burgundy md:col-span-2">{pad(i)}</span>
                <h3 className="font-display text-xl md:col-span-4">{item.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground md:col-span-6">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="surface-ink">
        <div className={`${SHELL} grid gap-10 py-16 sm:py-24 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <p className="eyebrow-invert">{page.plateKicker}</p>
            <h2 className="mt-4 font-display text-3xl text-ink-foreground sm:text-4xl">
              {page.plateTitle}
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-base leading-8 text-ink-muted">{page.plateBody}</p>
          </div>
          <figure className="lg:col-span-5">
            <img loading="lazy" decoding="async"
              src={photos.universityCampus}
              alt="A campus court — arrival as a written brief, not a theatre"
              className="no-reveal aspect-[4/5] w-full object-cover"
            />
          </figure>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.measuresTitle}</h2>
          <dl className="mt-10 grid grid-cols-2 border-y border-foreground md:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m, i) => (
              <div
                key={m.label}
                className={`px-5 py-8 ${i % 2 === 1 ? "border-l border-foreground" : ""} ${
                  i < 2 ? "border-b border-foreground lg:border-b-0" : ""
                } ${i >= 2 ? "lg:border-l lg:border-foreground" : ""}`}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Score {pad(i)}
                </p>
                <dt className="mt-3 font-display text-3xl sm:text-4xl">{m.value}</dt>
                <dd className="eyebrow mt-3">{m.label}</dd>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{m.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="eyebrow">How progression works</p>
          <p className="mt-4 max-w-3xl border-l-2 border-burgundy pl-6 font-display text-2xl leading-snug sm:text-3xl">
            {page.thesisRight}
          </p>
          <p className="eyebrow mt-16">{page.essayKicker}</p>
          <h3 className="mt-3 font-display text-2xl sm:text-3xl">{page.essayTitle}</h3>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
            {page.essayBody}
          </p>
          <ol className="mt-10 max-w-3xl">
            {page.essayPoints.map((pt, i) => (
              <li key={pt} className="flex gap-5 border-t border-border py-5 last:border-b">
                <span className="font-display text-burgundy">{pad(i)}</span>
                <p className="text-sm leading-7">{pt}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="grid md:grid-cols-2">
          <div className="bg-background px-6 py-16 sm:px-12 sm:py-20 rounded-[1.25rem]">
            <p className="eyebrow">The house</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
              {page.closeBody}
            </p>
          </div>
          <div className="surface-ink flex flex-col justify-end px-6 py-16 sm:px-12 sm:py-20">
            <p className="eyebrow-invert">Two desks</p>
            <CloseLink
              page={page}
              className="mt-6 inline-flex border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:border-white rounded-full"
            />
            <Link
              to="/contact/$slug"
              params={{ slug: "submit-a-cv" }}
              className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy-bright"
            >
              Register for the market
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
