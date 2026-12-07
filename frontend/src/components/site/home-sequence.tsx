import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, Clock, Mail, MapPin, Phone, Search, type LucideIcon } from "lucide-react";
import { pickPic } from "./pool";
import { photos } from "@/lib/photos";
import { composeKinds, copyFor, makeCtx, rot, type Copy, type Ctx } from "@/lib/page-copy";
import { capabilities } from "@/lib/capabilities";
import { BurgundyWaves } from "./firm-chrome";
import {
  feed,
  feedMarkets,
  feedPractices,
  feedSectors,
  getOpening,
  type Href,
  type Opening,
} from "@/lib/openings";

/* Eleven sections that follow every page hero (BCG-style layouts in the H-Hunters system):
   1 filterable feed · 2 mandates · 3 practice library · 4 news & insights
   5 ask a consultant · 6 related expertise + markets */

function A({
  href,
  className,
  children,
}: {
  href: Href;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Link
      to={href.to}
      {...(href.params ? { params: href.params } : {})}
      resetScroll
      className={className}
    >
      {children ?? href.label}
    </Link>
  );
}

function P({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  return (
    <Link to={to} resetScroll className={className}>
      {children}
    </Link>
  );
}

const shell = "mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10";
const fmt = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/* BCG-style system: flat white / ink / burgundy blocks, rounded corners, hairlines,
   big sans headlines, one clear CTA per block. Styles scoped by [data-home="bcg"] in styles.css */
const cta =
  "bcg-cta inline-flex items-center gap-3 rounded-full font-label text-[0.78rem] font-bold uppercase tracking-[0.14em]";
const btnSolid = `${cta} bg-[var(--burgundy)] px-7 py-4 text-white hover:bg-[var(--burgundy-light)]`;
const btnWhite = `${cta} bg-white px-7 py-4 text-[var(--burgundy)] hover:bg-white/90`;
const btnLine = `${cta} border border-foreground px-7 py-4 hover:bg-foreground hover:text-white`;
const imgCls = "absolute inset-0 h-full w-full object-cover";
const shade = "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent";

function Head({
  eyebrow,
  title,
  intro,
  dark = false,
  id,
  link,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
  id?: string;
  link?: { label: string; to: string };
}) {
  return (
    <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <p className={`font-label text-xs font-bold uppercase tracking-[0.18em] ${dark ? "text-white/60" : "text-[var(--burgundy)]"}`}>{eyebrow}</p>
        <h2
          id={id}
          className={`mt-4 font-display text-3xl font-normal leading-[1.1] tracking-[-0.015em] sm:text-4xl lg:text-5xl ${dark ? "text-white" : "text-foreground"}`}
         
        >
          {title}
        </h2>
      </div>
      <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:items-end">
        {intro ? (
          <p className={`max-w-xl text-base leading-relaxed lg:text-lg ${dark ? "text-white/70" : "text-foreground/70"}`}>{intro}</p>
        ) : null}
        {link ? (
          <P
            to={link.to}
            className={`bcg-link group inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.16em] ${dark ? "text-white" : "text-foreground"}`}
          >
            <span className="border-b border-current pb-1">{link.label}</span>
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </P>
        ) : null}
      </div>
    </div>
  );
}

/* Round arrow button, bottom-left of tiles. */
const ArrowBox = ({ light = false }: { light?: boolean }) => (
  <span
    className={`grid size-12 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1 ${light ? "bg-white text-[var(--burgundy)]" : "bg-[var(--burgundy)] text-white"}`}
    aria-hidden
  >
    <ArrowRight className="size-5" />
  </span>
);


/* Firm at a glance: facts about the firm, then the three things most visitors came to do. */
export function FirmStrip() {
  const facts = [
    ["4", "Practices, one standard", "Recruitment, executive search, real estate and household staffing, assessed the same way."],
    ["12mo", "Guarantee on retained search", "A named consultant, a named market and a twelve-month guarantee on every retained mandate."],
    ["GCC+", "Search and mobilisation reach", "Gulf, UK, Europe and Asia, with visa, PRO and onboarding handled alongside the search."],
    ["Dubai", "Headquarters · Port Saeed", "Consultants in Dubai and London, working to one household and hiring standard."],
  ];
  const actions: [string, string, string][] = [
    ["Hire talent", "Brief a consultant and receive a considered, confidential response.", "/employers"],
    ["Find your next role", "Upload your CV and speak to the consultant covering your market.", "/talent"],
    ["Speak to a consultant", "Discuss a mandate, a market or a household requirement.", "/contact"],
  ];
  return (
    <section className="bg-[#f3eee6]" data-testid="stats-tablet" aria-label="H-Hunters at a glance">
      <div className={`${shell} pt-10 sm:pt-14`}>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([v, l, b]) => (
            <div key={l} className="rounded-[1.25rem] border border-foreground/10 bg-white p-6 shadow-sm lg:pr-8">
              <dt className="font-label text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[var(--burgundy)]">{l}</dt>
              <dd className="mt-3 font-display text-5xl leading-none tracking-[-0.02em] text-[var(--burgundy)]">{v}</dd>
              <dd className="mt-3 text-[0.9rem] leading-relaxed text-foreground/70">{b}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {actions.map(([t, b, to]) => (
            <li key={t} className="overflow-hidden rounded-[1.25rem] border border-foreground/10 bg-white shadow-sm transition-shadow hover:shadow-lg">
              <P to={to} className="group flex h-full items-center justify-between gap-4 p-6">
                <span>
                  <span className="block font-display text-xl leading-tight">{t}</span>
                  <span className="mt-1 block text-[0.88rem] leading-snug text-foreground/65">{b}</span>
                </span>
                <ArrowBox />
              </P>
            </li>
          ))}
        </ul>
      </div>
      <div className="h-10 sm:h-14" />
    </section>
  );
}

/* 1 ───────── Filterable feed ───────── */

const selectCls =
  "bcg-select h-14 w-full appearance-none rounded-full border border-border bg-white px-5 pr-10 font-label text-sm text-foreground hover:border-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--burgundy)]";

function Select({ id, value, onChange, all, options }: { id: string; value: string; onChange: (v: string) => void; all: string; options: string[] }) {
  return (
    <div className="relative min-w-[11rem] flex-1 sm:flex-none">
      <label className="sr-only" htmlFor={id}>{all}</label>
      <select id={id} className={selectCls} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{all}</option>
        {options.map((x) => (<option key={x}>{x}</option>))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2" aria-hidden />
    </div>
  );
}

function FeedSection({ o, c }: { o: Opening; c: Copy }) {
  const [practice, setPractice] = useState(o.defaultPractice);
  const [market, setMarket] = useState("");
  const [sector, setSector] = useState("");
  const [research, setResearch] = useState(false);
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(4);

  const items = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return feed.filter(
      (f) =>
        (!practice || f.practice === practice) &&
        (!market || f.market === market) &&
        (!sector || f.sector === sector) &&
        (!research || f.kind === "Research") &&
        (!needle || `${f.title} ${f.excerpt}`.toLowerCase().includes(needle)),
    );
  }, [practice, market, sector, research, q]);

  const reset = () => { setPractice(""); setMarket(""); setSector(""); setResearch(false); setQ(""); };

  return (
    <section className="bg-background" data-testid="opening-feed" aria-labelledby="opening-feed-h">
      <div className={`${shell} py-16 sm:py-24`}>
        <Head
          eyebrow="Latest thinking"
          id="opening-feed-h"
          title={c.feedTitle || o.feedTitle}
          intro={c.feedIntro}
        />

        <form role="search" onSubmit={(e) => e.preventDefault()} className="mt-12 flex flex-wrap items-stretch gap-3 border-y border-border py-5">
          <Select id="of-practice" value={practice} onChange={setPractice} all="All practices" options={feedPractices} />
          <Select id="of-market" value={market} onChange={setMarket} all="All markets" options={feedMarkets} />
          <Select id="of-sector" value={sector} onChange={setSector} all="All sectors" options={feedSectors} />
          <button
            type="button"
            role="switch"
            aria-checked={research}
            onClick={() => setResearch((v) => !v)}
            className="flex h-14 items-center gap-3 rounded-full border border-border bg-white px-5 font-label text-sm hover:border-foreground"
          >
            <span className={`relative h-5 w-10 rounded-full transition-colors ${research ? "bg-[var(--burgundy)]" : "bg-foreground/20"}`} aria-hidden>
              <span className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-all ${research ? "left-[1.35rem]" : "left-0.5"}`} />
            </span>
            Research
          </button>
          <div className="flex h-14 min-w-[14rem] flex-1 overflow-hidden rounded-full border border-foreground bg-white">
            <label className="sr-only" htmlFor="of-q">Find an article</label>
            <input
              id="of-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Find an article…"
              className="min-w-0 flex-1 bg-transparent px-5 text-sm focus:outline-none"
            />
            <span className="grid w-14 place-items-center bg-[var(--burgundy)] text-white" aria-hidden>
              <Search className="size-5" />
            </span>
          </div>
        </form>

        {items.length === 0 ? (
          <div className="mt-12 rounded-[1.25rem] border border-dashed border-border p-10 text-center">
            <p className="font-display text-xl">No articles match those filters.</p>
            <button onClick={reset} className="mt-4 border-b-2 border-foreground font-label text-sm font-bold hover:text-[var(--burgundy)]">Clear filters</button>
          </div>
        ) : (
          <>
            <div className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {items.slice(0, shown).map((f) => {
                const pic = pickPic(`feed:${f.title}`);
                return (
                  <article key={f.title} className="group">
                    <P to={f.to} className="block">
                      <div className="aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-muted">
                        <img src={pic.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      </div>
                      <p className="mt-5 font-label text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[var(--burgundy)]">{f.kind} · {fmt(f.date)}</p>
                      <h3 className="mt-3 text-xl font-display font-normal leading-snug underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-[var(--burgundy)]">{f.title}</h3>
                      <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-foreground/65">{f.excerpt}</p>
                    </P>
                  </article>
                );
              })}
            </div>
            {items.length > shown ? (
              <div className="mt-14 flex justify-center">
                <button onClick={() => setShown((n) => n + 4)} className={btnLine}>Show more articles</button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}

/* 2 ───────── Featured collections ───────── */

function CollectionsSection({ o, c }: { o: Opening; c: Copy }) {
  return (
    <section className="bg-[#140d0e] text-white" data-testid="opening-collections" aria-labelledby="opening-collections-h">
      <div className={`${shell} py-16 sm:py-24`}>
        <Head
          dark
          eyebrow="Featured collections"
          id="opening-collections-h"
          title={c.colTitle}
          intro={c.colIntro || `Hand-picked perspectives on ${o.subject.toLowerCase()} and the practices around it, from the consultants who run the mandates.`}
        />
        <div className="mt-8 grid snap-x auto-cols-[78%] grid-flow-col gap-4 overflow-x-auto pb-2 sm:auto-cols-[44%] lg:auto-cols-fr lg:grid-flow-row lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:pb-0">
          <P
            to="/sectors"
            className="group relative flex min-h-[24rem] snap-start flex-col justify-between overflow-hidden rounded-[1.25rem] bg-[var(--burgundy)] p-7 lg:min-h-[26rem]"
          >
            <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-white/70">Report collection</p>
            <div>
              <h3 className="text-3xl font-display font-normal leading-[1.1] tracking-[-0.015em] text-white">Executive perspectives</h3>
              <p className="mt-5 text-base leading-relaxed text-white/80">
                Our consultants’ view on the appointments, structures and markets that matter most to boards and owners.
              </p>
              <div className="mt-8"><ArrowBox light /></div>
            </div>
          </P>
          {o.library.slice(0, 4).map((t) => (
            <A key={t.title} href={t.href} className="group relative block min-h-[24rem] snap-start overflow-hidden rounded-[1.25rem] bg-black lg:min-h-[26rem]">
              <img src={pickPic(`col:${o.key}:${t.title}`).image} alt="" loading="lazy" decoding="async" className={`${imgCls} transition-transform duration-700 group-hover:scale-[1.05]`} />
              <div className={shade} aria-hidden />
              <div className="relative flex h-full min-h-[24rem] flex-col justify-between p-7 lg:min-h-[26rem]">
                <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-white/85">Practice</p>
                <div>
                  <h3 className="text-2xl font-display font-normal leading-[1.1] tracking-[-0.015em] text-white xl:text-3xl">{t.title}</h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-white/80">{t.line}</p>
                  <div className="mt-6"><ArrowBox light /></div>
                </div>
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}


const insightCopy: Record<string, string> = {
  Standards: "What owners, boards and managers should expect, and how we verify it before an offer is made.",
  Mandate: "An anonymised mandate: the brief, the method and the appointment, with the decisions that mattered.",
  Mobility: "Visas, relocation and timing: what moving talent across the Gulf and the UK really involves.",
  Assessment: "How we test judgement and capability so the shortlist holds up after the first year.",
  Research: "Evidence from the market: demand, pay and supply for the roles our clients hire most.",
  Brand: "How an employer brand is earned in the details candidates see before they ever apply.",
  Brokerage: "Commission, pipeline and conversion: what separates the brokers who build a book.",
  Careers: "Practical guidance for senior people planning their next move in the region.",
  Compliance: "The permits, contracts and rules that apply, and what to put right before you hire.",
  Digital: "Roles, data ownership and sequencing for platforms that have to work on day one.",
  Governance: "Who decides, who is accountable and how boards keep appointments on record.",
  Hospitality: "Hiring for service standards: general managers, chefs and pre-opening teams.",
  Leadership: "What boards should test in the second interview, and why most searches miss it.",
  Market: "Where demand is moving, what talent costs and which roles are hardest to fill.",
  Markets: "Where senior demand is moving across the Gulf, and what it means for your hiring plan.",
  "Operating model": "Structure, spans and decision rights that let a growing business run without heroics.",
  Planning: "Sequencing headcount to demand so the plan moves when the business does.",
  "Real estate": "Brokers, developers and property managers: how we assess commercial judgement.",
  Strategy: "Outcomes, owners, cost and a date: turning people strategy into a commercial plan.",
  Succession: "Naming successors early, testing them properly and protecting continuity.",
  "People strategy": "How to design an HR function around the commercial results it has to deliver.",
  Briefing: "A short, structured read to help you decide with the facts in front of you.",
  "Practice note": "A working note from the consultants who run the mandates, written for decision-makers.",
};
const insightExcerpt = (tag: string) => insightCopy[tag] ?? "Perspectives from the consultants who run the mandates, written for owners and boards.";

/* How every mandate runs: four commitments, shown right after the mandates. */
function MethodStrip({ c }: { c: Copy }) {
  const items = c.method;
  return (
    <section className="bg-[#f3eee6]" data-testid="opening-method" aria-label="How every mandate runs">
      <div className={`${shell} py-12 sm:py-16`}>
        <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-[var(--burgundy)]">How every mandate runs</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([n, t, b]) => (
            <li key={n} className="rounded-[1.25rem] bg-white p-6 lg:pr-8">
              <span className="grid size-11 place-items-center rounded-full bg-[var(--burgundy)] font-display text-lg text-white">{n}</span>
              <h3 className="mt-3 text-xl font-display font-normal leading-tight">{t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-foreground/70">{b}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 3 ───────── Mandates ───────── */

function MandatesSection({ o, c }: { o: Opening; c: Copy }) {
  const [a, b, c3] = o.mandates;
  if (!a || !b || !c3) return null;
  const pa = pickPic(`mandate:${o.key}:a`);
  const small = [b, c3];
  return (
    <section className="bg-background" data-testid="opening-mandates" aria-labelledby="opening-mandates-h">
      <div className={`${shell} py-16 sm:py-24`}>
        <Head
          eyebrow="Client impact"
          id="opening-mandates-h"
          title={c.mandTitle}
          intro={c.mandIntro}
          link={{ label: "Discuss a mandate", to: "/contact" }}
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <article className="group relative overflow-hidden rounded-[1.25rem] bg-black lg:col-span-8 lg:min-h-[30rem]">
            <img src={pa.image} alt="" loading="lazy" decoding="async" className={`${imgCls} transition-transform duration-700 group-hover:scale-[1.03]`} />
            <div className="relative flex h-full min-h-[26rem] items-end p-0 sm:p-8 lg:min-h-[30rem]">
              <div className="w-full max-w-xl rounded-[1.25rem] bg-white p-7 sm:p-10">
                <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-[var(--burgundy)]">{a.tag}</p>
                <h3 className="mt-4 text-2xl font-display font-normal leading-[1.1] tracking-[-0.015em] text-foreground sm:text-3xl">{a.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-foreground/70">{a.body}</p>
                <P to={a.to} className={`${btnSolid} mt-8`}>Learn more <ArrowRight className="size-4" aria-hidden /></P>
              </div>
            </div>
          </article>
          <div className="grid gap-6 lg:col-span-4">
            {small.map((m, i) => (
              <article key={m.title} className={`group flex min-h-[15rem] flex-col justify-between rounded-[1.25rem] p-7 ${i === 0 ? "bg-[#f3eee6] text-foreground" : "bg-[var(--burgundy)] text-white"}`}>
                <div>
                  <p className={`font-label text-xs font-bold uppercase tracking-[0.18em] ${i === 0 ? "text-[var(--burgundy)]" : "text-white/70"}`}>{m.tag}</p>
                  <h3 className="mt-4 text-2xl font-display font-normal leading-[1.15] tracking-[-0.015em] xl:text-2xl">{m.title}</h3>
                  <p className={`mt-3 text-[0.95rem] leading-relaxed ${i === 0 ? "text-foreground/70" : "text-white/80"}`}>{m.body}</p>
                </div>
                <P to={m.to} className="bcg-link mt-6 inline-flex w-fit items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.16em]">
                  <span className="border-b border-current pb-1">Learn more</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </P>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 4 ───────── Practice library ───────── */

function LibrarySection({ o, c }: { o: Opening; c: Copy }) {
  return (
    <section className="bg-[#f3eee6]" data-testid="opening-library" aria-labelledby="opening-library-h">
      <div className={`${shell} py-16 sm:py-24`}>
        <Head
          eyebrow="Practice library"
          id="opening-library-h"
          title={c.libTitle}
          intro={c.libIntro}
          link={{ label: "Explore all practices", to: "/services" }}
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {o.library.map((t) => (
            <A key={t.title} href={t.href} className="group flex flex-col overflow-hidden rounded-[1.25rem] bg-white">
              <div className="relative aspect-[4/3] overflow-hidden bg-black">
                <img src={pickPic(`lib:${o.key}:${t.title}`).image} alt="" loading="lazy" decoding="async" className={`${imgCls} transition-transform duration-700 group-hover:scale-[1.05]`} />
                <span className="absolute left-3 top-3 rounded-full bg-white px-4 py-2 font-label text-[0.65rem] font-bold uppercase tracking-[0.16em] text-foreground">Practice</span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <h3 className="text-2xl font-display font-normal leading-[1.12] tracking-[-0.015em] xl:text-2xl">{t.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-foreground/70">{t.line}</p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.16em] text-[var(--burgundy)]">
                  View practice <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5 ───────── Journal banner ───────── */

function BlogBanner({ c }: { c: Copy }) {
  return (
    <section className="relative overflow-hidden bg-[var(--burgundy)] text-white" data-testid="opening-blog">
      <BurgundyWaves tone="dark" density={8} />
      <div className={`${shell} relative grid items-end gap-10 py-20 sm:py-28 lg:grid-cols-12`}>
        <div className="lg:col-span-7">
          <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-white/70">{c.blog.eyebrow}</p>
          <h2 className="mt-4 text-4xl font-display font-normal leading-[1.1] tracking-[-0.015em] sm:text-5xl lg:text-5xl">{c.blog.title}</h2>
        </div>
        <div className="lg:col-span-5">
          <p className="max-w-xl text-lg leading-relaxed text-white/85">
            {c.blog.body}
          </p>
          <P to="/sectors" className={`${btnWhite} mt-8`}>{c.blog.cta} <ArrowRight className="size-4" aria-hidden /></P>
        </div>
      </div>
    </section>
  );
}

/* 6 ───────── News and insights ───────── */

function InsightsSection({ o, c }: { o: Opening; c: Copy }) {
  return (
    <section className="bg-background" data-testid="opening-insights" aria-labelledby="opening-insights-h">
      <div className={`${shell} py-16 sm:py-24`}>
        <Head
          eyebrow="News and insights"
          id="opening-insights-h"
          title={c.insTitle}
          intro={c.insIntro}
        />
        <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {o.insights.map((t) => (
            <P key={t.title} to={t.to} className="group flex flex-col">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-black">
                <img src={pickPic(`ins:${o.key}:${t.title}`).image} alt="" loading="lazy" decoding="async" className={`${imgCls} transition-transform duration-700 group-hover:scale-[1.04]`} />
                <span className="absolute left-3 top-3 rounded-full bg-white px-4 py-2 font-label text-[0.65rem] font-bold uppercase tracking-[0.16em] text-foreground">{t.tag}</span>
              </div>
              <p className="mt-5 font-label text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[var(--burgundy)]">Article · {t.date}</p>
              <h3 className="mt-3 text-2xl font-display font-normal leading-[1.15] tracking-[-0.015em] underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-[var(--burgundy)]">{t.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-foreground/70">{insightExcerpt(t.tag)}</p>
              <span className="mt-4 inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.16em] text-[var(--burgundy)]">
                Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </P>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7 ───────── Institute banner ───────── */

function InstituteBanner({ o, c }: { o: Opening; c: Copy }) {
  return (
    <section className="relative overflow-hidden bg-[#140d0e] text-white" data-testid="opening-institute">
      <img src={pickPic(`inst:${o.key}`).image} alt="" loading="lazy" decoding="async" className={`${imgCls} opacity-45`} />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" aria-hidden />
      <div className={`${shell} relative grid items-end gap-10 py-14 sm:py-20 lg:grid-cols-12`}>
        <div className="lg:col-span-7">
          <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-white/70">{c.inst.eyebrow}</p>
          <h2 className="mt-4 text-4xl font-display font-normal leading-[1.1] tracking-[-0.015em] sm:text-5xl lg:text-5xl">{c.inst.title}</h2>
        </div>
        <div className="lg:col-span-5">
          <p className="max-w-xl text-lg leading-relaxed text-white/85">
            {c.inst.body}
          </p>
          <P to="/sectors" className={`${btnSolid} mt-8`}>{c.inst.cta} <ArrowRight className="size-4" aria-hidden /></P>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-12">
          {(c.inst.cards as [string, string, string][]).map(([t, b, to]) => (
            <li key={t} className="overflow-hidden rounded-[1.25rem] bg-black/55 backdrop-blur-sm">
              <P to={to} className="group block p-6">
                <h3 className="font-display text-xl text-white">{t}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-white/75">{b}</p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-label text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[var(--burgundy)]">Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
              </P>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 8 ───────── Related expertise + markets ───────── */


/* One-line descriptions for the "related expertise" tiles so no card is just a title + arrow. */
const expertiseCopy: Record<string, string> = {
  "Executive search": "Retained, fully mapped searches for board, C-suite and senior leadership appointments across the Gulf.",
  "HR solutions": "Policy, payroll, compliance and advisory retainers that keep your people function running to standard.",
  "Management consultancy": "Operating-model, transformation and performance advisory built on evidence a board can rely on.",
  "Sectors": "Sector-by-sector briefs on hiring, talent supply and market conditions across the region.",
  "Training programmes": "Practical leadership and capability programmes designed around your roles, not a catalogue.",
  "Digital transformation": "Sequencing roles, data ownership and systems so the platform works once it goes live.",
  "People & HR technology": "Selecting, implementing and running the HR systems your teams will actually use.",
  "Real estate & property": "Brokerage, development and property-management talent, assessed against the market.",
  "Family offices": "Private-office and household appointments for principals who need discretion and standards.",
  "Hospitality sector": "General managers, department heads and pre-opening teams for hotels, resorts and venues.",
  "Real estate": "Brokers, developers and property-management leaders appointed with a clear commercial scorecard.",
};
function expertiseBody(x: { title: string; href: { params?: unknown } }): string {
  const slug = (x.href.params as { slug?: string } | undefined)?.slug;
  const cap = slug ? capabilities.find((c) => c.slug === slug) : undefined;
  return cap?.blurb ?? expertiseCopy[x.title] ?? "See how our consultants approach this area, with named owners and evidence at every step.";
}

function ExploreSection({ o, c }: { o: Opening; c: Copy }) {
  const items = o.expertise.slice(0, 3);
  return (
    <section className="bg-background" data-testid="opening-explore" aria-labelledby="opening-explore-h">
      <div className={`${shell} py-16 sm:py-24`}>
        <Head eyebrow="Related expertise" id="opening-explore-h" title={c.expTitle} />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {items.map((x) => (
            <A key={x.title} href={x.href} className="group flex flex-col overflow-hidden rounded-[1.25rem] bg-[#f3eee6]">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <img src={pickPic(`ex:${o.key}:${x.title}`).image} alt="" loading="lazy" decoding="async" className={`${imgCls} transition-transform duration-700 group-hover:scale-[1.05]`} />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-6 p-7">
                <div>
                  <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-[var(--burgundy)]">{x.kind}</p>
                  <h3 className="mt-4 text-2xl font-display font-normal leading-[1.15] tracking-[-0.015em] xl:text-2xl">{x.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-foreground/70">{expertiseBody(x)}</p>
                </div>
                <ArrowBox />
              </div>
            </A>
          ))}
        </div>

        <div className="mt-16">
          <Head
            eyebrow="Our offices"
            title={c.offTitle}
            intro={c.offIntro}
          />
        </div>
        <ul className="mt-8 grid gap-6 lg:grid-cols-12" data-testid="opening-offices">
          {[
            {
              key: "dubai",
              span: "lg:col-span-7",
              badge: "Headquarters",
              city: "Dubai",
              place: "Port Saeed, Dubai, UAE",
              line: "The owning desk for every mandate: briefs are written here, and the UAE and wider GCC are our first theatre.",
              image: photos.reSkylineDubai,
              facts: [
                [MapPin, "Port Saeed, Dubai"],
                [Phone, "+971 4 582 0202"],
                [Mail, "info@h-hunters.com"],
              ] as [LucideIcon, string][],
              cta: "Visit the Dubai office",
              to: "/contact/dubai",
              min: "min-h-[30rem]",
            },
            {
              key: "london",
              span: "lg:col-span-5",
              badge: "Second desk",
              city: "London",
              place: "London, United Kingdom",
              line: "International search, and household and executive appointments for clients who sit between Europe and the Gulf.",
              image: photos.londonWestminster,
              facts: [
                [MapPin, "London, United Kingdom"],
                [Clock, "By appointment, against a brief"],
                [Mail, "info@h-hunters.com"],
              ] as [LucideIcon, string][],
              cta: "Visit the London office",
              to: "/contact/london",
              min: "min-h-[30rem]",
            },
          ].map((f) => (
            <li key={f.key} className={f.span}>
              <P to={f.to} className={`group relative flex h-full ${f.min} flex-col justify-end overflow-hidden rounded-[1.25rem] bg-black`}>
                <img src={f.image} alt="" loading="lazy" decoding="async" className={`${imgCls} transition-transform duration-700 group-hover:scale-[1.04]`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/5" aria-hidden />
                <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 font-label text-[0.65rem] font-bold uppercase tracking-[0.16em] text-foreground">{f.badge}</span>
                <div className="relative p-6 sm:p-9">
                  <h3 className="font-display text-4xl font-normal leading-[1.05] tracking-[-0.015em] text-white sm:text-5xl">{f.city}</h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-white/85">{f.line}</p>
                  <ul className="mt-6 grid gap-2.5 rounded-[1.25rem] bg-white/10 p-4 text-[0.9rem] text-white backdrop-blur-md sm:grid-cols-2">
                    {f.facts.map(([Icon, text]) => (
                      <li key={text} className="flex items-center gap-3">
                        <Icon className="size-4 shrink-0 text-white/70" aria-hidden />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                  <span className={`${btnWhite} mt-7 w-fit`}>{f.cta} <ArrowRight className="size-4" aria-hidden /></span>
                </div>
              </P>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 9 ───────── Subscribe ───────── */

function SubscribeSection({ o, c }: { o: Opening; c: Copy }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section className="relative overflow-hidden bg-[#140d0e] text-white" data-testid="opening-subscribe" aria-labelledby="opening-subscribe-h">
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-16 px-5 py-16 md:px-8 lg:px-10 lg:py-24">
          <div>
            <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-white/60">{c.sub.eyebrow}</p>
            <h2 id="opening-subscribe-h" className="mt-4 max-w-2xl text-3xl font-display font-normal leading-[1.1] tracking-[-0.015em] sm:text-4xl lg:text-5xl">
              {c.sub.title}
            </h2>
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); if (/.+@.+\..+/.test(email)) setDone(true); }}
            className="max-w-xl"
          >
            <label htmlFor="of-sub" className="text-2xl font-semibold">{c.sub.label}</label>
            {done ? (
              <p className="mt-5 rounded-[1.25rem] border border-white/25 p-4 text-sm text-white/85">Thank you. We will be in touch with the next edition.</p>
            ) : (
              <div className="mt-5 flex overflow-hidden rounded-full border border-white/40 bg-white">
                <input id="of-sub" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" className="min-w-0 flex-1 bg-transparent pl-6 pr-3 py-4 text-sm text-foreground placeholder:text-foreground/50 focus:outline-none" />
                <button type="submit" className="bcg-cta m-1 flex items-center gap-2 rounded-full bg-[var(--burgundy)] px-6 font-label text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[var(--burgundy-light)]">
                  Subscribe <ArrowRight className="size-4" aria-hidden />
                </button>
              </div>
            )}
          </form>
        </div>
        <div className="relative min-h-[18rem] lg:min-h-[26rem]">
          <img src={pickPic(`sub:${o.key}`).image} alt="" loading="lazy" decoding="async" className={imgCls} />
        </div>
      </div>
    </section>
  );
}

/* 10 ───────── Careers ───────── */

function CareersSection({ o, c }: { o: Opening; c: Copy }) {
  return (
    <section className="bg-[#f3eee6]" data-testid="opening-careers">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[18rem] lg:min-h-[24rem]">
          <img src={pickPic(`car:${o.key}`).image} alt="" loading="lazy" decoding="async" className={imgCls} />
        </div>
        <div className="flex flex-col justify-center px-5 py-16 md:px-8 lg:px-16 lg:py-24">
          <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-[var(--burgundy)]">{c.car.eyebrow}</p>
          <h2 className="mt-4 text-4xl font-display font-normal leading-[1.1] tracking-[-0.015em] sm:text-5xl">{c.car.title}</h2>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-foreground/75">
            {c.car.body}
          </p>
          <ul className="mt-8 grid max-w-lg gap-3 text-[0.95rem] text-foreground/80">
            {c.car.bullets.map((t) => (
              <li key={t} className="flex items-start gap-3 rounded-[1rem] bg-white px-4 py-3 shadow-sm"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[var(--burgundy)] text-[0.6rem] text-white" aria-hidden>✓</span>{t}</li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <P to="/talent" className={btnLine}>{c.car.cta} <ArrowUpRight className="size-4" aria-hidden /></P>
            <P to="/contact" className={btnSolid}>Apply today <ArrowUpRight className="size-4" aria-hidden /></P>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 11 ───────── About / promo trio ───────── */

function PromoTrio({ o, c }: { o: Opening; c: Copy }) {
  const tile = (key: string, to: string, eyebrow: string, title: string, label: string, cls: string, dark = false, body = "") => (
    <P to={to} className={`group relative block overflow-hidden rounded-[1.25rem] bg-black ${cls}`}>
      {dark ? null : <img src={pickPic(`promo:${o.key}:${key}`).image} alt="" loading="lazy" decoding="async" className={`${imgCls} transition-transform duration-700 group-hover:scale-[1.04]`} />}
      <div className={dark ? "absolute inset-0 bg-[var(--burgundy)]" : shade} aria-hidden />
      {dark ? <BurgundyWaves tone="dark" density={6} /> : null}
      <div className="relative flex h-full min-h-[inherit] flex-col justify-end p-6 sm:p-9">
        <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-white/75">{eyebrow}</p>
        <h3 className="mt-3 max-w-lg text-2xl font-display font-normal leading-[1.1] tracking-[-0.015em] text-white sm:text-3xl lg:text-4xl">{title}</h3>
        {body ? <p className="mt-4 max-w-md text-base leading-relaxed text-white/85">{body}</p> : null}
        <span className={`${btnWhite} mt-7 w-fit`}>{label} <ArrowRight className="size-4" aria-hidden /></span>
      </div>
    </P>
  );
  return (
    <section className="bg-background" data-testid="opening-promos">
      <div className={`${shell} py-16 sm:py-24`}>
        <div className="grid gap-6 lg:grid-cols-2">
          {tile("a", "/about", c.promo[0]!.eyebrow, c.promo[0]!.title, c.promo[0]!.label, "min-h-[26rem] lg:row-span-2", false, c.promo[0]!.body)}
          {tile("b", "/about", c.promo[1]!.eyebrow, c.promo[1]!.title, c.promo[1]!.label, "min-h-[16rem]", false, c.promo[1]!.body)}
          {tile("c", "/services", c.promo[2]!.eyebrow, c.promo[2]!.title, c.promo[2]!.label, "min-h-[16rem]", true, c.promo[2]!.body)}
        </div>
      </div>
    </section>
  );
}

/** Home page sequence — BCG-style bottom sections. */
export function HomeSequence({ pathname }: { pathname?: string }) {
  const here = useRouterState({ select: (s) => s.location.pathname });
  const path = pathname ?? here;
  const base = getOpening(path);
  const x: Ctx = makeCtx(path, base.subject);
  const c = copyFor(x);
  const o = x.home
    ? base
    : { ...base, mandates: rot(base.mandates, x, "m"), library: rot(base.library, x, "l"), insights: rot(base.insights, x, "i"), expertise: rot(base.expertise, x, "e") };
  const kinds = composeKinds(x);
  const view: Record<string, ReactNode> = {
    collections: <CollectionsSection key="collections" o={o} c={c} />,
    mandates: <MandatesSection key="mandates" o={o} c={c} />,
    method: <MethodStrip key="method" c={c} />,
    library: <LibrarySection key="library" o={o} c={c} />,
    blog: <BlogBanner key="blog" c={c} />,
    insights: <InsightsSection key="insights" o={o} c={c} />,
    institute: <InstituteBanner key="institute" o={o} c={c} />,
    explore: <ExploreSection key="explore" o={o} c={c} />,
    subscribe: <SubscribeSection key="subscribe" o={o} c={c} />,
    careers: <CareersSection key="careers" o={o} c={c} />,
    promo: <PromoTrio key="promo" o={o} c={c} />,
  };
  return (
    <div data-opening={o.key} data-home="bcg">
      <FeedSection key={o.key + o.subject + x.path} o={o} c={c} />
      {kinds.map((k) => view[k])}
    </div>
  );
}
