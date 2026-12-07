import { TaggedInsightRow, IndustryTalkForm } from "@/components/site/institutional-panels";

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { ExecutivePass } from "@/components/site/executive";
import {
  InsightIndex,
  RelatedLedger,
  PullStatement,
} from "@/components/site/editorial";
import { FindingRows, DarkFindings, InkClose } from "@/components/site/institution";
import { SignalStrip, DossierPlate } from "@/components/site/publication";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/training-programs")({
  component: TrainingPrograms,
  head: () => ({
    meta: [
      { title: "Corporate Training Program Design | H-Hunters" },
      {
        name: "description",
        content:
          "Curriculum design across leadership, service, sales, compliance and technical pathways, with LMS delivery, certification and KPI measurement for UAE employers.",
      },
      { property: "og:title", content: "Training Programs | H-Hunters" },
      {
        property: "og:description",
        content:
          "A standing corporate training program — curriculum, facilitators, assessment and governance — not a one-off course.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.trainingSeminar },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.trainingSeminar },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/training-programs" }],
  }),
});

const pathways = {
  leadership: {
    label: "Leadership",
    modules: ["Delegation and accountability", "Difficult conversations", "Performance coaching", "Commercial decision-making"],
    duration: "12 weeks, first-line to director",
  },
  service: {
    label: "Service",
    modules: ["Guest experience standards", "Complaint recovery protocol", "Brand-voice consistency", "Mystery-shop calibration"],
    duration: "6 weeks, front-of-house teams",
  },
  sales: {
    label: "Sales",
    modules: ["Consultative selling", "Objection handling", "Pipeline discipline", "Negotiation using live scenarios"],
    duration: "8 weeks, revenue-facing roles",
  },
  compliance: {
    label: "Compliance",
    modules: ["UAE labour law essentials", "Disciplinary process & documentation", "Interviewing for line managers", "Data protection basics"],
    duration: "4 weeks, all people managers",
  },
  technical: {
    label: "Technical",
    modules: ["Role-specific SME-designed modules", "On-the-job competency checklists", "Certification exam prep", "Refresher cadence"],
    duration: "Variable, built per role family",
  },
} as const;

type PathwayKey = keyof typeof pathways;

