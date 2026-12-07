import { PhotoBleedBand, WorkAreaCards, FeatureSplitRows, PortraitCardGrid, TalentCommunityBand, ThinPromoSplit } from "@/components/site/institutional-panels";
import { createFileRoute } from "@tanstack/react-router";
import { OpeningSequence } from "@/components/site/opening-kit";
import { Layout } from "@/components/site/Layout";
import { TalentForm } from "@/components/site/TalentForm";
import { photos } from "@/lib/photos";
import { studio } from "@/lib/studio";
import {
  DossierPlate,
  HelpCascade,
  SignalStrip,
  ContrastPair,
  TypoRule,
  AskRegister,
} from "@/components/site/publication";
import { InkClose } from "@/components/site/institution";

export const Route = createFileRoute("/talent")({
  component: Talent,
  head: () => ({
    meta: [
      { title: "Talent registration | H-Hunters" },
      {
        name: "description",
        content:
          "Register your professional profile with H-Hunters. A consultant reads every submission. Your name is not released without your consent.",
      },
      { property: "og:title", content: "Talent registration | H-Hunters" },
      {
        property: "og:description",
        content: "Submit a confidential talent registration — CV, preferences and availability.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/talent" },
    ],
    links: [{ rel: "canonical", href: "/talent" }],
  }),
});

function Talent() {
  return (
    <Layout>
      <section className="surface-ink">
        <div className="mx-auto grid max-w-[100rem] lg:grid-cols-12">
          <div className="px-5 py-16 sm:py-24 lg:col-span-6">
            <p className="eyebrow-invert">Talent register</p>
            <h1 className="mt-5 font-display text-4xl leading-[1.04] text-ink-foreground sm:text-6xl">
              Register your profile.
            </h1>
            <span className="rule-gold mt-8" aria-hidden />
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-muted">
              A confidential registration. Complete every section that applies. A consultant
              reads the file — not a parser. Your name is not released without your consent.
            </p>
          </div>
          <figure className="relative min-h-[22rem] lg:col-span-6">
            <img loading="lazy" decoding="async"
              src={photos.mmPplF}
              alt="A candidate arriving for a confidential conversation"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
        </div>
      </section>
      <OpeningSequence />


      

      

      <HelpCascade
        kicker="What we look for"
        title="The file is judged on evidence, not formatting."
        feature={{
          image: photos.mmIntB,
          alt: "A consultant reading a profile before a client conversation",
          title: "A consultant, not a parser",
          body: "Dates, tenure and the work you actually did. We would rather a complete, honest file than a designed CV that cannot survive a reference.",
          href: { label: "Candidate journey", to: "/job-seekers" },
        }}
        chapters={[
          {
            image: photos.mmK1,
            alt: "A professional arriving for a confidential meeting",
            title: "Consent before release",
            body: "Your name is only put forward for a mandate you have heard and accepted.",
          },
          {
            image: photos.mmC1,
            alt: "A quiet room for a confidential briefing",
            title: "A realistic market read",
            body: "Salary, mobility and the seats that actually exist — not a motivational slide.",
          },
        ]}
      />

      <ContrastPair
        left={{
          kicker: "What you give us",
          title: "An accurate, current file.",
          body: "We cannot represent a story we cannot verify. The registration is the first evidence.",
          items: [
            "A CV with verifiable dates and employers",
            "The geographies you can actually move to",
            "Openness about the other processes you are in",
          ],
        }}
        right={{
          kicker: "What we give you",
          title: "A relationship that outlasts one role.",
          body: "If we cannot see a market, we will say so. If we can, we will not spend your reputation on a scatter.",
          items: [
            "A specialist who has worked in your market",
            "First sight of mandates that are never advertised",
            "A candid debrief after each client interview",
          ],
        }}
      />

      <section className="bg-secondary">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:py-20">
          <p className="eyebrow-gold">The file</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">Complete every section that applies.</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            The form is long because the brief is specific. Empty fields are read as unknown, not optional.
          </p>
          <div className="mt-12">
            <TalentForm />
          </div>
        </div>
      </section>

      <AskRegister
        title="Before you submit."
        items={[
          {
            q: "Will my employer be contacted?",
            a: "Never without your written consent. Off-list referencing is discussed with you first, and only after you are in a live process.",
          },
          {
            q: "Do I need to be in the UAE already?",
            a: "No. We register professionals internationally and mobilise into the GCC when a mandate and visa posture allow it.",
          },
          {
            q: "What if you have nothing for me today?",
            a: "The file stays confidential. We will not invent a process to keep you warm. When a genuine mandate appears, a consultant calls.",
          },
        ]}
      />

      <TypoRule
        invert
        kicker="The standard"
        statement="We would rather represent fewer people well than decorate a database."
        attrib="H-Hunters · Talent register"
      />

      <InkClose
        title="Prefer a conversation first?"
        body="If the form is the wrong door, speak to a consultant. The same confidentiality applies."
        primary={{ label: "Speak to a consultant", to: "/contact" }}
        secondary={{ label: "Candidate practice", to: "/job-seekers" }}
      />
    <PhotoBleedBand eyebrow="Next" title="Talent" body="Named consultant." primary={{ label: "Contact", to: "/contact" }} image="/images/photos/civic-building.jpg" imageAlt="Talent" />
<WorkAreaCards items={[{ label: "Search", href: { label: "Search", to: "/capabilities/executive-search" } }, { label: "HR", href: { label: "HR", to: "/hr-solutions" } }, { label: "Real estate", href: { label: "RE", to: "/real-estate" } }, { label: "Domestic", href: { label: "Domestic", to: "/domestic-staffing" } }]} />
    </Layout>
  );
}
