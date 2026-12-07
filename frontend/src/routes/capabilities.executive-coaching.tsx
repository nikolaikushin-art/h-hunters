import { KitMark } from "@/components/site/editorial-kit";
import { CareerStoryBand, PracticeLinkGrid } from "@/components/site/institutional-panels";

import { createFileRoute, Link } from "@tanstack/react-router";
import { photos } from "@/lib/photos";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { ExecutivePass } from "@/components/site/executive";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/executive-coaching")({
  head: () => ({
    meta: [
      { title: "Executive Coaching | H-Hunters" },
      {
        name: "description",
        content:
          "Confidential one-to-one coaching for CEOs, founders and executives in transition — six-to-twelve session engagements with contracted goals and absolute confidentiality.",
      },
      { property: "og:title", content: "Executive Coaching | H-Hunters" },
      { property: "og:description", content: "A confidential thinking space for leaders with nowhere else to take it." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.coachingOneToOne },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.coachingOneToOne },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/executive-coaching" }],
  }),
  component: Page,
});

const roster = [
  { name: "Coach A", credential: "ICF Master Certified Coach, ex-CEO hospitality", instrument: "Hogan HPI/HDS", sector: "Hospitality, family business" },
  { name: "Coach B", credential: "Chartered occupational psychologist", instrument: "360 feedback design, DiSC", sector: "Financial services, professional services" },
  { name: "Coach C", credential: "EMCC Senior Practitioner, ex-COO logistics", instrument: "Hogan MVPI, stakeholder mapping", sector: "Logistics, industrials" },
  { name: "Coach D", credential: "ICF PCC, organisational transition specialist", instrument: "DiSC, transition-100-day frameworks", sector: "Retail, technology" },
];

const arc = ["Chemistry", "Contracting", "360 / diagnostic", "Sessions (6–12)", "Sponsor review"];

