import { KitMark } from "@/components/site/editorial-kit";
import { SideBySideThumbs, PromoSplitBand } from "@/components/site/institutional-panels";
import { OpeningSequence } from "@/components/site/opening-kit";

import { FeaturedInsightsBanner } from "@/components/site/institution";
import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { LeadForm } from "@/components/site/LeadForm";
import { ButtonLink } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import {
  DisciplineGrid,
  ComparisonLedger,
  SplitFeature,
} from "@/components/site/frameworks";
import { ExecutivePass } from "@/components/site/executive";
import { HumanSlot } from "@/components/site/human";
import {
  PerspectiveSplit,
  InsightIndex,
  CaptionFigure,
} from "@/components/site/editorial";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/employers")({
  component: Employers,
  head: () => ({
    meta: [
      { title: "For Employers | Retained & Contingent Hiring | H-Hunters" },
      {
        name: "description",
        content:
          "Engagement models, mandate timelines and hiring guarantees for employers across the UAE, Saudi Arabia and Qatar — briefed and delivered by H-Hunters consultants.",
      },
      { property: "og:title", content: "For Employers | H-Hunters" },
      {
        property: "og:description",
        content:
          "Retained search, exclusive assignment, contingent hiring and project mobilisation — with weekly reporting and a 12-month replacement warranty.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/employers" },
      { property: "og:image", content: photos.execMeetingRoom2 },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.execMeetingRoom2 },
    ],
    links: [{ rel: "canonical", href: "/employers" }],
  }),
});

const models = [
  {
    n: "01",
    name: "Retained search",
    for: "Board, C-suite and business-critical appointments",
    body: "A committed, exclusive mandate with a named partner, structured market mapping and a documented assessment report on every finalist.",
  },
  {
    n: "02",
    name: "Exclusive assignment",
    for: "Senior specialists and heads of function",
    body: "Full search discipline at a contingent commercial structure, in exchange for exclusivity and an agreed decision timetable.",
  },
  {
    n: "03",
    name: "Contingent recruitment",
    for: "Mid-level and volume-adjacent hiring",
    body: "Fee on placement only. Best suited to roles with an active talent pool where speed of introduction is the deciding factor.",
  },
  {
    n: "04",
    name: "Project mobilisation",
    for: "Pre-openings, new entities and scale-ups",
    body: "A dedicated delivery pod recruiting an entire team to a fixed schedule, including onboarding waves, visas and documentation.",
  },
  {
    n: "05",
    name: "Contract & interim",
    for: "Cover, surge capacity and transformation programmes",
    body: "Payrolled and sponsored by us, deployed with you — with full WPS, visa and end-of-service compliance handled in the background.",
  },
];

const timeline = [
  ["Day 0", "Intake meeting", "Role, culture, remuneration band, decision-makers and timetable agreed in writing."],
  ["Day 1–3", "Market map delivered", "A written view of where the talent sits, what it costs and how mobile it is."],
  ["Day 4–10", "Approach & screen", "Direct headhunting, competency interviews and technical validation."],
  ["Day 10–14", "Shortlist presented", "3–5 evaluated candidates with candid consultant commentary and evidence."],
  ["Day 14–21", "Client interviews", "Scheduling, briefing, feedback capture and candidate management throughout."],
  ["Post-offer", "Offer to onboarding", "Counter-offer handling, references, visa processing and structured aftercare."],
];

const commitments = [
  ["24h", "Written response to every brief"],
  ["3–5", "Evaluated candidates per shortlist"],
  ["12", "Month replacement warranty"],
  ["100%", "Referenced before introduction"],
];

