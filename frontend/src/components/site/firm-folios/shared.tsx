import { chipsFor } from "@/lib/page-copy";
import { useRouterState } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { OpeningSequence } from "@/components/site/opening-kit";
import { LeadForm } from "../LeadForm";
import type { FirmBriefingData, FirmKind } from "@/lib/firm-pages";

export const SHELL = "mx-auto max-w-[100rem] px-5";

export const enquiryFields = [
  { name: "name", label: "Name", required: true },
  { name: "organisation", label: "Organisation" },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "telephone", label: "Telephone", type: "tel" },
  { name: "subject", label: "Subject", required: true },
];

export function EnquiryForm({
  submitLabel = "Send the note",
  fields = enquiryFields,
  subject = "H-Hunters website enquiry",
  successMessage = "Received. A consultant will answer within one business day.",
  withMessage = true,
}: {
  submitLabel?: string;
  fields?: { name: string; label: string; type?: string; required?: boolean }[];
  subject?: string;
  successMessage?: string;
  withMessage?: boolean;
}) {
  return (
    <LeadForm
      submitLabel={submitLabel}
      successMessage={successMessage}
      fields={fields}
      subject={subject}
      withMessage={withMessage}
    />
  );
}

export function FolioCrumbs({ kind, title }: { kind: FirmKind; title: string }) {
  return (
    <nav className="mb-10 flex flex-wrap items-center gap-x-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
      <Link to="/" className="hover:text-foreground">
        Home
      </Link>
      <span aria-hidden>/</span>
      <Link to={kind === "about" ? "/about" : "/contact"} className="hover:text-foreground">
        {kind === "about" ? "About" : "Contact"}
      </Link>
      <span aria-hidden>/</span>
      <span className="text-foreground">{title}</span>
    </nav>
  );
}

export function FolioCrumbsInvert({ kind, title }: { kind: FirmKind; title: string }) {
  return (
    <nav className="mb-10 flex flex-wrap items-center gap-x-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
      <Link to="/" className="hover:text-white">
        Home
      </Link>
      <span aria-hidden>/</span>
      <Link to={kind === "about" ? "/about" : "/contact"} className="hover:text-white">
        {kind === "about" ? "About" : "Contact"}
      </Link>
      <span aria-hidden>/</span>
      <span className="text-white">{title}</span>
    </nav>
  );
}

export function pad(i: number) {
  return String(i + 1).padStart(2, "0");
}

/**
 * Full-bleed institutional header image with editorial overlay.
 * Used to give every About/Contact folio a proper header photograph
 * while preserving each page's unique eyebrow / title / standfirst.
 */
export function FolioImageHero({
  page,
  kind,
  tone = "ink",
}: {
  page: FirmBriefingData;
  kind: FirmKind;
  tone?: "ink" | "burgundy";
}) {
  const here = useRouterState({ select: (st) => st.location.pathname });
  return (
    <>
      <section className="relative min-h-[62vh] overflow-hidden sm:min-h-[68vh]">
        <img
          loading="lazy"
          decoding="async"
          src={page.image}
          alt={page.imageAlt}
          className="no-reveal absolute inset-0 h-full w-full object-cover"
        />
        <div
          className={`absolute inset-0 ${
            tone === "burgundy"
              ? "bg-gradient-to-r from-burgundy via-burgundy/88 to-burgundy/45"
              : "bg-gradient-to-r from-ink via-ink/88 to-ink/45"
          }`}
          aria-hidden
        />
        <div
          className={`${SHELL} relative flex min-h-[62vh] flex-col justify-end py-16 sm:min-h-[68vh] sm:py-20`}
        >
          <FolioCrumbsInvert kind={kind} title={page.label} />
          <p className="eyebrow-invert">{page.eyebrow}</p>
          <h1 className="mt-6 max-w-4xl font-display text-4xl leading-[1.04] text-white sm:text-6xl">
            {page.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/75">{page.standfirst}</p>
          <ul className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3" aria-label="At a glance">
            {chipsFor(here).map(([a, b]) => (
              <li key={a} className="rounded-[1.25rem] border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-md">
                <p className="font-display text-xl leading-none text-white">{a}</p>
                <p className="mt-1.5 text-[0.8rem] leading-snug text-white/75">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <OpeningSequence />
    </>
  );
}

export function CloseInk({ page }: { page: FirmBriefingData }) {
  return (
    <section className="surface-ink">
      <div
        className={`${SHELL} grid gap-8 py-20 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-end`}
      >
        <div>
          <p className="eyebrow-invert">{page.closeTitle}</p>
          <p className="mt-5 max-w-xl text-base leading-8 text-ink-muted">{page.closeBody}</p>
        </div>
        <div className="md:text-right">
          <Link
            to={page.closeTo}
            {...(page.closeParams ? { params: page.closeParams } : {})}
            className="inline-flex border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:border-white rounded-full"
          >
            {page.closeCta}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CloseRule({ page }: { page: FirmBriefingData }) {
  return (
    <section className="bg-background">
      <div className={`${SHELL} py-16`}>
        <div className="flex flex-col gap-8 rounded-[1.75rem] border border-border bg-card p-8 shadow-sm sm:p-12 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex rounded-full bg-burgundy px-4 py-2 font-label text-[0.62rem] font-bold uppercase tracking-[0.16em] text-burgundy-foreground">Next step</span>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl">{page.closeTitle}</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">{page.closeBody}</p>
          </div>
          <Link
            to={page.closeTo}
            {...(page.closeParams ? { params: page.closeParams } : {})}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-burgundy px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy-foreground transition-colors hover:bg-burgundy-light"
          >
            {page.closeCta} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
