import { Link } from "@tanstack/react-router";
import type { FirmBriefingData } from "@/lib/firm-pages";
import { photos } from "@/lib/photos";
import { EnquiryForm, FolioCrumbs, FolioCrumbsInvert, FolioImageHero, SHELL, pad } from "./shared";

const CITIES = ["Dubai", "London", "Riyadh", "Doha", "Abu Dhabi"] as const;

function CloseTo({ page, className }: { page: FirmBriefingData; className: string }) {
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

/** Office MONUMENT — film hero, hours band, burgundy form nest, desk register, paper close. */
export function DubaiOfficeFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <section className="relative min-h-[82vh] overflow-hidden">
        <img loading="lazy" decoding="async"
          src={page.image}
          alt={page.imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/45" aria-hidden />
        <div className={`relative ${SHELL} flex min-h-[82vh] flex-col justify-end py-20`}>
          <FolioCrumbsInvert kind="contact" title={page.label} />
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60">
            {page.eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] text-white sm:text-7xl">
            {page.title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/80">{page.standfirst}</p>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL}`}>
          <dl className="grid border-y border-foreground sm:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m, i) => (
              <div
                key={m.label}
                className={`px-0 py-10 sm:px-6 ${i > 0 ? "sm:border-l sm:border-foreground" : ""}`}
              >
                <dt className="font-display text-3xl leading-none">{m.value}</dt>
                <dd className="mt-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  {m.label}
                </dd>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{m.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {page.form ? (
        <section className="bg-burgundy text-burgundy-foreground">
          <div className={`${SHELL} py-16 sm:py-24`}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">
              {page.plateKicker}
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl sm:text-4xl">{page.plateTitle}</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">{page.plateBody}</p>
            <div className="mt-10 bg-background px-5 py-8 text-foreground sm:px-10 sm:py-10 rounded-[1.25rem]">
              <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Port Saeed desk
              </p>
              <EnquiryForm submitLabel="Write to headquarters" />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} grid gap-12 py-16 md:grid-cols-2 md:py-24`}>
          <div>
            <p className="eyebrow">{page.thesisKicker}</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">{page.thesisTitle}</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{page.thesisLeft}</p>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{page.thesisRight}</p>
          </div>
          <figure className="relative min-h-[22rem]">
            <img loading="lazy" decoding="async"
              src={photos.nkDubaiHero}
              alt="Dubai skyline — headquarters city"
              className="h-full w-full object-cover"
            />
            <figcaption className="mt-3 border-t-2 border-burgundy pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">
              Headquarters city
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} pb-16 sm:pb-24`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.registerTitle}</h2>
          <ol className="mt-10">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-2 border-t border-border py-6 last:border-b md:grid-cols-[6rem_12rem_1fr] md:items-baseline"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Desk {pad(i)}
                </span>
                <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} paper-pinstripe border-t border-border py-16 sm:py-20`}>
          <h2 className="font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">{page.closeBody}</p>
          <CloseTo
            page={page}
            className="mt-8 inline-block border border-foreground px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] rounded-full"
          />
        </div>
      </section>
    </>
  );
}

/** Second CLOCK — title + London clock aside, clock form, rooms, civic plate, ink close. */
export function LondonOfficeFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <section className="bg-background">
        <div
          className={`${SHELL} grid gap-10 py-16 md:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] md:items-end md:py-24`}
        >
          <div>
            <FolioCrumbs kind="contact" title={page.label} />
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] sm:text-6xl">
              {page.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
              {page.standfirst}
            </p>
          </div>
          <aside>
            <figure className="relative min-h-[18rem]">
              <img loading="lazy" decoding="async"
                src={photos.londonStreet}
                alt="London — the second clock"
                className="h-full w-full object-cover"
              />
            </figure>
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              London clock / GMT·BST
            </p>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{page.thesisLeft}</p>
          </aside>
        </div>
      </section>

      {page.form ? (
        <section className="bg-background">
          <div
            className={`${SHELL} grid gap-10 border-y border-foreground py-16 md:grid-cols-[18rem_minmax(0,1fr)] md:items-start md:py-20`}
          >
            <aside>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                The clock
              </p>
              <h2 className="mt-3 font-display text-2xl">{page.thesisTitle}</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{page.thesisRight}</p>
              <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Write against GMT·BST
              </p>
            </aside>
            <EnquiryForm submitLabel="Write to London" />
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.registerTitle}</h2>
          <ol className="mt-10 divide-y divide-border border-y border-border">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-3 py-7 md:grid-cols-[4rem_16rem_1fr] md:items-baseline"
              >
                <span className="font-display text-sm text-burgundy">{pad(i)}</span>
                <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
          <figure className="relative min-h-[22rem] lg:col-span-8">
            <img loading="lazy" decoding="async"
              src={photos.civicBuilding}
              alt="A civic London room"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
          <div className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:col-span-4">
            <p className="eyebrow">{page.plateKicker}</p>
            <h2 className="mt-3 font-display text-3xl">{page.plateTitle}</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{page.plateBody}</p>
          </div>
        </div>
      </section>

      <section className="surface-ink">
        <div
          className={`${SHELL} grid gap-8 py-20 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:items-end`}
        >
          <div>
            <p className="eyebrow-invert">{page.closeTitle}</p>
            <p className="mt-5 max-w-xl text-base leading-8 text-ink-muted">{page.closeBody}</p>
          </div>
          <div className="md:text-right">
            <CloseTo
              page={page}
              className="inline-flex border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:border-white rounded-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}

/** Corridor PROTOCOL — ink hero with 5-col register, cities form, measures, paper close. */
export function InternationalFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="surface-ink">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
            {page.registerKicker} · {page.registerTitle}
          </p>
          <ol className="mt-8 grid gap-8 border-t border-white/20 pt-10 sm:grid-cols-2 lg:grid-cols-5">
            {page.register.map((item, i) => (
              <li key={item.title}>
                <p className="font-display text-sm text-burgundy-bright">{pad(i)}</p>
                <h3 className="mt-3 font-sans text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {page.form ? (
        <section className="bg-background">
          <div
            className={`${SHELL} grid gap-12 py-16 md:grid-cols-[16rem_minmax(0,1fr)] md:items-start md:py-24`}
          >
            <aside>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Cities
              </p>
              <ul className="mt-6 space-y-0">
                {CITIES.map((city) => (
                  <li
                    key={city}
                    className="border-t border-foreground py-3 text-sm font-semibold last:border-b"
                  >
                    {city}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-7 text-muted-foreground">{page.thesisLeft}</p>
            </aside>
            <div>
              <h2 className="font-display text-3xl">{page.thesisTitle}</h2>
              <p className="mt-4 mb-8 max-w-xl text-sm leading-7 text-muted-foreground">
                {page.thesisRight}
              </p>
              <EnquiryForm submitLabel="Name the corridor" />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} pb-16 sm:pb-20`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.measuresTitle}</h2>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m) => (
              <div key={m.label} className="border-t-2 border-foreground pt-5">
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
        <div
          className={`${SHELL} flex flex-col gap-6 border-t border-border py-16 sm:flex-row sm:items-end sm:justify-between sm:py-20`}
        >
          <div className="max-w-xl">
            <h2 className="font-display text-3xl">{page.closeTitle}</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{page.closeBody}</p>
          </div>
          <CloseTo
            page={page}
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
          />
        </div>
      </section>
    </>
  );
}

