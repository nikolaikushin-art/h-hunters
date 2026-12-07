import { Link } from "@tanstack/react-router";
import type { FirmBriefingData } from "@/lib/firm-pages";
import { EnquiryForm, FolioImageHero, SHELL, pad } from "./shared";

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

/** Commercial DESK — ink hero, letter form, hours measures, paper close. */
export function BusinessEnquiriesFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl">{page.registerTitle}</h2>
          <ol className="mt-12">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-3 border-t border-foreground/15 py-7 last:border-b md:grid-cols-[5rem_14rem_1fr] md:items-baseline"
              >
                <span className="font-display text-sm text-burgundy">{pad(i)}</span>
                <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {page.form ? (
        <section className="bg-background">
          <div
            className={`${SHELL} grid gap-12 border-y border-foreground py-16 md:grid-cols-2 md:items-start md:py-20`}
          >
            <div>
              <p className="eyebrow">{page.plateKicker}</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">{page.plateTitle}</h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
                {page.plateBody}
              </p>
              <p className="mt-8 max-w-md text-sm leading-7 text-foreground">{page.thesisRight}</p>
            </div>
            <div className="md:border-l md:border-foreground md:pl-12">
              <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Letter
              </p>
              <EnquiryForm />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl">{page.measuresTitle}</h2>
          <dl className="mt-10 grid border-y border-foreground sm:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m, i) => (
              <div
                key={m.label}
                className={`px-0 py-8 sm:px-6 ${i > 0 ? "sm:border-l sm:border-foreground" : ""}`}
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

      <section className="bg-background">
        <div
          className={`${SHELL} grid gap-8 border-t border-border py-16 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:items-end md:py-20`}
        >
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
              {page.closeBody}
            </p>
          </div>
          <div className="md:text-right">
            <CloseTo
              page={page}
              className="inline-block border border-foreground px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-foreground hover:text-background rounded-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}

/** Client FILE — folder document, continuation form, tab register, plate, ink close. */
export function ClientEnquiriesFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="bg-secondary">
        <div className={`${SHELL} py-12 sm:py-16`}>
          <div className="border-2 border-foreground bg-background">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-foreground bg-ink px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white rounded-[1.25rem]">
              <span>Client file</span>
              <span className="text-white/55">{page.eyebrow}</span>
            </div>
            <div className="px-5 py-12 sm:px-10 sm:py-16">
              <div className="grid gap-8 md:grid-cols-2">
                <p className="text-sm leading-7 text-foreground">{page.thesisLeft}</p>
                <p className="text-sm leading-7 text-muted-foreground">{page.thesisRight}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {page.form ? (
        <section className="bg-background">
          <div className={`${SHELL} py-16 sm:py-20`}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              Continuation
            </p>
            <h2 className="mt-3 font-display text-3xl">{page.plateTitle}</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
              {page.plateBody}
            </p>
            <div className="mt-10 border-t-2 border-foreground pt-10">
              <EnquiryForm />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.registerTitle}</h2>
          <div className="mt-10 flex flex-wrap border-b-2 border-foreground">
            {page.register.map((item, i) => (
              <span
                key={item.title}
                className="border-r border-foreground px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] last:border-r-0"
              >
                {pad(i)} · {item.title}
              </span>
            ))}
          </div>
          <ol className="mt-8">
            {page.register.map((item) => (
              <li
                key={item.title}
                className="grid gap-2 border-t border-border py-5 last:border-b md:grid-cols-[14rem_1fr] md:items-baseline"
              >
                <h3 className="font-sans text-sm font-semibold">{item.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
          <figure className="relative min-h-[20rem] lg:col-span-7">
            <img loading="lazy" decoding="async"
              src={page.plateImage}
              alt={page.plateAlt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
          <div className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:col-span-5">
            <p className="eyebrow">{page.plateKicker}</p>
            <h2 className="mt-3 font-display text-3xl">{page.essayTitle}</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{page.essayBody}</p>
          </div>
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

/** Press PROTOCOL — huge title, rules form on ink, measures, paper close. */
export function MediaEnquiriesFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <div className="max-w-2xl">
            <p className="eyebrow">{page.thesisKicker}</p>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl">{page.thesisTitle}</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{page.thesisLeft}</p>
          </div>
        </div>
      </section>

      {page.form ? (
        <section className="surface-ink">
          <div className={`${SHELL} grid gap-12 py-16 md:grid-cols-2 md:items-start md:py-24`}>
            <div>
              <p className="eyebrow-invert">{page.registerKicker}</p>
              <h2 className="mt-3 font-display text-3xl text-ink-foreground">
                {page.registerTitle}
              </h2>
              <ol className="mt-10">
                {page.register.map((item, i) => (
                  <li key={item.title} className="border-t border-white/15 py-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy-bright">
                      Rule {pad(i)}
                    </p>
                    <h3 className="mt-2 font-sans text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-ink-muted">{item.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="bg-background px-5 py-8 text-foreground sm:px-8 rounded-[1.25rem]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                On the record
              </p>
              <p className="mt-3 mb-8 text-sm leading-7 text-muted-foreground">
                {page.thesisRight}
              </p>
              <EnquiryForm />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.measuresTitle}</h2>
          <dl className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m) => (
              <div key={m.label}>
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
        <div className={`${SHELL} border-t border-border py-16 text-center sm:py-20`}>
          <h2 className="mx-auto max-w-2xl font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-muted-foreground">
            {page.closeBody}
          </p>
          <CloseTo
            page={page}
            className="mt-8 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy"
          />
        </div>
      </section>
    </>
  );
}

/** Burgundy PACT — years form on paper, kind-row register, L-frame close. */
export function PartnershipEnquiriesFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" tone="burgundy" />

      <section className="bg-background">
        <div className={`${SHELL} py-12 sm:py-16`}>
          <div className="grid gap-8 md:grid-cols-2">
            <p className="text-sm leading-7 text-muted-foreground">{page.thesisLeft}</p>
            <p className="text-sm leading-7 text-muted-foreground">{page.thesisRight}</p>
          </div>
        </div>
      </section>

      {page.form ? (
        <section className="bg-background">
          <div className={`${SHELL} grid gap-10 py-16 lg:grid-cols-12 lg:items-start lg:py-24`}>
            <div className="lg:col-span-4">
              <p className="eyebrow">{page.measuresKicker}</p>
              <h2 className="mt-3 font-display text-3xl">{page.plateTitle}</h2>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">{page.plateBody}</p>
              <dl className="mt-8 space-y-5">
                {page.measures.map((m) => (
                  <div key={m.label} className="rounded-md border border-border bg-background p-4">
                    <dt className="font-display text-2xl">{m.value}</dt>
                    <dd className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      {m.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="border border-border bg-background px-5 py-8 sm:px-10 lg:col-span-8 rounded-[1.25rem]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Years
              </p>
              <p className="mt-3 mb-8 font-display text-2xl">{page.thesisTitle}</p>
              <EnquiryForm />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.registerTitle}</h2>
          <ul className="mt-10">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-3 border-t border-border py-6 last:border-b md:grid-cols-[7rem_1fr] md:items-baseline"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Kind {pad(i)}
                </p>
                <div>
                  <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <div className="border-b-[12px] border-l-[12px] border-burgundy py-12 pl-8 pr-4 md:py-16 md:pl-14">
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