function TrainingPrograms() {
  const [active, setActive] = useState<PathwayKey>("leadership");
  const p = pathways[active];

  return (
    <Layout>
      <PageHero
        eyebrow="Training Programs"
        title="Build the training program, not another one-off course."
        intro="Curriculum, facilitators, assessment and certification designed around your competency framework, so capability develops continuously rather than being bought in each time a gap appears."
        image={photos.trainingSeminar}
        imageAlt="Facilitated training program session with a working cohort"
        breadcrumbs={[{ label: "Training Programs" }]}
        actions={<ButtonLink to="/contact" invert>Design a training program</ButtonLink>}
      />
      

      {/* Curriculum pathway tabs — interactive */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-16 sm:py-20" seed="training-programs.tsx:0" variant={0}>
        <p className="eyebrow-gold">Curriculum pathways</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Five role-family pathways.</h2>
        <span className="rule-gold mt-6" aria-hidden />
        <div className="mt-10 flex flex-wrap gap-2">
          {(Object.keys(pathways) as PathwayKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setActive(k)}
              className={`px-5 py-2.5 text-sm font-medium tracking-wide transition-colors ${
                active === k
                  ? "bg-foreground text-background"
                  : "border border-border text-foreground hover:border-foreground"
              } rounded-full`}
            >
              {pathways[k].label}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-10 border border-border p-8 lg:grid-cols-[1fr_1fr] rounded-[1.25rem]">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{p.duration}</p>
            <h3 className="mt-2 text-2xl font-bold">{p.label} pathway modules</h3>
          </div>
          <ul className="space-y-3 text-sm">
            {p.modules.map((m) => (
              <li key={m} className="flex gap-3 border-b border-border pb-3 last:border-0">
                <span className="font-display text-gold-deep">–</span>
                <span className="text-muted-foreground">{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </PlatedSection>

      <FindingRows
        kicker="Learner journey"
        title="From induction to certified practitioner."
        items={[
          { title: "Day 1 — Induction", body: "Role expectations and the training program pathway introduced before the first module." },
          { title: "Weeks 1–4 — Foundation", body: "Core competencies taught and observed on the job, against the same rubric used later." },
          { title: "Weeks 5–8 — Applied practice", body: "Live scenarios, coaching and peer review — not a classroom recreation of the work." },
          { title: "Week 9 — Assessment", body: "Written and practical assessment against the standard. Pass marks are published." },
          { title: "Week 10+ — Certification & refresh", body: "Certificate issued; the refresher cycle is scheduled, not left to goodwill." },
        ]}
      />

      {/* Facilitator standards */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <img decoding="async"
            src={photos.classroomTutor}
            alt="Facilitator coaching a learner one to one"
            loading="lazy"
            className="h-full max-h-[420px] w-full object-cover"
          />
          <div>
            <p className="eyebrow-gold">Facilitator standards</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Who is allowed to teach the standard.</h2>
            <span className="rule-gold mt-6" aria-hidden />
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li>Minimum three years operating experience in the subject area</li>
              <li>Certified against our train-the-trainer methodology before delivering solo</li>
              <li>Co-delivers with a lead facilitator for the first two cohorts</li>
              <li>Observed and re-certified annually against a facilitation rubric</li>
            </ul>
          </div>
        </div>
      </section>

      <FindingRows
        grid
        kicker="Assessment & certification"
        title="Three tiers of certification."
        items={[
          { title: "Foundation", body: "Written knowledge check, pass mark 80%, retake available once." },
          { title: "Practitioner", body: "Observed on-the-job assessment against a scored competency checklist." },
          { title: "Master / Facilitator", body: "Co-delivery assessment plus a portfolio of coached learner outcomes." },
        ]}
      />

      <DarkFindings
        kicker="LMS & blended delivery"
        title="How the three formats fit together."
        items={[
          { title: "In-person workshops", body: "Facilitated sessions capped at 12–16 participants for genuine practice time." },
          { title: "On-the-job coaching", body: "Shift-side observation scored against the same rubric used in certification." },
          { title: "LMS modules", body: "Self-paced refreshers, video walkthroughs and quizzes tracked per learner." },
        ]}
      />

      {/* Program governance board */}
      <PlatedSection className="border-y border-border bg-secondary" seed="training-programs.tsx:1" variant={1}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="eyebrow-gold">Program governance</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Who owns the training program once it's live.</h2>
          <span className="rule-gold mt-6" aria-hidden />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  <th className="py-3 pr-4">Role</th>
                  <th className="py-3 pr-4">Meets</th>
                  <th className="py-3">Responsible for</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Program sponsor (exec)", "Quarterly", "Budget, strategic alignment to business priorities"],
                  ["Program manager", "Monthly", "Curriculum currency, facilitator roster, LMS data"],
                  ["Department champions", "Monthly", "Nominating learners, feeding back real scenarios"],
                  ["Facilitator panel", "Termly", "Content quality review and rubric calibration"],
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
        </div>
      </PlatedSection>

      <SignalStrip
        invert
        kicker="Measurement — training tied to business KPIs, not attendance"
        items={[
          { value: "5", label: "Curriculum pathways" },
          { value: "3", label: "Certification tiers" },
          { value: "90 d", label: "Post-training KPI check" },
          { value: "Annual", label: "Facilitator re-certification" },
        ]}
      />

      {/* Bespoke closing */}
      <PullStatement
        text="A classroom is where a management act becomes visible. It is not the act."
        attrib="H-Hunters · Program standard"
      />
      <ExecutivePass id="training-programs" />

      <InkClose
        title="Share your role families. We will return a training program structure."
        body="A standing training program is a governance problem before it is a content problem. We start with who owns it."
        primary={{ label: "Request a training needs analysis", to: "/contact" }}
        secondary={{ label: "Hire talent", to: "/employers" }}
      />
    <TaggedInsightRow title="Briefings" items={[{ tag: "Talent", title: "Shortlists boards trust", excerpt: "Scorecards that survive.", image: "/images/photos/strategy-session.jpg", alt: "T", href: { label: "Open", to: "/services" } }, { tag: "Process", title: "Systems that hold", excerpt: "After handover.", image: "/images/photos/workshop-wall.jpg", alt: "P", href: { label: "Open", to: "/hr-solutions" } }, { tag: "Markets", title: "GCC appointments", excerpt: "Roles that moved a P&L.", image: "/images/photos/civic-building.jpg", alt: "M", href: { label: "Open", to: "/sectors" } }]} />
<IndustryTalkForm title="Discuss Training Programs" />
    </Layout>
  );
}
