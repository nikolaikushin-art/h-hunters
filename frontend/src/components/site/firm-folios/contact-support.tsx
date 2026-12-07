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

const supportFields = [
  { name: "file", label: "File reference", required: true },
  { name: "name", label: "Name", required: true },
  { name: "organisation", label: "Organisation" },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "subject", label: "Subject", required: true },
];

const cvFields = [
  { name: "name", label: "Full name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "telephone", label: "Telephone", type: "tel" },
  { name: "role", label: "Current role / title", required: true },
  { name: "location", label: "Location & mobility", required: true },
  { name: "cv", label: "CV upload (PDF preferred)", type: "file", required: true },
];

const diaryFields = [
  { name: "name", label: "Name", required: true },
  { name: "organisation", label: "Organisation" },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "slot", label: "Preferred slot" },
  { name: "subject", label: "Subject", required: true },
];

/** Confidential PROTOCOL — lock header, rule register, vault form, paper close. */
export function CandidateEnquiriesFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.registerTitle}</h2>
          <ol className="mt-10">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-3 border-t border-border py-6 last:border-b md:grid-cols-[7rem_1fr] md:items-baseline"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Lock {pad(i)}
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

      {page.form ? (
        <section className="bg-background">
          <div className={`${SHELL} pb-16 sm:pb-24`}>
            <div className="border-2 border-foreground p-3 sm:p-4">
              <div className="border border-foreground px-5 py-8 sm:px-10 sm:py-12 rounded-[1.25rem]">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                    Sealed correspondence
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Vault
                  </p>
                </div>
                <p className="mb-8 max-w-xl text-sm leading-7 text-muted-foreground">
                  {page.plateBody}
                </p>
                <EnquiryForm submitLabel="Send under lock" />
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} border-t border-border py-16 sm:py-20`}>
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

/** After MACHINERY — machine thesis, aftercare steps, file-first form, ink close. */
export function ClientSupportFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <div className="grid gap-0 border border-foreground md:grid-cols-2">
            <div className="border-b border-foreground px-6 py-10 md:border-b-0 md:border-r">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                {page.thesisKicker}
              </p>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl">{page.thesisTitle}</h2>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">{page.thesisLeft}</p>
            </div>
            <div className="px-6 py-10">
              <p className="text-sm leading-7 text-foreground">{page.thesisRight}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} pb-16`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.registerTitle}</h2>
          <ol className="mt-10">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-3 border-t border-border py-6 last:border-b md:grid-cols-[5rem_14rem_1fr] md:items-baseline"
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
          <div className={`${SHELL} pb-16 sm:pb-24`}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              File first
            </p>
            <h2 className="mt-3 font-display text-3xl">{page.plateTitle}</h2>
            <p className="mt-4 mb-8 max-w-xl text-sm leading-7 text-muted-foreground">
              {page.plateBody}
            </p>
            <EnquiryForm submitLabel="Find the file" fields={supportFields} />
          </div>
        </section>
      ) : null}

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

