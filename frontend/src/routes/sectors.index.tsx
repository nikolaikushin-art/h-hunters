import { KitMark } from "@/components/site/editorial-kit";
import { PortraitCardGrid, CareerStoryBand } from "@/components/site/institutional-panels";
import { OpeningSequence } from "@/components/site/opening-kit";

import { createFileRoute, Link } from "@tanstack/react-router";
import { SectorLandscape } from "@/components/site/editorials";
import { Layout } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { getSectorMagazine } from "@/lib/sector-dossiers";
import { sectorCategories, sectors, featuredSectorSlug, getSector, sectorsIn } from "@/lib/sectors";
import {
  DossierPlate,
  HelpCascade,
  SignalStrip,
  BriefingRails,
  TypoRule,
} from "@/components/site/publication";
import { InkClose } from "@/components/site/institution";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/sectors/")({
  component: SectorsIndex,
  head: () => ({
    meta: [
      { title: "Sectors | Industry intelligence | H-Hunters" },
      {
        name: "description",
        content:
          "H-Hunters sector intelligence across the built environment, financial and professional services, consumer, technology and industry, and essential services — dedicated pages for each industry, not a list of job titles.",
      },
      { property: "og:title", content: "Sectors | H-Hunters" },
      {
        property: "og:description",
        content: "Four industry categories. Twenty-four dedicated sector briefings.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/sectors" }],
  }),
});

