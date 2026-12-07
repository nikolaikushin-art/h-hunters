import { PortraitCardGrid, ReadyToTalk, CareerStoryBand, PhotoBleedBand, PracticeLinkGrid } from "@/components/site/institutional-panels";
import { useMemo, useState } from "react";
import { OpeningSequence } from "@/components/site/opening-kit";
import { createFileRoute, Link } from "@tanstack/react-router";
import { studio } from "@/lib/studio";
import { photos } from "@/lib/photos";
import { Layout } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { ExecutivePass } from "@/components/site/executive";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/corporate-training")({
  head: () => ({
    meta: [
      { title: "Corporate Training Catalogue | H-Hunters" },
      {
        name: "description",
        content:
          "40+ module corporate training catalogue — customer service, sales, communication and compliance, delivered on site across the UAE with certification pathways.",
      },
      { property: "og:title", content: "Corporate Training Catalogue | H-Hunters" },
      { property: "og:description", content: "Practical skills training built on your own scenarios, delivered on site across the UAE and GCC." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.womenCollaborating },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.womenCollaborating },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/corporate-training" }],
  }),
  component: Page,
});

type Course = {
  name: string;
  category: "Customer Service" | "Sales" | "Communication" | "Compliance";
  duration: string;
  level: "Foundation" | "Intermediate" | "Advanced";
  mode: "On-site" | "Virtual" | "Blended";
  certification: string;
};

const catalogue: Course[] = [
  { name: "Service Recovery & Complaint Handling", category: "Customer Service", duration: "1 day", level: "Foundation", mode: "On-site", certification: "Internal certificate" },
  { name: "Guest Interaction Standards", category: "Customer Service", duration: "2 days", level: "Foundation", mode: "On-site", certification: "Brand standard sign-off" },
  { name: "Contact Centre Excellence", category: "Customer Service", duration: "3 days", level: "Intermediate", mode: "Blended", certification: "Internal certificate" },
  { name: "Consultative Selling & Discovery", category: "Sales", duration: "2 days", level: "Foundation", mode: "On-site", certification: "Internal certificate" },
  { name: "Negotiation for Commercial Teams", category: "Sales", duration: "1 day", level: "Advanced", mode: "On-site", certification: "Internal certificate" },
  { name: "Pipeline Discipline & CRM Hygiene", category: "Sales", duration: "Half day", level: "Intermediate", mode: "Virtual", certification: "None" },
  { name: "Business Writing for Managers", category: "Communication", duration: "1 day", level: "Foundation", mode: "Virtual", certification: "Internal certificate" },
  { name: "Difficult Conversations", category: "Communication", duration: "1 day", level: "Intermediate", mode: "On-site", certification: "Internal certificate" },
  { name: "Cross-Cultural Communication (GCC workforce)", category: "Communication", duration: "1 day", level: "Foundation", mode: "Blended", certification: "Internal certificate" },
  { name: "Food Safety & Hygiene (HACCP-aligned)", category: "Compliance", duration: "1 day", level: "Foundation", mode: "On-site", certification: "HACCP-aligned certificate" },
  { name: "Health & Safety Induction", category: "Compliance", duration: "Half day", level: "Foundation", mode: "On-site", certification: "Internal certificate" },
  { name: "Data Handling & Code of Conduct", category: "Compliance", duration: "Half day", level: "Foundation", mode: "Virtual", certification: "Internal certificate" },
];

const categories = ["All", "Customer Service", "Sales", "Communication", "Compliance"] as const;

