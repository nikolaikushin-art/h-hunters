import { FeatureSplitRows, BrandNarrativeCta } from "@/components/site/institutional-panels";

import { createFileRoute } from "@tanstack/react-router";
import { OpeningSequence } from "@/components/site/opening-kit";
import { Layout } from "@/components/site/Layout";
import { studio } from "@/lib/studio";
import { photos } from "@/lib/photos";
import { ExecutivePass } from "@/components/site/executive";
import {
  InsightIndex,
  RelatedLedger,
  PullStatement,
} from "@/components/site/editorial";
import { ValueFlow, DarkFindings, InkClose } from "@/components/site/institution";
import { DossierPlate, TwinLedgers, CaseCompare, TypoRule } from "@/components/site/publication";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/brand-development")({
  component: BrandDevelopment,
  head: () => ({
    meta: [
      { title: "Brand Development & Identity | H-Hunters Dubai" },
      {
        name: "description",
        content:
          "Brand architecture, verbal and visual identity systems, naming workshops and bilingual EN/AR rollout for UAE and GCC businesses and employer brands.",
      },
      { property: "og:title", content: "Brand Development | H-Hunters" },
      {
        property: "og:description",
        content:
          "Positioning, identity systems and bilingual rollout built from evidence, not mood boards.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.printBranding },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.printBranding },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/brand-development" }],
  }),
});