function SectorsIndex() {
  const featured = getSector(featuredSectorSlug)!;
  return (
    <Layout>
      <section className="surface-ink">
        <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
          <div className="px-5 py-16 sm:py-24 lg:col-span-7">
            <p className="eyebrow-invert">A primary practice</p>
            <h1 className="mt-5 font-display text-4xl leading-[1.02] text-ink-foreground sm:text-6xl lg:text-7xl">
              Sectors.
            </h1>
            <span className="rule-gold mt-8" aria-hidden />
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-muted">
              Industry verticals, written as intelligence. Four categories, twenty-four
              dedicated pages — each with its own argument, not a renamed template.
              Domestic is geography. Real Estate is a practice. Recruitment is a
              method. Sectors is the industry itself.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink to="/sectors/$slug" params={{ slug: featured.slug }} invert>
                Featured: {featured.label}
              </ButtonLink>
              <ButtonLink to="/contact" variant="outline" invert>
                Brief a sector team
              </ButtonLink>
            </div>
          </div>
          <div className="relative min-h-[22rem] lg:col-span-5">
            <img loading="lazy" decoding="async" src={photos.mmCityB} alt="An aerial view of a working city" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </section>
      <OpeningSequence />


      <PlatedSection className="border-b border-border bg-background" seed="sectors.index.tsx:0" variant={0}>
        <div className="mx-auto grid max-w-[88rem] md:grid-cols-2 lg:grid-cols-4">
          {sectorCategories.map((cat, i) => (
            <div
              key={cat.id}
              className={`px-5 py-14 sm:px-8 ${i > 0 ? "lg:border-l lg:border-border" : ""} ${
                i > 0 ? "border-t border-border lg:border-t-0" : ""
              }`}
            >
              <p className="font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-burgundy">
                {cat.numeral}
              </p>
              <h2 className="mt-4 font-display text-2xl leading-tight">{cat.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{cat.blurb}</p>
              <span className="mt-6 block h-px w-full bg-border" aria-hidden />
              <ul className="mt-4">
                {sectorsIn(cat.id).map((s) => (
                  <li key={s.slug} className="border-b border-border/70 last:border-b-0">
                    <Link
                      to="/sectors/$slug"
                      params={{ slug: s.slug }}
                      className="group flex items-baseline justify-between gap-3 py-2.5"
                    >
                      <span className="text-[0.86rem] font-medium leading-snug group-hover:text-burgundy">{s.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </PlatedSection>

      

      

      <HelpCascade
        kicker="How sector intelligence is used"
        title="Industry first. Job titles second."
        feature={{
          image: photos.dubaiSkylineWide,
          alt: "A working city seen from above",
          title: "The industry as the brief",
          body: "A sector page is a reading of how the work is organised — value chain, regulation, talent scarcity — not a renamed list of vacancies.",
          href: { label: "Brief a sector team", to: "/contact" },
        }}
        chapters={[
          {
            image: photos.mmStratC,
            alt: "Consultants working a sector argument",
            title: "Capability, not catalogue",
            body: "Each briefing names the seats that actually move the P&L in that industry.",
          },
          {
            image: photos.mmPplA,
            alt: "A search conversation inside a sector",
            title: "Search that can survive the floor",
            body: "We hire into the operating reality of the sector, not a generic competency model.",
          },
        ]}
      />

      <SectorLandscape
        eyebrow="The sector lens"
        title="Every sector we serve is shaped by three forces."
        body="We read each market through the same disciplined lens — demand, scarcity and regulation — before a single name goes on a shortlist."
        forces={[
          {
            axis: "Market forces",
            level: "high",
            headline: "Capital is moving faster than capability.",
            signals: [
              "Giga-projects and diversification reshaping demand",
              "Consolidation compressing management layers",
              "New entrants importing global operating models",
            ],
          },
          {
            axis: "Talent scarcity",
            level: "high",
            headline: "The senior bench is thinner than the org chart admits.",
            signals: [
              "Business-critical roles with no ready successor",
              "Leaders retained by equity, not advertised",
              "Specialist skills mapped, not searched",
            ],
          },
          {
            axis: "Regulatory pressure",
            level: "mid",
            headline: "Compliance is now an operating constraint, not a footnote.",
            signals: [
              "Emiratisation and WPS reshaping payroll",
              "Free-zone versus mainland structuring",
              "Visa and mobility governance across the GCC",
            ],
          },
        ]}
      />

      <BriefingRails
        kicker="On the desk this quarter"
        title="Four briefings leadership is opening."
        items={sectors.slice(0, 4).map((s) => ({
          rail: s.label,
          title: s.label,
          body: getSectorMagazine(s.slug)?.title ?? s.desc,
          image: s.image,
          alt: s.alt,
        }))}
      />

      <TypoRule
        kicker="The distinction"
        statement="Domestic is geography. Real Estate is a practice. Recruitment is a method. Sectors is the industry itself."
        attrib="H-Hunters · Sector intelligence"
      />

      <PlatedSection className="border-t border-border bg-background" seed="sectors.index.tsx:1" variant={1}>
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-16 sm:py-20">
          <p className="eyebrow-gold">All briefings</p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl">The complete sector register</h2>
          <ol className="mt-10 divide-y divide-border border-y border-border">
            {sectors.map((s, i) => (
              <li key={s.slug}>
                <Link
                  to="/sectors/$slug"
                  params={{ slug: s.slug }}
                  className="group grid gap-2 py-5 sm:grid-cols-[4.5rem_1fr_auto] sm:items-baseline"
                >
                  <span className="font-display text-sm text-burgundy"><KitMark /></span>
                  <span>
                    <span className="font-display text-lg group-hover:text-burgundy">{s.label}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{s.desc}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </PlatedSection>

      <InkClose
        title="Need a briefing written for a live mandate?"
        body="The register is the map. A sector team will tell you which seats are actually scarce — and which can be trained."
        primary={{ label: "Brief a sector team", to: "/contact" }}
        secondary={{ label: "Featured briefing", to: "/sectors/$slug", params: { slug: featured.slug } }}
      />
    <PortraitCardGrid items={[{ category: "Practice", title: "Executive search", image: "/images/photos/exec-team-meeting.jpg", alt: "S", href: { label: "Open", to: "/capabilities/executive-search" } }, { category: "Practice", title: "HR advisory", image: "/images/photos/strategy-session.jpg", alt: "H", href: { label: "Open", to: "/hr-solutions" } }, { category: "Practice", title: "Real estate", image: "/images/photos/re-team-sofa.jpg", alt: "RE", href: { label: "Open", to: "/real-estate" } }]} />
<CareerStoryBand title="Sectors.Index" />
    </Layout>
  );
}