/** Submit CV — candidate registration: why, who, requirements, process, privacy, upload. */
export function SubmitCvFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="bg-background">
        <div className={`${SHELL} grid gap-12 py-16 md:grid-cols-2 md:py-20`}>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              Why submit your CV
            </p>
            <h2 className="mt-4 font-display text-3xl">{page.thesisTitle}</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">{page.thesisLeft}</p>
          </div>
          <aside className="border-l-4 border-burgundy pl-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              Who should submit
            </p>
            <p className="mt-4 text-sm leading-8 text-muted-foreground">{page.thesisRight}</p>
          </aside>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} pb-16`}>
          <p className="eyebrow">{page.registerKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.registerTitle}</h2>
          <ol className="mt-10 border-t-2 border-foreground">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-4 border-b border-border py-7 md:grid-cols-[4rem_14rem_minmax(0,1fr)] md:items-baseline"
              >
                <span className="font-display text-lg text-burgundy">{pad(i)}</span>
                <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-burgundy text-burgundy-foreground">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">
            CV submission process
          </p>
          <h2 className="mt-4 font-display text-3xl">What happens after you send</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-2">
            {page.essayPoints.map((step, i) => (
              <li key={step} className="border-t border-white/20 pt-6">
                <p className="font-display text-2xl text-white/50">{pad(i)}</p>
                <p className="mt-3 text-sm leading-7 text-white/80">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="surface-ink">
        <div
          className={`${SHELL} grid gap-10 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:py-20`}
        >
          <div>
            <p className="eyebrow-invert">{page.essayKicker}</p>
            <h2 className="mt-4 font-display text-3xl text-ink-foreground">{page.essayTitle}</h2>
          </div>
          <p className="text-base leading-8 text-ink-muted">{page.essayBody}</p>
        </div>
      </section>

      <section className="bg-background">
        <div className={`${SHELL} py-16`}>
          <p className="eyebrow">{page.measuresKicker}</p>
          <h2 className="mt-3 font-display text-3xl">{page.measuresTitle}</h2>
          <dl className="mt-10 grid gap-px bg-foreground sm:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m) => (
              <div key={m.label} className="bg-background px-6 py-8 rounded-[1.25rem]">
                <dt className="font-display text-2xl">{m.value}</dt>
                <dd className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-burgundy">
                  {m.label}
                </dd>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{m.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {page.form ? (
        <section className="bg-background">
          <div className={`${SHELL} grid gap-12 pb-16 md:grid-cols-12 md:pb-24`}>
            <div className="md:col-span-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                Upload your CV
              </p>
              <h2 className="mt-4 font-display text-3xl">{page.plateTitle}</h2>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">{page.plateBody}</p>
              <p className="mt-6 text-xs leading-6 text-muted-foreground">
                Your email client will open with the details below. Attach your CV file before
                sending. We read every registration within one business day.
              </p>
            </div>
            <div className="md:col-span-7">
              <EnquiryForm
                submitLabel="Submit CV confidentially"
                subject="H-Hunters — CV registration"
                successMessage="Thank you. Attach your CV in the email that opens. A consultant will review your file within one business day."
                fields={cvFields}
                withMessage
              />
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

/** Meeting PROTOCOL — diary slots, booking form, meeting-type register, burgundy close. */
export function RequestConsultationFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="bg-secondary">
        <div className={`${SHELL} py-16 sm:py-20`}>
          <div className="bg-background px-5 py-12 sm:px-10 sm:py-16 rounded-[1.25rem]">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b-2 border-foreground pb-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em]">
                {page.eyebrow}
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                Diary
              </p>
            </div>
            <p className="mt-10 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              {page.measuresKicker}
            </p>
            <dl className="mt-6">
              {page.measures.map((m) => (
                <div
                  key={m.label}
                  className="grid gap-2 border-t border-dashed border-foreground/30 py-4 last:border-b md:grid-cols-[7rem_10rem_1fr] md:items-baseline"
                >
                  <dt className="font-display text-xl">{m.value}</dt>
                  <dd className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                    {m.label}
                  </dd>
                  <p className="text-sm leading-6 text-muted-foreground">{m.note}</p>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {page.form ? (
        <section className="bg-background">
          <div className={`${SHELL} py-16 sm:py-20`}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              Diary booking
            </p>
            <h2 className="mt-3 font-display text-3xl">{page.plateTitle}</h2>
            <p className="mt-4 mb-8 max-w-xl text-sm leading-7 text-muted-foreground">
              {page.plateBody}
            </p>
            <EnquiryForm submitLabel="Request the hour" fields={diaryFields} />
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
                className="grid gap-3 border-t border-border py-6 last:border-b md:grid-cols-[8rem_1fr] md:items-baseline"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Meeting {pad(i)}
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

      <section className="bg-burgundy text-burgundy-foreground">
        <div
          className={`${SHELL} grid gap-10 py-16 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-end md:py-20`}
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">
              After the hour
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">{page.closeBody}</p>
          </div>
          <div className="md:text-right">
            <CloseTo
              page={page}
              className="inline-flex bg-background px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy rounded-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}

/** Question LEDGER — Q/A numerals, exception form, thesis, paper close. */
export function FaqFolio({ page }: { page: FirmBriefingData }) {
  return (
    <>
      <FolioImageHero page={page} kind="contact" />

      <section className="bg-background">
        <div className={`${SHELL} py-16 sm:py-24`}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
            {page.registerKicker}
          </p>
          <h2 className="mt-3 font-display text-3xl">{page.registerTitle}</h2>
          <ol className="mt-12">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-6 border-t border-foreground py-10 last:border-b md:grid-cols-[6rem_1fr] md:items-start"
              >
                <p className="font-display text-4xl leading-none text-burgundy">Q{pad(i)}</p>
                <div>
                  <h3 className="font-display text-2xl leading-snug">{item.title}</h3>
                  <p className="mt-4 text-base leading-8 text-muted-foreground">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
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

      {page.form ? (
        <section className="bg-background">
          <div className={`${SHELL} pb-16 sm:pb-24`}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              The question that did not fit
            </p>
            <h2 className="mt-3 font-display text-3xl">{page.plateTitle}</h2>
            <p className="mt-4 mb-8 max-w-xl text-sm leading-7 text-muted-foreground">
              {page.plateBody}
            </p>
            <EnquiryForm submitLabel="Ask the exception" />
          </div>
        </section>
      ) : null}

      <section className="bg-background">
        <div className={`${SHELL} border-t border-border py-16 sm:py-20`}>
          <h2 className="font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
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
