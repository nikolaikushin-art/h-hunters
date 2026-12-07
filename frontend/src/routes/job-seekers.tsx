import { FeatureSplitRows, PracticeLinkGrid, IndustryTalkForm, PortraitCardGrid, PromoSplitBand, SideBySideThumbs } from "@/components/site/institutional-panels";
import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/site/Layout";
import { LeadForm } from "@/components/site/LeadForm";
import { ButtonLink } from "@/components/site/ui";
import { studio } from "@/lib/studio";
import { photos } from "@/lib/photos";
import {
  VerticalTimeline,
  DisciplineGrid,
  SplitFeature,
} from "@/components/site/frameworks";
import { ExecutivePass } from "@/components/site/executive";
import { HumanSlot } from "@/components/site/human";
import {
  TwoColEditorial,
  InsightIndex,
  CaptionFigure,
} from "@/components/site/editorial";
import { FindingRows } from "@/components/site/institution";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/job-seekers")({
  component: Candidates,
  head: () => ({
    meta: [
      { title: "For Candidates | Careers in the Gulf | H-Hunters" },
      {
        name: "description",
        content:
          "Register with H-Hunters for confidential access to hospitality, private household, real estate and executive roles across the UAE, Saudi Arabia and Qatar.",
      },
      { property: "og:title", content: "For Candidates | H-Hunters" },
      {
        property: "og:description",
        content:
          "How representation works, what we ask of you, and the career services that get you shortlisted.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/job-seekers" },
      { property: "og:image", content: photos.recCandidateWalk },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.recCandidateWalk },
    ],
    links: [{ rel: "canonical", href: "/job-seekers" }],
  }),
});

const journey = [
  ["Register", "Submit your profile once. It is read by a consultant, not a parser."],
  ["Consultation", "A sector specialist calls you to understand direction, mobility and package."],
  ["Representation", "Your name is only released to a client with your explicit consent."],
  ["Interview", "Full briefing on the client, the panel, the culture and the likely questions."],
  ["Offer", "Honest guidance on package, counter-offers and resignation."],
  ["Relocation", "Visa, documentation and settling-in support through your first months."],
];

const reciprocal = {
  us: [
    "A consultant who has actually worked in your sector",
    "Access to mandates that are never advertised",
    "Candid feedback after every client interview",
    "A realistic market read on salary and mobility",
    "Absolute confidentiality — always",
  ],
  you: [
    "An accurate, current CV with verifiable dates",
    "Consent before we release your details",
    "Availability for scheduled interviews",
    "Transparency about other live processes",
    "Notice if your circumstances change",
  ],
};

const services = [
  {
    title: "CV & resume writing",
    price: "AED 310",
    body: "A professionally rewritten CV structured for ATS keyword parsing, with achievements quantified and your career narrative resolved.",
  },
  {
    title: "LinkedIn optimisation",
    price: "On request",
    body: "Headline, About and experience rewritten for recruiter search visibility, with a keyword strategy matched to your target market.",
  },
  {
    title: "Interview coaching",
    price: "On request",
    body: "A recorded mock competency interview, structured answer frameworks, salary negotiation practice and a written feedback report.",
  },
];

const sectors = [
  "Luxury hospitality",
  "Private households",
  "Real estate & brokerage",
  "Corporate & executive",
  "Culinary & F&B",
  "Wellness & leisure",
];

