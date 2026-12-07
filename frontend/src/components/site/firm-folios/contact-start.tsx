import { Link } from "@tanstack/react-router";
import type { FirmBriefingData } from "@/lib/firm-pages";
import { photos } from "@/lib/photos";
import { EnquiryForm, FolioCrumbs, FolioCrumbsInvert, FolioImageHero, SHELL, pad } from "./shared";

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

const hireFields = [
  { name: "name", label: "Your name", required: true },
  { name: "organisation", label: "Organisation", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "telephone", label: "Telephone", type: "tel" },
  { name: "role", label: "Role / vacancy title", required: true },
  { name: "location", label: "Location", required: true },
  { name: "timeline", label: "Start timeline" },
];

const assetFields = [
  { name: "name", label: "Name", required: true },
  { name: "organisation", label: "Organisation" },
  { name: "asset", label: "Asset" },
  { name: "location", label: "Location" },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "subject", label: "Subject", required: true },
];

/** Brief INTAKE — cascade with dots, final-step form, thesis, measures, ink close. */
export function HireTalentFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
            {page.registerKicker}
          </p>
          <h2 className="mt-3 font-display text-3xl">{page.registerTitle}</h2>
          <ol className="relative mt-12">
            <span className="absolute top-2 bottom-2 left-[11px] w-px bg-foreground" aria-hidden />
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="relative grid gap-4 py-7 pl-12 md:grid-cols-[8rem_1fr] md:items-baseline"
              >
                <span
                  className="absolute top-8 left-0 h-[23px] w-[23px] rounded-full border-2 border-foreground bg-background"
                  aria-hidden
                />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Step {pad(i)}
                </p>
                <div>
                  <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          {page.form ? (
            <div className="mt-4 border-t-8 border-burgundy pt-12">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Final step
              </p>
              <h2 className="mt-3 font-display text-3xl">{page.plateTitle}</h2>
              <p className="mt-4 mb-8 max-w-xl text-sm leading-7 text-muted-foreground">
                {page.plateBody}
              </p>
              <EnquiryForm
                submitLabel="Open the hiring brief"
                subject="H-Hunters — Hire talent enquiry"
                fields={hireFields}
              />
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-background">
        <div
          className={`${SHELL} grid gap-10 border-t border-border py-16 md:grid-cols-2 md:py-20`}
        >
          <div>
            <p className="eyebrow">{page.thesisKicker}</p>
            <h2 className="mt-3 font-display text-3xl">{page.thesisTitle}</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{page.thesisLeft}</p>
          </div>
          <p className="text-sm leading-7 text-muted-foreground md:pt-12">{page.thesisRight}</p>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} pb-16 sm:pb-20`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.measuresTitle}</h2>
          <dl className="mt-10 grid gap-px bg-foreground sm:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m) => (
              <div key={m.label} className="bg-background px-5 py-8 rounded-[1.25rem]">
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
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.essayKicker}</p>
          <h2 className="mt-4 font-display text-3xl">{page.essayTitle}</h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground">
            {page.essayBody}
          </p>
          <ul className="mt-10 border-t border-border">
            {page.essayPoints.map((pt) => (
              <li
                key={pt}
                className="border-b border-border py-4 text-sm leading-7 text-muted-foreground"
              >
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="surface-ink">
        <div className={`${SHELL} py-20 text-center`}>
          <h2 className="font-display text-3xl text-ink-foreground sm:text-4xl">
            {page.closeTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-ink-muted">
            {page.closeBody}
          </p>
          <CloseTo
            page={page}
            className="mt-8 inline-flex border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:border-white rounded-full"
          />
        </div>
      </section>
    </>
  );
}

/** Map PRODUCT — 5/7 title and register, commission form, paper close. */
export function FindTalentFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="bg-background">
        <div className={`${SHELL} grid gap-12 py-16 lg:grid-cols-12 lg:py-24`}>
          <div className="lg:col-span-5">
            <p className="text-sm leading-7 text-foreground">{page.thesisLeft}</p>
          </div>
          <div className="lg:col-span-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              {page.registerKicker}
            </p>
            <h2 className="mt-3 font-display text-2xl">{page.registerTitle}</h2>
            <ol className="mt-8">
              {page.register.map((item, i) => (
                <li
                  key={item.title}
                  className="grid gap-2 border-t border-border py-5 last:border-b md:grid-cols-[3rem_1fr] md:items-baseline"
                >
                  <span className="font-display text-sm text-burgundy">{pad(i)}</span>
                  <div>
                    <h3 className="font-sans text-sm font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {page.form ? (
        <section className="bg-background">
          <div className={`${SHELL} grid gap-0 border border-foreground lg:grid-cols-12`}>
            <div className="bg-burgundy px-6 py-12 text-burgundy-foreground sm:px-10 lg:col-span-5 rounded-[1.25rem]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">
                Commission
              </p>
              <h2 className="mt-4 font-display text-3xl">{page.plateTitle}</h2>
              <p className="mt-5 text-sm leading-7 text-white/75">{page.plateBody}</p>
              <p className="mt-6 text-sm leading-7 text-white/65">{page.thesisRight}</p>
            </div>
            <div className="px-5 py-10 sm:px-10 lg:col-span-7">
              <EnquiryForm submitLabel="Commission the map" />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <h2 className="max-w-2xl font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">{page.closeBody}</p>
          <CloseTo
            page={page}
            className="mt-8 inline-block border-b border-foreground pb-1 text-[11px] font-semibold uppercase tracking-[0.18em]"
          />
        </div>
      </section>
    </>
  );
}

/** System CASCADE — ink hero + divide-y register, failure form on paper, L-frame close. */
export function ConsultancyEnquiryFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="surface-ink">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <div className="grid gap-8 md:grid-cols-2">
            <p className="text-sm leading-7 text-ink-muted">{page.thesisLeft}</p>
            <p className="text-sm leading-7 text-ink-muted">{page.thesisRight}</p>
          </div>
          <p className="mt-14 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
            {page.registerKicker}
          </p>
          <h2 className="mt-3 font-display text-3xl text-ink-foreground">{page.registerTitle}</h2>
          <ol className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-3 py-6 md:grid-cols-[4rem_1fr] md:items-baseline"
              >
                <span className="font-display text-sm text-burgundy-bright">{pad(i)}</span>
                <div>
                  <h3 className="font-sans text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-ink-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {page.form ? (
        <section className="surface-ink">
          <div className={`${SHELL} pb-16 sm:pb-24`}>
            <p className="eyebrow-invert">{page.essayKicker}</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl text-ink-foreground">
              The failure that started it
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-ink-muted">{page.essayBody}</p>
            <div className="mt-10 bg-background px-5 py-8 text-foreground sm:px-10 rounded-[1.25rem]">
              <EnquiryForm submitLabel="Describe the system" />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <div className="ml-auto max-w-3xl border-b-[12px] border-r-[12px] border-burgundy py-12 pr-8 pl-4 md:py-16 md:pr-14">
            <h2 className="font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
              {page.closeBody}
            </p>
            <CloseTo
              page={page}
              className="mt-8 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

/** Horizon PACT — film years, ledger form, register, paper close. */
export function BusinessPartnershipFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <section className="relative min-h-[70vh] overflow-hidden">
        <img loading="lazy" decoding="async"
          src={page.image}
          alt={page.imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-burgundy/70" aria-hidden />
        <div className={`relative ${SHELL} flex min-h-[70vh] flex-col justify-end py-16 sm:py-20`}>
          <FolioCrumbsInvert kind="contact" title={page.label} />
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60">
            {page.eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] text-white sm:text-6xl">
            {page.title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/80">{page.standfirst}</p>
          <dl className="mt-12 grid gap-6 border-t border-white/25 pt-8 sm:grid-cols-4">
            {page.measures.map((m) => (
              <div key={m.label}>
                <dt className="font-display text-2xl text-white">{m.value}</dt>
                <dd className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
                  {m.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {page.form ? (
        <section className="bg-background">
          <div className={`${SHELL} py-16 sm:py-20`}>
            <p className="eyebrow">{page.measuresKicker}</p>
            <h2 className="mt-3 font-display text-3xl">{page.measuresTitle}</h2>
            <dl className="mt-8 grid border-y border-foreground sm:grid-cols-2 lg:grid-cols-4">
              {page.measures.map((m, i) => (
                <div
                  key={`${m.label}-ledger`}
                  className={`px-0 py-7 sm:px-5 ${i > 0 ? "sm:border-l sm:border-foreground" : ""}`}
                >
                  <dt className="font-display text-2xl">{m.value}</dt>
                  <dd className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {m.label}
                  </dd>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{m.note}</p>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Horizon ledger
              </p>
              <EnquiryForm submitLabel="Open a year" />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} pb-16 sm:pb-20`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.registerTitle}</h2>
          <ul className="mt-10">
            {page.register.map((item) => (
              <li
                key={item.title}
                className="grid gap-3 border-t border-border py-6 last:border-b md:grid-cols-[18rem_1fr] md:items-baseline"
              >
                <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} border-t border-border py-16 sm:py-20`}>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl">{page.closeTitle}</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{page.closeBody}</p>
            <CloseTo
              page={page}
              className="mt-8 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

/** Asset DESK — European architecture plate, asset intake form, type register, ink close. */
export function RealEstateEnquiryFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <section className="bg-background">
        <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
          <figure className="relative min-h-[28rem] lg:col-span-7 lg:min-h-[78vh]">
            <img loading="lazy" decoding="async"
              src={photos.reFacadeDetail}
              alt="European façade — the asset as a working surface"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
          <div className="flex flex-col justify-end px-5 py-16 sm:px-10 lg:col-span-5 lg:py-20">
            <FolioCrumbs kind="contact" title={page.label} />
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 className="mt-5 font-display text-4xl leading-[1.05] sm:text-5xl">{page.title}</h1>
            <p className="mt-6 text-base leading-8 text-muted-foreground">{page.standfirst}</p>
          </div>
        </div>
      </section>

      {page.form ? (
        <section className="bg-background">
          <div
            className={`${SHELL} grid gap-12 py-16 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20`}
          >
            <div>
              <p className="eyebrow">{page.thesisKicker}</p>
              <h2 className="mt-3 font-display text-3xl">{page.thesisTitle}</h2>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">{page.thesisLeft}</p>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">{page.thesisRight}</p>
            </div>
            <div className="border-t-4 border-foreground pt-8 md:border-t-0 md:border-l-4 md:pl-10 md:pt-0">
              <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Asset intake
              </p>
              <EnquiryForm submitLabel="Open the asset file" fields={assetFields} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} pb-16 sm:pb-20`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.registerTitle}</h2>
          <ol className="mt-10">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-2 border-t border-border py-6 last:border-b md:grid-cols-[8rem_1fr] md:items-baseline"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Type {pad(i)}
                </p>
                <div>
                  <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="surface-ink">
        <div className={`${SHELL} py-20`}>
          <p className="eyebrow-invert">{page.closeTitle}</p>
          <p className="mt-5 max-w-xl text-base leading-8 text-ink-muted">{page.closeBody}</p>
          <CloseTo
            page={page}
            className="mt-8 inline-flex border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:border-white rounded-full"
          />
        </div>
      </section>
    </>
  );
}
