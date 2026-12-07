import { PhotoBleedBand, ReadyToTalk } from "@/components/site/institutional-panels";

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Layout, PageHero } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { photos } from "@/lib/photos";
import { ExecutivePass } from "@/components/site/executive";
import { AskRegister } from "@/components/site/publication";
import { PlatedSection } from "@/components/site/plated";

export const Route = createFileRoute("/capabilities/volume-hiring")({
  component: VolumeHiring,
  head: () => ({
    meta: [
      { title: "Volume & Project Hiring UAE | Mobilisation Recruitment | H-Hunters" },
      {
        name: "description",
        content:
          "Mobilisation hiring for hotel openings, retail rollouts and logistics ramp-ups: Gantt-style timeline, assessment-centre plan, throughput stats and sector role tables.",
      },
      { property: "og:title", content: "Volume & Project Hiring | H-Hunters" },
      {
        property: "og:description",
        content: "Hundreds of hires run as one mobilisation project, scheduled backwards from go-live.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.recInterviewPanel },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.recInterviewPanel },
    ],
    links: [
      { rel: "canonical", href: "https://www.h-hunters.ae/capabilities/volume-hiring" },
    ],
  }),
});

const gantt = [
  { task: "Role families & scorecards defined", weeks: [1] },
  { task: "Sourcing campaign live", weeks: [1, 2, 3] },
  { task: "Assessment centres run", weeks: [2, 3, 4, 5] },
  { task: "Offer waves issued", weeks: [3, 4, 5, 6] },
  { task: "Visa batching & medicals", weeks: [4, 5, 6, 7] },
  { task: "Induction cohorts", weeks: [6, 7, 8] },
  { task: "Operational go-live", weeks: [8] },
];
const weekCols = 8;

const dayPlan = [
  { time: "08:00", item: "Candidate check-in and document verification" },
  { time: "08:30", item: "Group briefing on role families and assessment structure" },
  { time: "09:00", item: "Role-specific practical exercise (service, kitchen, warehouse, desk simulation)" },
  { time: "10:30", item: "Structured competency interview, scored against role rubric" },
  { time: "12:00", item: "Panel calibration and pass/fail/hold decisions" },
  { time: "13:00", item: "Same-day conditional offers issued to successful candidates" },
  { time: "14:00", item: "Document collection for visa processing begins on-site" },
];

const sectors = [
  { id: "hospitality", label: "Hospitality", roles: [
    { role: "Guest Service Agent", volume: "40–120" },
    { role: "F&B Server / Waitstaff", volume: "60–200" },
    { role: "Housekeeping Attendant", volume: "30–90" },
    { role: "Chef de Partie", volume: "10–30" },
  ]},
  { id: "retail", label: "Retail", roles: [
    { role: "Store Associate", volume: "50–300" },
    { role: "Visual Merchandiser", volume: "5–20" },
    { role: "Cashier / POS Operator", volume: "30–150" },
    { role: "Store Supervisor", volume: "10–40" },
  ]},
  { id: "logistics", label: "Logistics", roles: [
    { role: "Warehouse Operative", volume: "80–400" },
    { role: "Forklift Operator", volume: "20–80" },
    { role: "Delivery Driver", volume: "50–250" },
    { role: "Inventory Controller", volume: "10–30" },
  ]},
  { id: "construction", label: "Construction", roles: [
    { role: "Skilled Tradesperson", volume: "60–300" },
    { role: "Site Supervisor", volume: "10–40" },
    { role: "Heavy Equipment Operator", volume: "15–60" },
    { role: "Safety Officer", volume: "5–20" },
  ]},
];

function VolumeHiring() {
  const [sector, setSector] = useState(sectors[0]!.id);
  const activeSector = sectors.find((s) => s.id === sector)!;

  return (
    <Layout>
      <PageHero
        eyebrow="Talent Acquisition — Mobilisation Operations"
        title="Hundreds of hires. One process. No drop in standard."
        intro="Mobilisation hiring for hotel openings, retail rollouts, logistics ramp-ups and contact centres — scheduled backwards from your operational go-live date."
        image={photos.recInterviewNotes}
        imageAlt="Assessment centre screening a hiring cohort"
        breadcrumbs={[{ label: "Capabilities", to: "/services" }, { label: "Volume Hiring" }]}
      />
      <PlatedSection className="border-b border-border" seed="capabilities.volume-hiring.tsx:0" variant={0}>
        <div className="mx-auto max-w-6xl px-5 py-12">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { v: "400+", l: "Largest single mobilisation" },
              { v: "8wk", l: "Typical mobilisation window" },
              { v: "1", l: "Dedicated project manager" },
              { v: "100%", l: "Roles filled before go-live" },
            ].map((s) => (
              <div key={s.l} className="border border-border p-5 rounded-[1.25rem]">
                <p className="font-display text-3xl font-bold">{s.v}</p>
                <p className="mt-2 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      {/* Mobilisation Gantt-style timeline */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-24" seed="capabilities.volume-hiring.tsx:1" variant={1}>
        <p className="eyebrow-gold">Mobilisation plan</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">An eight-week critical path, worked backwards from go-live.</h2>
        <div className="mt-12 overflow-x-auto">
          <div className="min-w-[720px]">
            <div className="grid grid-cols-[220px_repeat(8,1fr)] gap-1 pb-2 text-center text-xs uppercase tracking-[0.14em] text-muted-foreground">
              <span></span>
              {Array.from({ length: weekCols }).map((_, i) => (
                <span key={i}>Wk {i + 1}</span>
              ))}
            </div>
            {gantt.map((g) => (
              <div key={g.task} className="grid grid-cols-[220px_repeat(8,1fr)] items-center gap-1 py-1.5">
                <span className="pr-3 text-sm font-medium">{g.task}</span>
                {Array.from({ length: weekCols }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-6 ${g.weeks.includes(i + 1) ? "bg-foreground" : "bg-border"}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      {/* Assessment-centre day plan */}
      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.volume-hiring.tsx:2" variant={2}>
        <div className="mx-auto max-w-5xl px-5 py-24">
          <p className="eyebrow-gold">Assessment centre</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">One assessment day, minute by minute.</h2>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            Every role family runs the same defined assessment structure so the two-hundredth
            hire is screened exactly as carefully as the first.
          </p>
          <div className="mt-12 space-y-0 border-l-2 border-border pl-8">
            {dayPlan.map((d) => (
              <div key={d.time} className="relative py-4">
                <span className="absolute -left-[41px] top-4 font-display text-sm font-bold text-gold-deep">{d.time}</span>
                <span className="absolute -left-[7px] top-5 h-3 w-3 rounded-full bg-foreground" aria-hidden />
                <p className="text-sm leading-relaxed text-muted-foreground">{d.item}</p>
              </div>
            ))}
          </div>
        </div>
      </PlatedSection>

      {/* Throughput statistics dashboard */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-24" seed="capabilities.volume-hiring.tsx:3" variant={3}>
        <p className="eyebrow-gold">Throughput</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">What one assessment day typically produces.</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-4">
          {[
            { v: "80–150", l: "Candidates invited per day" },
            { v: "45%", l: "Pass rate through practical exercise" },
            { v: "60%", l: "Same-day conditional offer rate" },
            { v: "24h", l: "Offer-to-document-collection turnaround" },
          ].map((s) => (
            <div key={s.l} className="bg-secondary p-6 text-center rounded-[1.25rem]">
              <p className="font-display text-3xl font-bold">{s.v}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </PlatedSection>

      {/* Sectors with per-sector role tables — interactive chips */}
      <PlatedSection className="border-y border-border bg-secondary" seed="capabilities.volume-hiring.tsx:4" variant={4}>
        <div className="mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow-gold">Sectors we mobilise</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">Role families and typical mobilisation volume.</h2>
          <div className="mt-10 flex flex-wrap gap-2">
            {sectors.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSector(s.id)}
                className={`px-5 py-2.5 text-sm font-medium tracking-wide transition-colors ${
                  sector === s.id ? "bg-foreground text-background" : "border border-border text-foreground hover:border-foreground"
                } rounded-full`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  <th className="py-3 pr-4">Role</th>
                  <th className="py-3">Typical mobilisation volume</th>
                </tr>
              </thead>
              <tbody>
                {activeSector.roles.map((r) => (
                  <tr key={r.role} className="border-b border-border">
                    <td className="py-4 pr-4 font-semibold">{r.role}</td>
                    <td className="py-4 text-muted-foreground">{r.volume}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PlatedSection>

      {/* Visa batching note (UAE detail) */}
      <PlatedSection className="mx-auto max-w-6xl px-5 py-24" seed="capabilities.volume-hiring.tsx:5" variant={5}>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow-gold">Regulatory mechanics</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Visa quotas and batching, planned early.</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Large mobilisations depend on your establishment's approved MOHRE quota and
              e-channel allocation. We confirm available quota in week one, request quota
              increases where needed, and batch medical fitness tests and Emirates ID
              appointments by cohort so a hundred-person intake does not collapse into a
              single week of processing.
            </p>
          </div>
          <div>
            <p className="eyebrow-gold">Emiratisation</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Nafis targets built into the plan.</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Where the establishment is subject to Emiratisation quotas under the Nafis
              programme, UAE national role families are sourced and assessed as their own
              cohort within the same critical path — not bolted on afterwards.
            </p>
          </div>
        </div>
      </PlatedSection>

      <AskRegister
        invert
        title="Before you commission a mobilisation."
        items={[
          { q: "What is the minimum volume for a dedicated project?", a: "We run dedicated mobilisation projects from around fifty hires; below that, standard permanent recruitment usually suits better." },
          { q: "Can you run assessment centres on our site?", a: "Yes, or at a neutral venue — both are common depending on candidate volume and site access." },
          { q: "How do you keep quality consistent at volume?", a: "A single scored rubric per role family, calibrated assessors and a fixed pass mark applied identically to hire one and hire two hundred." },
        ]}
      />

      {/* Related-services index footer */}
      <ExecutivePass id="volume-hiring" />

      <PlatedSection className="surface-ink-gradient" seed="capabilities.volume-hiring.tsx:6" variant={6}>
        <div className="mx-auto max-w-5xl px-5 py-20 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Planning a launch, rollout or ramp-up?</h2>
          <p className="mt-4 text-ink-muted">Tell us your go-live date and headcount; we will return a mobilisation plan within a week.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/contact" invert>Scope a mobilisation</ButtonLink>
            <ButtonLink to="/employers" variant="outline" invert>Talk to our team</ButtonLink>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs uppercase tracking-[0.18em] text-ink-muted">
            <Link to="/capabilities/contract-staffing" className="hover:text-gold">Contract Staffing</Link>
            <Link to="/capabilities/international-recruitment" className="hover:text-gold">International Recruitment</Link>
            <Link to="/capabilities/permanent-recruitment" className="hover:text-gold">Permanent Recruitment</Link>
          </div>
        </div>
      </PlatedSection>    <PhotoBleedBand eyebrow="Next" title="Volume Hiring" body="Named accountability. A considered response." primary={{ label: "Contact", to: "/contact" }} image="/images/photos/civic-building.jpg" imageAlt="Volume Hiring" />
<ReadyToTalk />
    </Layout>
  );
}