function Candidates() {
  return (
    <Layout>
      <PageHero
        eyebrow="For candidates"
        title="We represent people, not documents."
        intro="Register once and you will speak to a consultant who knows your sector, will tell you honestly where you stand in this market, and will never put your name forward without asking you first."
        image={photos.mmPplE}
        imageAlt="A candidate walking into a professional appointment"
        breadcrumbs={[{ label: "For Candidates" }]}
      />
      <PlatedSection className="border-b border-border" seed="job-seekers.tsx:0" variant={0}>
        <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
            {sectors.map((s) => (
              <li key={s}>— {s}</li>
            ))}
          </ul>
        </div>
      </PlatedSection>

      

      <FindingRows
        kicker="The candidate journey"
        title="Six stages, fully transparent."
        items={journey.map(([title, body]) => ({ title: title ?? "", body: body ?? "" }))}
      />

      {/* Reciprocal comparison */}
      <PlatedSection className="border-y border-border bg-secondary" seed="job-seekers.tsx:1" variant={1}>
        <div className="mx-auto grid max-w-[100rem] gap-px bg-border md:grid-cols-2">
          <div className="bg-secondary px-7 py-14 sm:px-12 rounded-[1.25rem]">
            <p className="font-label text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
              What you get from us
            </p>
            <ul className="mt-8 space-y-5">
              {reciprocal.us.map((i) => (
                <li key={i} className="border-b border-border pb-5 text-[0.95rem] leading-relaxed">
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-secondary px-7 py-14 sm:px-12 rounded-[1.25rem]">
            <p className="font-label text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              What we ask of you
            </p>
            <ul className="mt-8 space-y-5">
              {reciprocal.you.map((i) => (
                <li
                  key={i}
                  className="border-b border-border pb-5 text-[0.95rem] leading-relaxed text-muted-foreground"
                >
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PlatedSection>

      {/* Career services — editorial list */}
      <PlatedSection className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28" seed="job-seekers.tsx:2" variant={2}>
        <div className="max-w-3xl">
          <p className="eyebrow-gold">Career services</p>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            Make the shortlist before the interview
          </h2>
          <span className="rule-gold mt-6" aria-hidden />
        </div>
        <dl className="mt-12 border-t border-border">
          {services.map((s) => (
            <div
              key={s.title}
              className="grid gap-3 border-b border-border py-8 md:grid-cols-[18rem_1fr_9rem] md:items-baseline md:gap-10"
            >
              <dt className="font-display text-xl font-bold">{s.title}</dt>
              <dd className="leading-relaxed text-muted-foreground">{s.body}</dd>
              <dd className="font-display text-lg font-bold text-gold-deep md:text-right">
                {s.price}
              </dd>
            </div>
          ))}
        </dl>
      </PlatedSection>

      {/* Registration — image left, form right */}
      <SplitFeature
        eyebrow="How we represent you"
        title="Represented properly — never blasted to the market."
        body="Your CV is never sent anywhere without your consent. We put you forward for roles that genuinely fit your experience and ambition, brief you properly before every interview, and tell you the truth about where you stand."
        flip
        points={[
          "Confidential representation, with your permission each time",
          "Honest advice on fit, salary and realistic next moves",
          "Full interview preparation and employer insight",
          "A relationship that outlasts a single placement",
        ]}
        image={studio.recCandidate}
        imageAlt="Confident professional outside a modern office building"
      />

      <VerticalTimeline
        eyebrow="Your journey with us"
        title="From first conversation to first day."
        milestones={[
          { code: "01", title: "Register & meet", body: "A proper conversation about your experience, goals and non-negotiables." },
          { code: "02", title: "Market & match", body: "We match you to live and upcoming mandates that genuinely fit." },
          { code: "03", title: "Represent", body: "We present you to the employer with context a CV can never carry." },
          { code: "04", title: "Prepare & interview", body: "Briefings, practice and feedback at every stage of the process." },
          { code: "05", title: "Offer & negotiate", body: "Honest guidance on offer, package and counter-offer decisions." },
          { code: "06", title: "Onboard & stay in touch", body: "Support through your first months — and for the moves after this one." },
        ]}
      />

      <DisciplineGrid
        eyebrow="How we help you"
        title="What working with H-Hunters actually gives you."
        items={[
          { label: "Confidential search", body: "Explore the market discreetly while you are still employed." },
          { label: "Salary benchmarking", body: "Know what your experience is genuinely worth in this market." },
          { label: "CV & profile guidance", body: "Present your experience the way employers actually read it." },
          { label: "Interview coaching", body: "Walk in prepared for the people and the process you will face." },
          { label: "Career mapping", body: "A view of the moves that build the career you actually want." },
          { label: "Long-term partnership", body: "One relationship across the next several moves, not one deal." },
        ]}
      />

      <TwoColEditorial
        kicker="Our perspective"
        title="A confidential approach that spends none of your reputation."
        left="The people we want to speak to are usually performing, not applying. We approach as a named consultant, with a brief you can hear before you hear the employer — unless you have already consented."
        right="Registering is not a job board. It is a conversation about the work you will and will not do, the geographies you can actually move to, and the conversations we must never start."
        caption="For candidates · Discretion as an operating system"
      />

      <CaptionFigure
        image={photos.candidateProfessional}
        alt="A confidential approach that spends none of the candidate’s reputation"
        kicker="The conversation"
        caption="We would rather represent fewer people well than decorate a database. If we cannot see a market for you, we will say so."
        credit="Candidate practice"
      />

      <ExecutivePass id="job-seekers" includeOpen={false} />

      <section className="grid border-t border-border lg:grid-cols-2">
        <div className="relative min-h-[320px] lg:min-h-full">
          <img decoding="async"
            src={photos.interviewLaptop}
            alt="Candidate arriving to register a confidential profile"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="px-5 py-20 sm:px-12">
          <p className="eyebrow-gold">Register</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Submit your profile</h2>
          <span className="rule-gold mt-6" aria-hidden />
          <p className="mt-6 max-w-lg text-muted-foreground">
            Your details are held confidentially and are never shared with a client
            without your permission.
          </p>
          <div className="mt-8">
            <LeadForm
              withMessage={false}
              submitLabel="Register with H-Hunters"
              successMessage="Thank you — we will be in touch if your profile matches a live or upcoming mandate."
              fields={[
                { name: "firstName", label: "First name", required: true },
                { name: "lastName", label: "Last name", required: true },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "position", label: "Target position" },
                { name: "linkedin", label: "LinkedIn profile", type: "url" },
              ]}
            />
          </div>
          <div className="mt-8">
            <ButtonLink to="/contact" variant="outline">
              Speak to a consultant first
            </ButtonLink>
          </div>
        </div>
      </section>    <FeatureSplitRows eyebrow="Job Seekers" title="How we engage" items={[{ category: "01", title: "Scope", body: "Brief before approach.", image: "/images/photos/strategy-session.jpg", alt: "S", href: { label: "Contact", to: "/contact" } }, { category: "02", title: "Evidence", body: "Shortlist the room can fund.", image: "/images/photos/exec-team-meeting.jpg", alt: "E", href: { label: "Contact", to: "/contact" } }, { category: "03", title: "Handover", body: "Support that sticks.", image: "/images/photos/workshop-wall.jpg", alt: "H", href: { label: "Contact", to: "/contact" } }]} />
<PracticeLinkGrid title="Adjacent" items={[{ title: "Executive search", body: "Retained appointments.", href: { label: "Open", to: "/capabilities/executive-search" } }, { title: "HR advisory", body: "Structure that holds.", href: { label: "Open", to: "/hr-solutions" } }, { title: "Workforce planning", body: "Demand boards fund.", href: { label: "Open", to: "/capabilities/workforce-planning" } }]} />
    </Layout>
  );
}
