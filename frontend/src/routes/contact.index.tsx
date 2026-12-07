import { PhotoBleedBand, BrandNarrativeCta, MediaTitleGrid, PortraitCardGrid, StatementBlock, WorkAreaCards } from "@/components/site/institutional-panels";
import { createFileRoute, Link } from "@tanstack/react-router";
import { OpeningSequence } from "@/components/site/opening-kit";
import { FaqSection } from "@/components/site/modules";
import { Layout } from "@/components/site/Layout";
import { EnquiryForm } from "@/components/site/firm-folios/shared";
import { photos } from "@/lib/photos";
import { contactCategories, contactPages, isBriefing } from "@/lib/firm-pages";

export const Route = createFileRoute("/contact/")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact H-Hunters | Institutional Correspondence" },
      {
        name: "description",
        content:
          "Write to the correct H-Hunters desk. A named consultant answers within one business day — Dubai clock, London beside it.",
      },
      { property: "og:title", content: "Contact H-Hunters" },
      {
        property: "og:description",
        content:
          "Four correspondence columns: connect, offices, start a conversation, client and candidate support.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { property: "og:image", content: photos.civicBuilding },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

const briefings = contactPages.filter(isBriefing);

function Contact() {
  return (
    <Layout>
      <section className="surface-ink relative overflow-hidden">
        <img loading="lazy" decoding="async"
          src={photos.dubaiDistrict}
          alt="Dubai's international business district — where the correspondence desk sits"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/85 to-ink" aria-hidden />
        <div className="relative mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 md:py-22">
          <p className="eyebrow-invert">Correspondence</p>
          <h1 className="font-display mt-5 max-w-[14ch] text-5xl text-white sm:text-7xl">
            A desk, not a mailbox.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-white/68">
            Every note is assigned to a consultant. Choose the column that matches the work — or
            write below and we will route it. Reply within one business day. Dubai holds the clock.
          </p>
        </div>
        <div className="relative border-t border-white/10">
          <div className="mx-auto grid max-w-[100rem] gap-0 px-5 md:px-8 lg:px-10 md:grid-cols-4">
            {contactCategories.map((cat) => {
              const items = briefings.filter((p) => p.category === cat.id);
              return (
                <article
                  key={cat.id}
                  className="border-white/10 py-10 md:border-l md:px-6 md:first:border-l-0"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy-bright">
                    {cat.numeral}
                  </p>
                  <h2 className="mt-3 font-display text-2xl text-white">{cat.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-white/58">{cat.blurb}</p>
                  <ol className="mt-6 space-y-2">
                    {items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to="/contact/$slug"
                          params={{ slug: item.slug }}
                          className="text-sm text-white/80 hover:text-white"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ol>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <OpeningSequence />


      {/* Enquiry form — placed at the very top so every CTA lands on a form */}
      <section id="enquire" className="surface-ink scroll-mt-28">
        <div className="mx-auto grid max-w-[100rem] gap-0 px-5 md:px-8 lg:px-10 py-16 md:grid-cols-12">
          <div className="border border-white/15 p-8 md:col-span-5 rounded-[1.25rem]">
            <p className="eyebrow-invert">Principal desk</p>
            <h2 className="mt-4 font-display text-3xl text-white">
              Write here if you do not want to choose.
            </h2>
            <dl className="mt-10 space-y-6">
              {[
                ["Office", "Port Saeed, Dubai"],
                ["Second clock", "London — GMT / BST"],
                ["Hours", "Sun–Thu, 09:00–18:00 GST"],
                ["Reply", "Within one business day"],
                ["Telephone", "+971 4 582 0202"],
                ["Email", "info@h-hunters.com"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 text-sm">
                  <dt className="uppercase tracking-[0.16em] text-white/40">{k}</dt>
                  <dd className="text-white/78">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="bg-background p-8 text-foreground md:col-span-7 rounded-[1.25rem]">
            <p className="eyebrow">Start here</p>
            <h2 className="mt-3 font-display text-2xl">A note, assigned to a person.</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              This is not an autoresponder. Mark a message private and a partner reads it.
            </p>
            <div className="mt-8">
              <EnquiryForm submitLabel="Send the note" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative min-h-[48vh] overflow-hidden">
        <img loading="lazy" decoding="async"
          src={photos.civicBuilding}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto flex min-h-[48vh] max-w-[100rem] items-end px-5 md:px-8 lg:px-10 py-16">
          <div className="max-w-lg">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy-bright">
              Protocol
            </p>
            <h2 className="mt-4 font-display text-3xl text-white">
              Name the decision. We will name the owner.
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70">
              A useful first sentence contains the fact that decides the conversation: the role, the
              household, the system that failed, or the city the work must sit in.
            </p>
          </div>
        </div>
      </section>

      <FaqSection />
    <PhotoBleedBand eyebrow="Next" title="Contact" body="Named accountability. A considered response." primary={{ label: "Contact", to: "/contact" }} image="/images/photos/civic-building.jpg" imageAlt="Contact" />
<BrandNarrativeCta />
    </Layout>
  );
}