/** City MOSAIC — European 2×2, named-city columns then form, rule close. */
export function RegionalOfficesFolio({ page }: { page: FirmBriefingData }) {
  const mosaic = [
    { src: photos.londonStreet, alt: "A European working street", caption: "London" },
    { src: photos.civicBuilding, alt: "A civic European façade", caption: "Civic" },
    { src: photos.railStation, alt: "A European rail hall", caption: "Station" },
    { src: photos.bankFacade, alt: "A European bank façade", caption: "City" },
  ];

  return (
    <>
      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <FolioCrumbs kind="contact" title={page.label} />
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] sm:text-6xl">
            {page.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
            {page.standfirst}
          </p>
          <div className="mt-12 grid grid-cols-2 gap-3">
            {mosaic.map((shot) => (
              <figure key={shot.caption}>
                <img loading="lazy" decoding="async"
                  src={shot.src}
                  alt={shot.alt}
                  className="h-40 w-full object-cover sm:h-56 lg:h-64"
                />
                <figcaption className="mt-2 border-t-2 border-burgundy pt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <figure className="mt-3">
            <img loading="lazy" decoding="async"
              src={page.image}
              alt={page.imageAlt}
              className="h-40 w-full object-cover sm:h-52"
            />
            <figcaption className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
              Headquarters city — the owning desk
            </figcaption>
          </figure>
        </div>
      </section>

      {page.form ? (
        <section className="bg-background">
          <div className={`${SHELL} pb-16 sm:pb-24`}>
            <p className="eyebrow">{page.registerKicker}</p>
            <h2 className="mt-3 font-display text-3xl">{page.registerTitle}</h2>
            <ol className="mt-10 grid gap-8 border-t border-foreground pt-10 sm:grid-cols-2 lg:grid-cols-5">
              {page.register.map((item, i) => (
                <li key={item.title}>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                    {pad(i)}
                  </p>
                  <h3 className="mt-3 font-sans text-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-14">
              <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Name the city
              </p>
              <EnquiryForm submitLabel="Write the city first" />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} border-t-8 border-burgundy py-16 sm:py-20`}>
          <h2 className="font-display text-3xl">{page.closeTitle}</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">{page.closeBody}</p>
          <CloseTo
            page={page}
            className="mt-8 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
          />
        </div>
      </section>
    </>
  );
}

/** Network DIAGRAM — numbered protocol rows, assignment form on ink, paper close. */
export function ContactNetworkFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
            {page.registerKicker}
          </p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl">{page.registerTitle}</h2>
          <ol className="mt-10">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-3 border-t border-foreground py-7 last:border-b md:grid-cols-[4rem_1fr] md:items-baseline"
              >
                <span className="font-display text-xl">{pad(i)}</span>
                <div>
                  <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {page.form ? (
        <section className="surface-ink">
          <div className={`${SHELL} py-16 sm:py-24`}>
            <p className="eyebrow-invert">{page.plateKicker}</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl text-ink-foreground">
              {page.plateTitle}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-ink-muted">{page.plateBody}</p>
            <div className="mt-10 border border-white/20 bg-background px-5 py-8 text-foreground sm:px-10 rounded-[1.25rem]">
              <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3 border-b border-foreground pb-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                  Assignment
                </p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Folio · Network
                </p>
              </div>
              <EnquiryForm submitLabel="Assign an owner" />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} grid gap-8 py-16 md:grid-cols-2 md:items-end md:py-20`}>
          <div>
            <h2 className="font-display text-3xl">{page.closeTitle}</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{page.closeBody}</p>
          </div>
          <div className="md:text-right">
            <CloseTo
              page={page}
              className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] underline decoration-burgundy underline-offset-4"
            />
          </div>
        </div>
      </section>
    </>
  );
}