function Employers() {
  return (
    <Layout>
      {/* Split-screen hero */}
      <section className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-20 sm:px-10 lg:py-32">
          <p className="eyebrow-gold">For employers</p>
          <h1 className="mt-6 max-w-xl text-4xl font-bold leading-[1.05] sm:text-6xl">
            Hire once.
            <span className="block text-muted-foreground">Hire correctly.</span>
          </h1>
          <span className="rule-gold mt-7" aria-hidden />
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Every mandate we accept begins with a written brief and ends with a
            documented placement. Between those two points sits a search process you can
            audit at any moment.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink to="/talent">Brief a vacancy</ButtonLink>
            <ButtonLink to="/services" variant="outline">
              Recruitment services
            </ButtonLink>
          </div>
        </div>
        <div className="relative min-h-[340px] lg:min-h-full">
          <img loading="lazy" decoding="async"
            src={photos.mmK2}
            alt="Executive hiring panel reviewing a shortlist"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </section>
      <OpeningSequence />


      

      {/* Commitments strip */}
      <PlatedSection className="border-y border-border bg-secondary" seed="employers.tsx:0" variant={0}>
        <dl className="mx-auto grid max-w-[100rem] grid-cols-2 gap-px bg-border sm:grid-cols-4">
          {commitments.map(([v, l]) => (
            <div key={l} className="bg-secondary px-6 py-10 rounded-[1.25rem]">
              <dt className="font-display text-4xl font-bold">{v}</dt>
              <dd className="mt-3 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
                {l}
              </dd>
            </div>
          ))}
        </dl>
      </PlatedSection>

      {/* Engagement models — numbered editorial index, no cards */}
      <PlatedSection className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28" seed="employers.tsx:1" variant={1}>
        <div className="grid gap-10 lg:grid-cols-[22rem_1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow-gold">Engagement models</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Five ways to engage us
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-muted-foreground">
              The commercial structure follows the difficulty of the hire — not the other
              way around. We will tell you which model your role actually needs.
            </p>
          </div>
          <ol className="border-t border-border">
            {models.map((m) => (
              <li
                key={m.n}
                className="group grid gap-4 border-b border-border py-8 sm:grid-cols-[4rem_1fr] sm:gap-8"
              >
                <span className="font-display text-2xl font-bold text-muted-foreground/50">
                  {m.n}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">{m.name}</h3>
                  <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-gold-deep">
                    {m.for}
                  </p>
                  <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                    {m.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </PlatedSection>

      {/* Mandate timeline */}
      <PlatedSection className="surface-ink-gradient border-y border-border" seed="employers.tsx:2" variant={2}>
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
          <p className="eyebrow-invert">A typical mandate</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-ink-foreground sm:text-4xl">
            What the first three weeks look like
          </h2>
          <span className="rule-gold mt-6" aria-hidden />
          <ol className="mt-14">
            {timeline.map(([when, title, body], i) => (
              <li
                key={title}
                className="grid gap-3 border-t border-ink-muted/25 py-7 last:border-b sm:grid-cols-[7rem_16rem_1fr] sm:items-baseline"
              >
                <p className="font-label text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold">
                  {when}
                </p>
                <h3 className="font-display text-lg font-bold text-ink-foreground">
                  <span className="mr-3 font-display text-sm text-gold"><KitMark /></span>
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </PlatedSection>

      {/* Statement */}
      <PlatedSection className="mx-auto max-w-4xl px-5 py-20 text-center sm:py-28" seed="employers.tsx:3" variant={3}>
        <p className="font-display text-2xl font-semibold leading-snug sm:text-4xl">
          “If we cannot present a credible shortlist, we will tell you why — and what would
          have to change in the brief, the package or the timetable to make it possible.”
        </p>
        <span className="rule-gold mx-auto mt-8" aria-hidden />
        <p className="mt-6 text-sm uppercase tracking-[0.2em] text-muted-foreground">
          H-Hunters engagement principle
        </p>
      </PlatedSection>

      {/* Brief form */}
      <DisciplineGrid
        eyebrow="Ways we help you hire"
        title="One partner across every hiring model."
        body="From a single confidential leadership appointment to a full mobilisation, the same accountable team runs it — matched to the shape of your need."
        items={[
          { label: "Executive search", body: "Retained, mapped, confidential search for board and C-suite roles." },
          { label: "Permanent recruitment", body: "Evidence-based shortlists for business-critical permanent hires." },
          { label: "Contract & temporary", body: "Compliant, sponsored capacity for projects and peak demand." },
          { label: "Managed recruitment / RPO", body: "An embedded hiring function under your brand and SLAs." },
          { label: "Volume & campaign hiring", body: "Structured, high-throughput hiring for openings and scale-ups." },
          { label: "Talent advisory", body: "Success profiles, benchmarking and market intelligence before you hire." },
        ]}
      />

      <ComparisonLedger
        eyebrow="Two ways to fill a seat"
        title="A briefed search beats a posted advert."
        left={{
          heading: "Posting and hoping",
          points: [
            "Reaches only candidates actively looking today",
            "A flood of unscreened applications to sift alone",
            "No market intelligence on who else is out there",
            "The best passive candidates never see it",
          ],
        }}
        right={{
          heading: "Briefing H-Hunters",
          points: [
            "The relevant market mapped, active and passive",
            "A short, assessed list against your success profile",
            "One accountable consultant from brief to onboarding",
            "A written guarantee standing behind the placement",
          ],
        }}
      />

      <SplitFeature
        eyebrow="How we partner"
        title="A single accountable partner, not a vendor queue."
        body="You brief one consultant who owns the mandate end to end — the market work, the shortlist, the offer and the first months. No handoffs, no competing desks working the same seat."
        image={photos.mmPplB}
        imageAlt="Client and consultant in a briefing meeting"
      />

      <PerspectiveSplit
        kicker="How we help employers"
        title="Brief one partner. Get a decision you can defend."
        body="You are not buying activity. You are buying a named consultant who will write the brief, cover the market that actually exists, and stay on the file after signature."
        help={[
          { n: "01", title: "The brief is the intervention", body: "Most failed hires were decided in the first meeting. We fix the success profile before we touch the market." },
          { n: "02", title: "The model is chosen, not stretched", body: "Retained, permanent, volume, RPO or interim — according to the seat, not according to a rate card." },
          { n: "03", title: "Evidence before chemistry", body: "Scorecards, off-list references, a shortlist that is an argument." },
          { n: "04", title: "Landing through day 100", body: "The appointment is the start of the work. We stay on the file." },
        ]}
      />

      <CaptionFigure
        image={photos.mmExecE}
        alt="A hiring cause that was visible in week one"
        kicker="The first meeting"
        caption="Tell us the role, the cost of being wrong, and who can close. We will tell you the model — and whether we should decline."
        credit="For employers"
      />

      <ExecutivePass id="employers" includeOpen={false} />

      <section className="border-t border-border bg-secondary">
        <div className="mx-auto grid max-w-[100rem] gap-12 px-5 md:px-8 lg:px-10 py-20 lg:grid-cols-[1fr_1.1fr] sm:py-14 sm:py-16">
          <div>
            <p className="eyebrow-gold">Brief a vacancy</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              One form. One consultant. One call back.
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
              Tell us the role and a consultant will contact you to arrange the intake
              meeting. You will receive a market read on salary and availability at no
              cost and with no obligation.
            </p>
            <img decoding="async"
              src={photos.interviewHandshakeDesk}
              alt="Consultants preparing a client intake meeting in Dubai"
              loading="lazy"
              className="mt-10 hidden h-64 w-full object-cover lg:block"
            />
          </div>
          <LeadForm
            submitLabel="Submit vacancy"
            successMessage="Thank you — a consultant will contact you within one business day to arrange the intake meeting."
            fields={[
              { name: "firstName", label: "First name", required: true },
              { name: "lastName", label: "Last name", required: true },
              { name: "email", label: "Work email", type: "email", required: true },
              { name: "phone", label: "Phone", type: "tel" },
              { name: "company", label: "Company", required: true },
              { name: "role", label: "Role to fill" },
            ]}
          />
        </div>
      </section>          <FeaturedInsightsBanner />
    <SideBySideThumbs items={[{ title: "Employers", body: "Retained mandates", image: "/images/photos/strategy-session.jpg", alt: "E", href: { label: "Employers", to: "/employers" } }, { title: "Candidates", body: "Confidential paths", image: "/images/photos/exec-team-meeting.jpg", alt: "C", href: { label: "Job seekers", to: "/job-seekers" } }]} />
<PromoSplitBand eyebrow="Practice" title="Employers" body="Scoped for durable outcomes." primary={{ label: "Discuss", to: "/contact" }} secondary={{ label: "Services", to: "/services" }} tone="secondary" />
    </Layout>
  );
}
