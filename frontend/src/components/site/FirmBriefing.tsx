import { KitMark } from "@/components/site/editorial-kit";
import { Link } from "@tanstack/react-router";
import { Layout, PageHero } from "./Layout";
import { ButtonLink } from "./ui";
import { LeadForm } from "./LeadForm";
import { BurgundyCTA } from "./firm-chrome";
import {
  firmCategory,
  relatedFirmPages,
  type FirmBriefingData,
  type FirmKind,
} from "@/lib/firm-pages";

/**
 * One institutional composition for every About and Contact briefing.
 * Same section sequence, same length, same typographic system.
 * Copy, photography and the enquiry desk change; the architecture does not.
 */
export function FirmBriefing({ kind, page }: { kind: FirmKind; page: FirmBriefingData }) {
  const cat = firmCategory(kind, page.category);
  const related = relatedFirmPages(kind, page.slug, 3);
  const base = kind === "about" ? "/about" : "/contact";
  const crumbLabel = kind === "about" ? "About" : "Contact";

  return (
    <Layout>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.standfirst}
        image={page.image}
        imageAlt={page.imageAlt}
        size="large"
        breadcrumbs={[
          { label: crumbLabel, to: base },
          {
            label: cat?.title ?? crumbLabel,
            ...(cat?.to ? { to: cat.to } : {}),
            ...(cat?.params ? { params: cat.params } : {}),
          },
          { label: page.label },
        ]}
        actions={
          <>
            <ButtonLink
              to={page.closeTo}
              {...(page.closeParams ? { params: page.closeParams } : {})}
              invert
            >
              {page.closeCta}
            </ButtonLink>
            {kind === "contact" ? (
              <ButtonLink to="/contact" variant="outline" invert>
                Correspondence
              </ButtonLink>
            ) : (
              <ButtonLink to="/contact" variant="outline" invert>
                Write to the firm
              </ButtonLink>
            )}
          </>
        }
      />

      <section className="surface-ink">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
          <p className="eyebrow-invert">{page.thesisKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.08] text-ink-foreground sm:text-5xl">
            {page.thesisTitle}
          </h2>
          <span className="rule-gold mt-7" aria-hidden />
          <div className="mt-12 grid gap-12 border-t border-ink-muted/25 pt-12 lg:grid-cols-2">
            <p className="text-lg leading-relaxed text-ink-muted">{page.thesisLeft}</p>
            <p className="text-lg leading-relaxed text-ink-muted">{page.thesisRight}</p>
          </div>
        </div>
      </section>

      <section className="bg-burgundy text-burgundy-foreground">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
          <p className="font-label text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-white/70">
            {page.registerKicker}
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-5xl">{page.registerTitle}</h2>
          <ol className="mt-12">
            {page.register.map((item, i) => (
              <li
                key={item.title}
                className="grid gap-4 border-t border-white/20 py-8 last:border-b sm:grid-cols-[4.5rem_18rem_1fr] sm:items-baseline"
              >
                <span className="font-display text-xl text-white/55">
                  <KitMark />
                </span>
                <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-white/75">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="surface-ink">
        <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
          <figure className="relative min-h-[22rem] lg:col-span-6 lg:min-h-[32rem]">
            <img loading="lazy" decoding="async"
              src={page.plateImage}
              alt={page.plateAlt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
          <div className="flex flex-col justify-center px-5 py-16 sm:px-12 sm:py-20 lg:col-span-6">
            <p className="eyebrow-invert">{page.plateKicker}</p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-ink-foreground sm:text-4xl">
              {page.plateTitle}
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-base leading-relaxed text-ink-muted">{page.plateBody}</p>
          </div>
        </div>
      </section>

      <section className="bg-burgundy text-burgundy-foreground">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
          <p className="font-label text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-white/70">
            {page.measuresKicker}
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl sm:text-4xl">{page.measuresTitle}</h2>
          <dl className="mt-12 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {page.measures.map((m) => (
              <div key={m.label} className="bg-burgundy px-6 py-10 rounded-[1.25rem]">
                <dt className="font-display text-3xl leading-none">{m.value}</dt>
                <dd className="mt-3 text-[0.62rem] uppercase tracking-[0.24em] text-white/60">
                  {m.label}
                </dd>
                <p className="mt-4 text-sm leading-relaxed text-white/75">{m.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="surface-ink">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
          <p className="eyebrow-invert">{page.essayKicker}</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-[1.08] text-ink-foreground sm:text-5xl">
            {page.essayTitle}
          </h2>
          <span className="rule-gold mt-7" aria-hidden />
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-muted">{page.essayBody}</p>
          <ol className="mt-12">
            {page.essayPoints.map((pt, i) => (
              <li
                key={pt}
                className="grid gap-4 border-t border-ink-muted/25 py-6 last:border-b sm:grid-cols-[4.5rem_1fr] sm:items-baseline"
              >
                <span className="font-display text-lg text-burgundy-bright">
                  <KitMark />
                </span>
                <p className="text-base leading-relaxed text-ink-foreground/90">{pt}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-burgundy text-burgundy-foreground">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-24">
          <p className="font-label text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-white/70">
            Adjacent in this register
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">Continue in the same category</h2>
          <ol className="mt-12 divide-y divide-white/20 border-y border-white/20">
            {related.map((item, i) => (
              <li key={item.slug}>
                <Link
                  to={`${base}/$slug`}
                  params={{ slug: item.slug }}
                  resetScroll
                  className="group grid grid-cols-[3rem_1fr] gap-6 py-7 sm:grid-cols-[4rem_14rem_1fr]"
                >
                  <span className="font-display text-sm text-white/55">
                    <KitMark />
                  </span>
                  <p className="text-[0.62rem] uppercase tracking-[0.22em] text-white/55">
                    {item.label}
                  </p>
                  <div>
                    <h3 className="font-display text-lg font-semibold transition-colors group-hover:text-white/80">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{item.desc}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="surface-ink">
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow-invert">
                {page.form ? "Correspondence desk" : "Write to the house"}
              </p>
              <h2 className="mt-4 font-display text-3xl text-ink-foreground sm:text-4xl">
                {page.form
                  ? "A note, assigned to a person."
                  : "The same desk. A different first sentence."}
              </h2>
              <span className="rule-gold mt-6" aria-hidden />
              <p className="mt-6 text-base leading-relaxed text-ink-muted">
                {page.form
                  ? "Name, organisation, the fact that decides the conversation. A consultant answers within one business day. This is not an autoresponder."
                  : "About pages end on the same correspondence band as Contact — so the house is always reachable, and the length of the briefing never collapses into a slogan."}
              </p>
            </div>
            <div className="border border-ink-muted/25 bg-ink px-6 py-8 sm:px-10 sm:py-10 lg:col-span-7 rounded-[1.25rem]">
              {page.form ? (
                <LeadForm
                  submitLabel="Send the note"
                  successMessage="Received. A consultant will answer within one business day."
                  fields={[
                    { name: "name", label: "Name", required: true },
                    { name: "organisation", label: "Organisation" },
                    { name: "email", label: "Email", type: "email", required: true },
                    { name: "telephone", label: "Telephone", type: "tel" },
                    { name: "subject", label: "Subject", required: true },
                  ]}
                />
              ) : (
                <ul className="space-y-0">
                  {[
                    {
                      label: "General enquiries",
                      to: "/contact",
                      body: "The principal desk. We will route the note.",
                    },
                    {
                      label: "Hire talent",
                      to: "/contact/$slug",
                      params: { slug: "hire-talent" },
                      body: "A vacancy, written as a brief.",
                    },
                    {
                      label: "Submit a CV",
                      to: "/contact/$slug",
                      params: { slug: "submit-a-cv" },
                      body: "Confidential registration for the market.",
                    },
                  ].map((item) => (
                    <li key={item.label} className="border-b border-ink-muted/25 last:border-b-0">
                      <Link
                        to={item.to}
                        {...(item.params ? { params: item.params } : {})}
                        resetScroll
                        className="group flex items-baseline justify-between gap-4 py-5"
                      >
                        <span>
                          <span className="block font-display text-xl text-ink-foreground transition-colors group-hover:text-burgundy-bright">
                            {item.label}
                          </span>
                          <span className="mt-2 block text-sm text-ink-muted">{item.body}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      <BurgundyCTA
        title={page.closeTitle}
        body={page.closeBody}
        primaryTo={page.closeTo}
        {...(page.closeParams ? { primaryParams: page.closeParams } : {})}
        primaryLabel={page.closeCta}
      />
    </Layout>
  );
}