function Page() {
  return (
    <Layout>
      <PageHero
        eyebrow="Leadership & L&D — Executive Coaching"
        title="A confidential thinking space for the people with nowhere to take it."
        intro="The more senior the role, the less honest feedback reaches it. Our coaching restores a space where a leader can think aloud without managing the audience — structured, contracted and entirely confidential."
        image={photos.coachingOneToOne}
        imageAlt="Confidential one-to-one executive coaching session"
        breadcrumbs={[{ label: "Capabilities", to: "/consultancy" }, { label: "Executive Coaching" }]}
        actions={<ButtonLink to="/contact" invert>Arrange a confidential chemistry conversation</ButtonLink>}
      />

      <PlatedSection className="border-y border-border" seed="capabilities.executive-coaching.tsx:0" variant={0}>
        <div className="mx-auto max-w-6xl px-5 py-14">
          <dl className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              { v: "6–12", l: "Sessions per engagement" },
              { v: "90m", l: "Standard session length" },
              { v: "100%", l: "Session confidentiality" },
              { v: "3-way", l: "Contracting with sponsor" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <dt className="font-display text-4xl font-bold">{s.v}</dt>
                <dd className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-28" seed="capabilities.executive-coaching.tsx:1" variant={1}>
        <p className="eyebrow-gold text-center">Coach Roster</p>
        <h2 className="mt-4 text-center text-3xl font-bold sm:text-4xl">Matched by sector and context.</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {roster.map((c) => (
            <div key={c.name} className="border border-border p-7 rounded-[1.25rem]">
              <p className="font-display text-xl font-bold">{c.name}</p>
              <p className="mt-2 text-sm text-muted-foreground">{c.credential}</p>
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4 text-xs">
                <div>
                  <p className="uppercase tracking-[0.16em] text-muted-foreground">Instruments</p>
                  <p className="mt-1">{c.instrument}</p>
                </div>
                <div>
                  <p className="uppercase tracking-[0.16em] text-muted-foreground">Sector focus</p>
                  <p className="mt-1">{c.sector}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </PlatedSection>

      <PlatedSection className="surface-ink-gradient" seed="capabilities.executive-coaching.tsx:2" variant={2}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="eyebrow-invert text-center">Engagement Arc</p>
          <h2 className="mt-4 text-center text-3xl font-bold text-ink-foreground sm:text-4xl">Five stages, in sequence, every time.</h2>
          <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-stretch">
            {arc.map((stage, i) => (
              <div key={stage} className="flex flex-1 items-center gap-4">
                <div className="flex-1 border border-ink-muted/30 p-5 text-center rounded-[1.25rem]">
                  <p className="font-display text-lg font-bold text-ink-foreground">{stage}</p>
                </div>
                {i < arc.length - 1 && <span className="hidden text-ink-muted sm:block">→</span>}
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      <section className="mx-auto max-w-4xl px-5 py-20 sm:py-28">
        <p className="eyebrow-gold">Ethics &amp; Confidentiality</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">The boundaries are explicit before session one.</h2>
        <div className="mt-8 space-y-4 border-l-2 border-gold-deep pl-6 text-muted-foreground">
          <p>The sponsor sets the goal, not the agenda. Session content is never reported to the organisation in any form, under any circumstance.</p>
          <p>Progress is reported against the contracted goal only — attendance and a progress rating, nothing more.</p>
          <p>The coachee may end the engagement at any point without needing to justify the decision to the sponsor.</p>
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="eyebrow-gold">Choosing The Right Support</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Coaching, mentoring or therapy?</h2>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-foreground">
                  <th className="py-3 pr-4 font-display text-base font-bold"> </th>
                  <th className="py-3 pr-4 font-display text-base font-bold">Coaching</th>
                  <th className="py-3 pr-4 font-display text-base font-bold">Mentoring</th>
                  <th className="py-3 font-display text-base font-bold">Therapy</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Focus", "Present performance & judgement", "Career & organisational know-how", "Mental health & wellbeing"],
                  ["Relationship", "Contracted, time-bound", "Ongoing, experience-based", "Clinical, confidential"],
                  ["Content shared with sponsor", "Goal & rating only", "Informal, often none", "None"],
                  ["Typical duration", "6–12 sessions", "Open-ended", "As clinically indicated"],
                ].map((row) => (
                  <tr key={row[0]} className="border-b border-border">
                    {row.map((cell, i) => (
                      <td key={cell} className={`py-4 pr-4 ${i === 0 ? "font-medium" : "text-muted-foreground"}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <PlatedSection className="mx-auto max-w-5xl px-5 py-20 sm:py-28" seed="capabilities.executive-coaching.tsx:3" variant={3}>
        <p className="eyebrow-gold">Sample Cadence</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">A typical nine-session engagement.</h2>
        <ol className="mt-10 space-y-3 text-sm">
          {[
            "Week 0 — chemistry conversation, two coach options offered",
            "Week 1 — three-way contracting session with sponsor",
            "Week 2 — stakeholder interviews and diagnostic (360 or Hogan profile)",
            "Weeks 3–14 — fortnightly 90-minute sessions with agreed experiments between",
            "Week 16 — sponsor review against the contracted goal only",
          ].map((s, i) => (
            <li key={s} className="flex gap-4 border-b border-border pb-3">
              <span className="font-display text-sm font-bold text-gold-deep"><KitMark /></span>
              <span className="text-muted-foreground">{s}</span>
            </li>
          ))}
        </ol>
      </PlatedSection>
      <ExecutivePass id="executive-coaching" />

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-border pt-10 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">
            Related: <Link to="/capabilities/leadership-development" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Leadership Development</Link>{" "}·{" "}
            <Link to="/capabilities/succession-planning" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Succession Planning</Link>{" "}·{" "}
            <Link to="/capabilities/performance-management" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Performance Management</Link>
          </p>
          <ButtonLink to="/contact" variant="outline">Speak to us in confidence</ButtonLink>
        </div>
      </section>    <CareerStoryBand title="Executive Coaching" />
<PracticeLinkGrid title="Adjacent practices" items={[{ title: "Executive search", body: "Retained appointments.", href: { label: "Open", to: "/capabilities/executive-search" } }, { title: "HR advisory", body: "Structure that holds.", href: { label: "Open", to: "/hr-solutions" } }, { title: "Workforce planning", body: "Demand boards fund.", href: { label: "Open", to: "/capabilities/workforce-planning" } }]} />
    </Layout>
  );
}