function BrandDevelopment() {
  return (
    <Layout>
      {/* Full-bleed image hero, atelier style */}
      <section className="relative h-[62vh] min-h-[440px] w-full overflow-hidden">
        <img loading="lazy" decoding="async"
          src={studio.brandMaterials}
          alt="Brand materials prepared for a leadership workshop"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-16">
          <p className="eyebrow-invert">Brand Development</p>
          <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.03] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.55)] sm:text-6xl">
            A brand your market repeats correctly, in two languages.
          </h1>
          <span className="rule-gold mt-7" aria-hidden />
        </div>
      </section>
      <OpeningSequence />


      

      <ValueFlow
        kicker="Brand architecture"
        title="How the master brand relates to what it sits above."
        steps={[
          { tag: "01", title: "Master brand", body: "The single name and mark that carries corporate credibility and trust." },
          { tag: "02", title: "Divisions", body: "Sub-brands endorsed by the master brand — distinct positioning, shared visual DNA." },
          { tag: "03", title: "Product / service lines", body: "Named offers described in plain language, never competing with the master brand for attention." },
          { tag: "04", title: "Employer brand", body: "A parallel expression aimed at candidates, built from the same proof points as the commercial brand." },
        ]}
      />

      <TwinLedgers
        kicker="Identity systems"
        title="The words and the mark, specified together."
        left={{
          kicker: "Verbal identity",
          title: "The words",
          items: [
            "Positioning statement — one sentence, evidence-backed",
            "Value proposition per audience segment",
            "Tone-of-voice principles with do/don't examples",
            "Messaging hierarchy: headline, support, proof",
            "Bilingual copy rules for EN and MSA/Gulf Arabic",
          ],
        }}
        right={{
          kicker: "Visual identity",
          title: "The system",
          items: [
            "Logo suite including RTL-safe lock-ups for Arabic",
            "Typography scale for Latin and Arabic type pairing",
            "Colour tokens with accessible contrast ratios",
            "Photographic and iconographic direction",
            "Layout grid rules for print, digital and signage",
          ],
        }}
      />

      {/* Naming & positioning workshop process — numbered rail */}
      <PlatedSection className="border-y border-border bg-secondary" seed="brand-development.tsx:0" variant={0}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="eyebrow-gold">Naming & positioning workshop</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">A structured half-day, not a brainstorm.</h2>
          <span className="rule-gold mt-6" aria-hidden />
          <ol className="relative mt-14 space-y-10 border-l border-border pl-8">
            {[
              { t: "Evidence brief", b: "Customer, employee and competitor research shared in advance so the room starts from fact." },
              { t: "Territory mapping", b: "Positioning territories plotted against competitors on two axes chosen for the category." },
              { t: "Name generation & screening", b: "Candidate names checked for trademark conflict, domain availability and Arabic pronunciation/meaning." },
              { t: "Positioning statement draft", b: "One sentence stress-tested against three audience objections in the room." },
              { t: "Sign-off route", b: "Agreed decision-maker and timeline for final approval — no anonymous committee vote." },
            ].map((s, i) => (
              <li key={s.t} className="relative">
                <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center border border-border bg-background font-display text-xs font-bold rounded-full">
                  {i + 1}
                </span>
                <h3 className="font-semibold">{s.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </PlatedSection>

      {/* Brand asset deliverables checklist */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
          <img decoding="async"
            src={studio.reListing}
            alt="Visual identity assets shown across screen sizes"
            loading="lazy"
            className="h-full max-h-[440px] w-full object-cover"
          />
          <div>
            <p className="eyebrow-gold">Deliverables checklist</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">What's handed over.</h2>
            <span className="rule-gold mt-6" aria-hidden />
            <ul className="mt-8 space-y-3 text-sm">
              {[
                "Brand strategy document (positioning, audiences, proof)",
                "Logo suite: primary, secondary, monogram, EN + AR lock-ups",
                "Brand guidelines PDF and editable template pack",
                "Presentation, proposal and social templates",
                "Employer brand toolkit (EVP, careers copy, recruiter brief)",
                "Sequenced launch plan with internal and external owners",
              ].map((d) => (
                <li key={d} className="flex gap-3 border-b border-border pb-3 last:border-0">
                  <span className="font-display text-gold-deep">–</span>
                  <span className="text-muted-foreground">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <DarkFindings
        kicker="Rollout timeline"
        title="A typical eight-week rebrand rollout."
        items={[
          { title: "Weeks 1–2 · Internal briefing", body: "Leadership and staff briefed before any external signal changes." },
          { title: "Weeks 3–4 · Digital assets", body: "Website, email signatures, social profiles and job ads updated." },
          { title: "Weeks 5–6 · Physical assets", body: "Signage, stationery, uniforms and vehicle livery replaced in sequence." },
          { title: "Weeks 7–8 · Public launch", body: "Press note, partner notification and campaign go live together." },
        ]}
      />

      {/* Brand-audit criteria table */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-16 sm:py-20" seed="brand-development.tsx:1" variant={1}>
        <p className="eyebrow-gold">Brand-audit criteria</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">What we score before recommending change.</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-[0.16em] text-muted-foreground">
                <th className="py-3 pr-4">Criterion</th>
                <th className="py-3 pr-4">Evidence source</th>
                <th className="py-3">Typical finding</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Recognition", "Unprompted awareness survey", "Recognised by name, not by what it does"],
                ["Differentiation", "Competitor messaging comparison", "Value proposition overlaps 3+ competitors"],
                ["Consistency", "Cross-channel asset audit", "Logo and colour vary between website and signage"],
                ["Relevance", "Customer interview themes", "Positioning describes the business, not the buyer's problem"],
                ["Bilingual parity", "EN/AR asset comparison", "Arabic treated as translation, not equal expression"],
              ].map((r) => (
                <tr key={r[0]} className="border-b border-border">
                  <td className="py-4 pr-4 font-semibold">{r[0]}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{r[1]}</td>
                  <td className="py-4 text-muted-foreground">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PlatedSection>

      <CaseCompare
        kicker="Before / after"
        title="Two anonymised repositioning outcomes."
        cases={[
          {
            place: "Real estate brokerage, Dubai",
            before: "Generic “trusted partner” positioning shared with a dozen competitors on the same street.",
            after: "Positioned narrowly around off-plan investor advisory, with a named methodology candidates and clients could repeat unprompted.",
          },
          {
            place: "F&B group, Abu Dhabi",
            before: "Five outlet brands with inconsistent identity, confusing suppliers and recruitment agencies alike.",
            after: "Endorsed-brand architecture under one master identity, cutting onboarding materials and design spend by roughly a third.",
          },
        ]}
      />

      {/* Bilingual EN/AR considerations */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-16 sm:py-20" seed="brand-development.tsx:2" variant={2}>
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow-gold">Bilingual EN/AR considerations</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Arabic is designed, not translated.</h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Most rebrands treat Arabic as an afterthought bolted onto a finished English
              system. We design both simultaneously: type pairing chosen for legibility at
              small sizes, RTL layout rules tested on real signage and job adverts, and tone
              of voice localised rather than word-for-word translated.
            </p>
          </div>
          <ul className="space-y-4 text-sm">
            {[
              "Naming checked for meaning and pronunciation in Gulf Arabic dialects",
              "Logo lock-ups built for both LTR and RTL contexts from day one",
              "Type pairing tested for legibility at signage and mobile sizes",
              "Tone of voice localised, not machine-translated, for job ads and social",
              "Legal review of trade name registration with DED/relevant free zone",
            ].map((d) => (
              <li key={d} className="flex gap-3 border-b border-border pb-4 last:border-0">
                <span className="font-display text-gold-deep">–</span>
                <span className="text-muted-foreground">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </PlatedSection>

      {/* Bespoke closing: quote + link band, dark */}
      <PullStatement
        text="If it only lives in a launch film, it is not a brand. It is an event."
        attrib="H-Hunters · Brand discipline"
      />
      <ExecutivePass id="brand-development" />

      <TypoRule
        invert
        kicker="The test"
        statement="Brand is what your market repeats when you are not in the room — in whichever language they say it."
        attrib="H-Hunters · Brand discipline"
      />
      <InkClose
        title="Start with an audit, not a mood board."
        body="We score recognition, differentiation, consistency, relevance and bilingual parity before recommending change."
        primary={{ label: "Start a brand audit", to: "/contact" }}
        secondary={{ label: "Employer branding", to: "/capabilities/employer-branding" }}
      />
    <FeatureSplitRows eyebrow="Brand Development" title="How we engage" items={[{ category: "01", title: "Brief", body: "Scope before approach.", image: "/images/photos/strategy-session.jpg", alt: "Brief", href: { label: "Contact", to: "/contact" } }, { category: "02", title: "Evidence", body: "Shortlist the room can fund.", image: "/images/photos/exec-team-meeting.jpg", alt: "Evidence", href: { label: "Contact", to: "/contact" } }, { category: "03", title: "Handover", body: "Support that sticks.", image: "/images/photos/workshop-wall.jpg", alt: "Handover", href: { label: "Contact", to: "/contact" } }]} />
<BrandNarrativeCta />
    </Layout>
  );
}