function Page() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const filtered = useMemo(
    () => (active === "All" ? catalogue : catalogue.filter((c) => c.category === active)),
    [active],
  );

  return (
    <Layout>
      <section className="relative overflow-hidden">
        <img decoding="async" src={photos.womenCollaborating} alt="Corporate training session with participants at tables" loading="eager" className="absolute inset-0 h-full w-full object-cover" />
        <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 pt-24 pb-40 sm:pt-32 sm:pb-52">
          <p className="eyebrow-invert">Leadership &amp; L&amp;D — Catalogue</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.05] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.55)] sm:text-6xl">
            Practical skills training built on your own scenarios.
          </h1>
          <span className="rule-gold mt-7" aria-hidden />
        </div>
      </section>
      <OpeningSequence />


      <PlatedSection className="border-b border-border" seed="capabilities.corporate-training.tsx:0" variant={0}>
        <div className="mx-auto max-w-6xl px-5 py-14">
          <dl className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              { v: "40+", l: "Modules in the catalogue" },
              { v: "70%", l: "Session time spent practising" },
              { v: "2", l: "Languages delivered" },
              { v: "30d", l: "Post-course reinforcement" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-4xl font-bold">{s.v}</dt>
                <dd className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28" seed="capabilities.corporate-training.tsx:1" variant={1}>
        <p className="eyebrow-gold">Course Catalogue</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Filter by category.</h2>
        <div className="mt-8 flex flex-wrap gap-3" role="group" aria-label="Filter courses by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={`px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                active === c
                  ? "border border-foreground bg-foreground text-background"
                  : "border border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              } rounded-full`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-foreground">
                <th className="py-3 pr-4 font-display text-base font-bold">Course</th>
                <th className="py-3 pr-4 font-display text-base font-bold">Duration</th>
                <th className="py-3 pr-4 font-display text-base font-bold">Level</th>
                <th className="py-3 pr-4 font-display text-base font-bold">Mode</th>
                <th className="py-3 font-display text-base font-bold">Certification</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.name} className="border-b border-border">
                  <td className="py-4 pr-4 font-medium">{c.name}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{c.duration}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{c.level}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{c.mode}</td>
                  <td className="py-4 text-muted-foreground">{c.certification}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="py-8 text-sm text-muted-foreground">No courses in this category yet — ask us about a bespoke build.</p>
          )}
        </div>
      </PlatedSection>

      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.corporate-training.tsx:2" variant={2}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="eyebrow-gold">Facilitator Quality Standards</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Every facilitator is held to the same bar.</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {[
              "Minimum five years of operational experience in the subject area before facilitating it",
              "Observed and re-certified internally every twelve months",
              "Content rebuilt from your incident log, not delivered from a generic deck",
              "70% of session time allocated to role play, live review or scripted practice",
              "Bilingual (Arabic/English) delivery available across the full catalogue",
              "Post-course manager toolkit issued within five working days of delivery",
            ].map((i) => (
              <li key={i} className="border-l-2 border-gold-deep pl-4 text-sm text-muted-foreground">{i}</li>
            ))}
          </ul>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-28" seed="capabilities.corporate-training.tsx:3" variant={3}>
        <p className="eyebrow-gold">Delivery Model</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">In-house or open enrolment.</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="border border-foreground p-7 rounded-[1.25rem]">
            <p className="font-display text-xl font-bold">In-house cohort</p>
            <p className="mt-3 text-sm text-muted-foreground">Delivered at your site, built entirely around your scenarios and systems.</p>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              <li>Cohort size: 10–16 participants</li>
              <li>Content: fully customised from your incident log</li>
              <li>Scheduling: fixed to your shift pattern</li>
              <li>Reporting: individual and cohort-level scorecards</li>
            </ul>
          </div>
          <div className="border border-border p-7 rounded-[1.25rem]">
            <p className="font-display text-xl font-bold">Open enrolment</p>
            <p className="mt-3 text-sm text-muted-foreground">Mixed-organisation cohorts run monthly in our Dubai training programs.</p>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              <li>Cohort size: 12–20 participants</li>
              <li>Content: standard module, lightly localised</li>
              <li>Scheduling: published monthly calendar</li>
              <li>Reporting: individual certificate only</li>
            </ul>
          </div>
        </div>
      </PlatedSection>

      <PlatedSection className="mx-auto max-w-6xl px-5 py-20 sm:py-28" seed="capabilities.corporate-training.tsx:4" variant={4}>
        <p className="eyebrow-gold">Accreditation Notes</p>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Aligned to recognised standards where it matters.</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3 text-sm text-muted-foreground">
          <p className="border border-border p-5">Food safety modules follow HACCP-aligned structure and are accepted for Dubai Municipality food-handler requirements.</p>
          <p className="border border-border p-5">Service-standard modules can be mapped to KHDA-registered training provider frameworks on request for education-sector clients.</p>
          <p className="border border-border p-5">Industrial compliance modules follow ADNOC contractor HSE induction structures for clients operating in the energy supply chain.</p>
        </div>
      </PlatedSection>
      <ExecutivePass id="corporate-training" includeModel={false} />

      <section className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <p className="text-sm text-muted-foreground">
              Related: <Link to="/capabilities/leadership-development" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Leadership Development</Link>{" "}·{" "}
              <Link to="/training-programs" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Training Programs</Link>{" "}·{" "}
              <Link to="/capabilities/performance-management" className="underline decoration-border underline-offset-4 hover:decoration-foreground">Performance Management</Link>
            </p>
            <ButtonLink to="/contact">Request a per-cohort quote</ButtonLink>
          </div>
        </div>
      </section>    <PortraitCardGrid items={[{ category: "Practice", title: "Executive search", image: "/images/photos/exec-team-meeting.jpg", alt: "Search", href: { label: "Open", to: "/capabilities/executive-search" } }, { category: "Practice", title: "HR advisory", image: "/images/photos/strategy-session.jpg", alt: "HR", href: { label: "Open", to: "/hr-solutions" } }, { category: "Practice", title: "Real estate", image: "/images/photos/re-team-sofa.jpg", alt: "RE", href: { label: "Open", to: "/real-estate" } }]} />
<ReadyToTalk />
    </Layout>
  );
}
