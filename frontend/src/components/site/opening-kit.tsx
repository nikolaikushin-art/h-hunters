import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { pickPic } from "./pool";
import { BurgundyWaves } from "./firm-chrome";
import { HomeSequence } from "./home-sequence";
import {
  feed,
  feedMarkets,
  feedPractices,
  feedSectors,
  getOpening,
  markets,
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

const btn =
  "inline-flex items-center gap-3 rounded-full bg-burgundy px-7 py-4 font-label text-[0.72rem] font-bold uppercase tracking-[0.16em] text-burgundy-foreground transition-colors hover:bg-burgundy-light";
const btnLight =
  "inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-label text-[0.72rem] font-bold uppercase tracking-[0.16em] text-burgundy transition-colors hover:bg-white/85";
const btnLine =
  "inline-flex items-center gap-3 rounded-full border border-current px-7 py-4 font-label text-[0.72rem] font-bold uppercase tracking-[0.16em] transition-colors hover:bg-foreground hover:text-background";
const tint = "bg-[oklch(0.955_0.02_14)]";

/** Eyebrow + serif headline + burgundy rule + intro — the house section opener. */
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
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
      <div className="max-w-3xl">
        <p className={dark ? "eyebrow-invert" : "eyebrow !text-burgundy"}>{eyebrow}</p>
        <h2
          id={id}
          className={`mt-5 font-display text-4xl leading-[1.08] sm:text-5xl ${dark ? "text-white" : ""}`}
        >
          {title}
        </h2>
        <span className="rule-gold mt-7" aria-hidden />
        {intro ? (
          <p
            className={`mt-7 max-w-2xl text-base leading-relaxed ${dark ? "text-white/65" : "text-muted-foreground"}`}
          >
            {intro}
          </p>
        ) : null}
      </div>
      {link ? (
        <P
          to={link.to}
          className={`inline-flex items-center gap-2 border-b pb-1 font-label text-[0.72rem] font-bold uppercase tracking-[0.18em] ${dark ? "border-white/60 text-white hover:border-burgundy-bright hover:text-burgundy-bright" : "border-foreground hover:border-burgundy hover:text-burgundy"}`}
        >
          {link.label}
          <ArrowUpRight className="size-4" aria-hidden />
        </P>
      ) : null}
    </div>
  );
}

const imgCls = "absolute inset-0 h-full w-full object-cover";
const shade = "absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10";

/* 1 ───────── Filterable feed ───────── */

const selectCls =
  "h-12 min-w-[9rem] rounded-full border border-border bg-background px-5 pr-9 font-label text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy";

function FeedSection({ o }: { o: Opening }) {
  const [practice, setPractice] = useState(o.defaultPractice);
  const [market, setMarket] = useState("");
  const [sector, setSector] = useState("");
  const [research, setResearch] = useState(false);
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(8);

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

  const reset = () => {
    setPractice("");
    setMarket("");
    setSector("");
    setResearch(false);
    setQ("");
  };

  return (
    <section className="bg-background" data-testid="opening-feed" aria-labelledby="opening-feed-h">
      <div className={`${shell} py-16 sm:py-24`}>
        <Head
          eyebrow="Latest thinking"
          id="opening-feed-h"
          title={o.feedTitle}
          intro="Briefings, practice notes and research from our consultants. Filter by practice, market or sector."
        />

        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="mt-10 flex flex-wrap items-center gap-3 border-y border-border py-5"
        >
          <label className="sr-only" htmlFor="of-practice">Practice</label>
          <select id="of-practice" className={selectCls} value={practice} onChange={(e) => setPractice(e.target.value)}>
            <option value="">All practices</option>
            {feedPractices.map((x) => (<option key={x}>{x}</option>))}
          </select>
          <label className="sr-only" htmlFor="of-market">Market</label>
          <select id="of-market" className={selectCls} value={market} onChange={(e) => setMarket(e.target.value)}>
            <option value="">All markets</option>
            {feedMarkets.map((x) => (<option key={x}>{x}</option>))}
          </select>
          <label className="sr-only" htmlFor="of-sector">Sector</label>
          <select id="of-sector" className={selectCls} value={sector} onChange={(e) => setSector(e.target.value)}>
            <option value="">All sectors</option>
            {feedSectors.map((x) => (<option key={x}>{x}</option>))}
          </select>
          <button
            type="button"
            role="switch"
            aria-checked={research}
            onClick={() => setResearch((v) => !v)}
            className="flex h-12 items-center gap-3 border border-border px-4 font-label text-sm rounded-full"
          >
            <span className={`relative h-5 w-9 rounded-full transition-colors ${research ? "bg-burgundy" : "bg-muted"}`} aria-hidden>
              <span className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-all ${research ? "left-[1.1rem]" : "left-0.5"}`} />
            </span>
            Research
          </button>
          <div className="flex h-12 min-w-[14rem] flex-1 overflow-hidden border border-burgundy/60">
            <label className="sr-only" htmlFor="of-q">Find an article</label>
            <input
              id="of-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Find an article…"
              className="min-w-0 flex-1 bg-background px-4 text-sm focus:outline-none"
            />
            <span className="grid w-12 place-items-center bg-burgundy text-burgundy-foreground" aria-hidden>
              <Search className="size-4" />
            </span>
          </div>
        </form>

        {items.length === 0 ? (
          <div className="mt-12 border border-dashed border-border p-10 text-center rounded-[1.25rem]">
            <p className="font-display text-xl">No articles match those filters.</p>
            <button onClick={reset} className="mt-4 border-b-2 border-foreground font-label text-sm font-bold hover:text-burgundy">
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {items.slice(0, shown).map((f) => {
                const pic = pickPic(`feed:${f.title}`);
                return (
                  <article key={f.title} className="group">
                    <P to={f.to} className="block">
                      <div className="aspect-[16/10] overflow-hidden bg-muted">
                        <img src={pic.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                      </div>
                      <p className="eyebrow !text-burgundy mt-5">{f.kind} · {fmt(f.date)}</p>
                      <h3 className="mt-3 font-display text-xl leading-snug group-hover:text-burgundy">{f.title}</h3>
                      <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-muted-foreground">{f.excerpt}</p>
                    </P>
                  </article>
                );
              })}
            </div>
            {items.length > shown ? (
              <div className="mt-14 flex justify-center">
                <button onClick={() => setShown((n) => n + 4)} className={btnLine}>
                  Show more articles
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}

/* 2 ───────── Featured collections (dark rail) ───────── */

function CollectionsSection({ o }: { o: Opening }) {
  return (
    <section className="surface-ink" data-testid="opening-collections" aria-labelledby="opening-collections-h">
      <div className={`${shell} py-16 sm:py-24`}>
        <Head
          dark
          eyebrow="Featured collections"
          id="opening-collections-h"
          title="Campaigns and collections"
          intro={`Curated reading across ${o.subject.toLowerCase()} and the practices around it.`}
        />
        <div className="mt-12 flex snap-x gap-px overflow-x-auto bg-white/10 pb-px lg:grid lg:grid-cols-5 lg:overflow-visible">
          <P
            to="/sectors"
            className="group relative flex min-h-[30rem] min-w-[17rem] snap-start flex-col justify-between bg-burgundy p-7 lg:min-w-0"
          >
            <p className="eyebrow-invert !text-white/70">Report collection</p>
            <div>
              <h3 className="font-display text-3xl leading-tight text-white">Executive perspectives</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                Our consultants’ view on the appointments, structures and markets that matter most to boards and owners.
              </p>
              <span className="mt-8 grid size-12 place-items-center bg-white text-burgundy transition-transform group-hover:translate-x-1 rounded-full">
                <ArrowRight className="size-5" aria-hidden />
              </span>
            </div>
          </P>
          {o.library.slice(0, 4).map((t) => (
            <A key={t.title} href={t.href} className="group relative block min-h-[30rem] min-w-[17rem] snap-start overflow-hidden bg-black lg:min-w-0">
              <img src={pickPic(`col:${o.key}:${t.title}`).image} alt="" loading="lazy" decoding="async" className={`${imgCls} transition-transform duration-700 group-hover:scale-[1.04]`} />
              <div className={shade} aria-hidden />
              <div className="relative flex h-full min-h-[30rem] flex-col justify-between p-7">
                <p className="eyebrow-invert !text-white/80">Practice</p>
                <h3 className="font-display text-3xl leading-tight text-white">{t.title}</h3>
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3 ───────── Mandates (client impact) ───────── */

function MandatesSection({ o }: { o: Opening }) {
  const [a, b, c] = o.mandates;
  if (!a || !b || !c) return null;
  const pa = pickPic(`mandate:${o.key}:a`);
  const pb = pickPic(`mandate:${o.key}:b`);
  const small = [
    { m: b, p: pb },
    { m: c, p: pickPic(`mandate:${o.key}:c`) },
  ];
  return (
    <section className={tint} data-testid="opening-mandates" aria-labelledby="opening-mandates-h">
      <div className={`${shell} py-16 sm:py-24`}>
        <Head
          eyebrow="Client impact"
          id="opening-mandates-h"
          title="Mandates in practice"
          intro="Anonymised examples of how we have worked with clients. Details are shared in conversation."
          link={{ label: "Discuss a mandate", to: "/contact" }}
        />
        <div className="mt-12 grid gap-px bg-border lg:grid-cols-12">
          <article className="group relative overflow-hidden bg-black lg:col-span-8 lg:min-h-[36rem] rounded-[1.25rem]">
            <img src={pa.image} alt="" loading="lazy" decoding="async" className={`${imgCls} transition-transform duration-700 group-hover:scale-[1.03]`} />
            <div className={shade} aria-hidden />
            <div className="relative flex h-full min-h-[30rem] items-end p-6 sm:p-10">
              <div className="max-w-xl bg-[oklch(0.16_0.02_16/0.82)] p-7 backdrop-blur-md sm:p-9 rounded-[1.25rem]">
                <p className="eyebrow-invert">{a.tag}</p>
                <h3 className="mt-4 font-display text-2xl leading-tight text-white sm:text-3xl">{a.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-white/70">{a.body}</p>
                <P to={a.to} className={`${btn} mt-7`}>Learn more <ArrowRight className="size-4" aria-hidden /></P>
              </div>
            </div>
          </article>
          <div className="grid gap-px lg:col-span-4">
            {small.map(({ m, p }, i) => (
              <article key={m.title} className={`relative flex min-h-[18rem] flex-col justify-between overflow-hidden p-7 ${i === 0 ? "bg-white" : "bg-burgundy text-white"}`}>
                <img src={p.image} alt="" loading="lazy" decoding="async" className={`${imgCls} opacity-[0.12]`} />
                <div className="relative">
                  <p className={i === 0 ? "eyebrow !text-burgundy" : "eyebrow-invert !text-white/70"}>{m.tag}</p>
                  <h3 className="mt-4 font-display text-2xl leading-tight">{m.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${i === 0 ? "text-muted-foreground" : "text-white/75"}`}>{m.body}</p>
                </div>
                <P to={m.to} className={`relative mt-6 inline-flex w-fit items-center gap-2 border-b pb-1 font-label text-[0.72rem] font-bold uppercase tracking-[0.18em] ${i === 0 ? "border-foreground hover:text-burgundy" : "border-white hover:text-white/70"}`}>
                  Learn more <ArrowRight className="size-4" aria-hidden />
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

function LibrarySection({ o }: { o: Opening }) {
  return (
    <section className="bg-background" data-testid="opening-library" aria-labelledby="opening-library-h">
      <div className={`${shell} py-16 sm:py-24`}>
        <Head
          eyebrow="Practice library"
          id="opening-library-h"
          title="Services built for the situations clients bring us most"
          intro="Choose a practice below, or browse the full range."
          link={{ label: "Explore all practices", to: "/services" }}
        />
        <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {o.library.map((t) => (
            <A key={t.title} href={t.href} className="group relative block min-h-[28rem] overflow-hidden bg-black sm:min-h-[32rem]">
              <img src={pickPic(`lib:${o.key}:${t.title}`).image} alt="" loading="lazy" decoding="async" className={`${imgCls} transition-transform duration-700 group-hover:scale-[1.04]`} />
              <div className={shade} aria-hidden />
              <div className="relative flex h-full min-h-[28rem] flex-col justify-between p-7 sm:min-h-[32rem]">
                <span className="inline-flex w-fit items-center gap-2 bg-white px-3 py-2 font-label text-[0.62rem] font-bold uppercase tracking-[0.16em] text-foreground rounded-full">
                  <span className="size-1.5 bg-burgundy" aria-hidden /> H-Hunters practice
                </span>
                <div>
                  <h3 className="font-display text-2xl leading-tight text-white sm:text-3xl">{t.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{t.line}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-label text-[0.72rem] font-bold uppercase tracking-[0.18em] text-white group-hover:text-burgundy-bright">
                    View practice <ArrowRight className="size-4" aria-hidden />
                  </span>
                </div>
              </div>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5 ───────── Blog banner ───────── */

function BlogBanner() {
  return (
    <section className="relative overflow-hidden bg-burgundy text-white" data-testid="opening-blog">
      <BurgundyWaves tone="dark" density={8} />
      <div className={`${shell} relative grid items-end gap-10 py-16 sm:py-20 lg:grid-cols-12`}>
        <div className="lg:col-span-6">
          <p className="eyebrow-invert !text-white/70">The H-Hunters journal</p>
          <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">The Search Notes: our official journal</h2>
          <span className="rule-gold mt-7" aria-hidden />
        </div>
        <div className="lg:col-span-6">
          <p className="max-w-xl text-base leading-relaxed text-white/80">
            At the intersection of hiring, advisory and property, our consultants write about the appointments and markets shaping business in the Gulf and beyond.
          </p>
          <P to="/sectors" className={`${btnLight} mt-8`}>Visit the journal <ArrowRight className="size-4" aria-hidden /></P>
        </div>
      </div>
    </section>
  );
}

/* 6 ───────── News and insights ───────── */

function InsightsSection({ o }: { o: Opening }) {
  return (
    <section className="bg-background" data-testid="opening-insights" aria-labelledby="opening-insights-h">
      <div className={`${shell} py-16 sm:py-24`}>
        <Head
          eyebrow="News and insights"
          id="opening-insights-h"
          title="What leaders are asking us now"
          intro="Current thinking on the questions facing leaders and owners in the region, written by the consultants who do the work."
        />
        <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {o.insights.map((t) => (
            <P key={t.title} to={t.to} className="group relative block min-h-[32rem] overflow-hidden bg-black">
              <img src={pickPic(`ins:${o.key}:${t.title}`).image} alt="" loading="lazy" decoding="async" className={`${imgCls} transition-transform duration-700 group-hover:scale-[1.04]`} />
              <div className="relative flex h-full min-h-[32rem] flex-col justify-between p-5">
                <span className="w-fit border border-white/70 bg-black/45 px-3.5 py-2 font-label text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md rounded-full">
                  {t.tag}
                </span>
                <div className="bg-[oklch(0.16_0.02_16/0.82)] p-6 backdrop-blur-md rounded-[1.25rem]">
                  <p className="eyebrow-invert">Article · {t.date}</p>
                  <h3 className="mt-3 font-display text-xl leading-snug text-white group-hover:text-burgundy-bright">{t.title}</h3>
                </div>
              </div>
            </P>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7 ───────── Institute banner (image band) ───────── */

function InstituteBanner({ o }: { o: Opening }) {
  return (
    <section className="relative overflow-hidden surface-ink" data-testid="opening-institute">
      <img src={pickPic(`inst:${o.key}`).image} alt="" loading="lazy" decoding="async" className={`${imgCls} opacity-40`} />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" aria-hidden />
      <div className={`${shell} relative grid items-end gap-10 py-20 sm:py-24 lg:grid-cols-12`}>
        <div className="lg:col-span-6">
          <p className="eyebrow-invert">Research &amp; standards</p>
          <h2 className="mt-5 font-display text-4xl leading-[1.08] text-white sm:text-5xl">The H-Hunters Talent Institute</h2>
          <span className="rule-gold mt-7" aria-hidden />
        </div>
        <div className="lg:col-span-6">
          <p className="max-w-xl text-base leading-relaxed text-white/75">
            Working with employers, assessors and sector specialists, the Institute turns what we see across thousands of appointments into evidence leaders can act on.
          </p>
          <P to="/sectors" className={`${btn} mt-8`}>Discover what’s next <ArrowRight className="size-4" aria-hidden /></P>
        </div>
      </div>
    </section>
  );
}

/* 8 ───────── Related expertise + markets ───────── */

function ExploreSection({ o }: { o: Opening }) {
  const [lead, ...rest] = o.expertise;
  return (
    <section className="bg-background" data-testid="opening-explore" aria-labelledby="opening-explore-h">
      <div className={`${shell} py-16 sm:py-24`}>
        <Head eyebrow="Related expertise" id="opening-explore-h" title="Explore related expertise" />
        {lead ? (
          <div className="mt-12 grid gap-px bg-border lg:grid-cols-2">
            <A href={lead.href} className="group grid bg-muted sm:grid-cols-2 lg:min-h-[26rem]">
              <div className="flex flex-col justify-between p-8 sm:p-10">
                <span className="eyebrow !text-burgundy">{lead.kind}</span>
                <h3 className="mt-10 font-display text-3xl leading-tight group-hover:text-burgundy sm:text-4xl">{lead.title}</h3>
              </div>
              <div className="overflow-hidden">
                <img src={pickPic(`ex:${o.key}:${lead.title}`).image} alt="" loading="lazy" decoding="async" className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] sm:h-full" />
              </div>
            </A>
            <div className="grid gap-px">
              {rest.slice(0, 2).map((x) => (
                <A key={x.title} href={x.href} className="group grid bg-muted sm:grid-cols-2">
                  <div className="flex flex-col justify-between p-7">
                    <span className="eyebrow !text-burgundy">{x.kind}</span>
                    <h3 className="mt-6 font-display text-2xl leading-tight group-hover:text-burgundy">{x.title}</h3>
                  </div>
                  <div className="overflow-hidden">
                    <img src={pickPic(`ex:${o.key}:${x.title}`).image} alt="" loading="lazy" decoding="async" className="h-44 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] sm:h-full" />
                  </div>
                </A>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-24">
          <Head eyebrow="International reach" title="Explore other markets" intro="We work across the Gulf, the UK, Europe and Asia. Choose a market to speak to the team covering it." />
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-px bg-border sm:grid-cols-3 lg:grid-cols-5">
          {markets.map((m) => (
            <li key={m.name} className="bg-background">
              <P to={m.to} className="group block">
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                  <img src={pickPic(`mk:${m.name}`).image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <span className="flex items-center justify-between px-4 py-4 font-label text-[0.72rem] font-bold uppercase tracking-[0.16em] group-hover:text-burgundy">
                  {m.name}
                  <ArrowUpRight className="size-4 text-burgundy" aria-hidden />
                </span>
              </P>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 9 ───────── Subscribe (featured insights) ───────── */

function SubscribeSection({ o }: { o: Opening }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section className="relative overflow-hidden surface-ink" data-testid="opening-subscribe" aria-labelledby="opening-subscribe-h">
      <div className="grid lg:grid-cols-2">
        <div className={`flex flex-col justify-between gap-16 px-5 py-16 md:px-8 lg:px-10 lg:py-24`}>
          <div>
            <p className="eyebrow-invert">Featured insights</p>
            <h2 id="opening-subscribe-h" className="mt-5 max-w-xl font-display text-4xl leading-[1.1] text-white sm:text-5xl">
              Our most considered thinking on hiring, leadership and the region’s markets
            </h2>
            <span className="rule-gold mt-7" aria-hidden />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (/.+@.+\..+/.test(email)) setDone(true);
            }}
            className="max-w-xl"
          >
            <label htmlFor="of-sub" className="font-display text-xl text-white">Get the latest insights delivered to you</label>
            {done ? (
              <p className="mt-5 border border-white/20 p-4 text-sm text-white/80">Thank you. We will be in touch with the next edition.</p>
            ) : (
              <div className="mt-5 flex border border-white/30">
                <input
                  id="of-sub"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  className="min-w-0 flex-1 bg-transparent px-4 py-4 text-sm text-white placeholder:text-white/45 focus:outline-none"
                />
                <button type="submit" className="flex items-center gap-2 bg-burgundy px-6 font-label text-[0.72rem] font-bold uppercase tracking-[0.16em] text-white hover:bg-burgundy-light">
                  Subscribe <ArrowRight className="size-4" aria-hidden />
                </button>
              </div>
            )}
          </form>
        </div>
        <div className="relative min-h-[22rem] lg:min-h-full">
          <img src={pickPic(`sub:${o.key}`).image} alt="" loading="lazy" decoding="async" className={imgCls} />
          <div className="absolute inset-y-0 left-0 w-1 bg-burgundy" aria-hidden />
        </div>
      </div>
    </section>
  );
}

/* 10 ───────── Careers ───────── */

function CareersSection({ o }: { o: Opening }) {
  return (
    <section className={tint} data-testid="opening-careers">
      <div className="grid lg:grid-cols-2">
        <div className="px-5 py-16 md:px-8 lg:px-10 lg:py-24">
          <p className="eyebrow !text-burgundy">H-Hunters careers</p>
          <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">Go beyond the expected</h2>
          <span className="rule-gold mt-7" aria-hidden />
          <p className="mt-7 max-w-lg text-base leading-relaxed text-foreground/75">
            We help clients make the appointments that change their business, and we look for people who want to do the same work well. Join us.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <P to="/talent" className={btnLine}>Explore careers <ArrowUpRight className="size-4" aria-hidden /></P>
            <P to="/contact" className={btn}>Apply today <ArrowUpRight className="size-4" aria-hidden /></P>
          </div>
        </div>
        <div className="relative min-h-[22rem]">
          <img src={pickPic(`car:${o.key}`).image} alt="" loading="lazy" decoding="async" className={imgCls} />
          <div className="absolute inset-y-0 left-0 w-1 bg-burgundy" aria-hidden />
        </div>
      </div>
    </section>
  );
}

/* 11 ───────── About / promo trio ───────── */

function PromoTrio({ o }: { o: Opening }) {
  const tile = (key: string, to: string, eyebrow: string, title: string, cta: string, cls: string, dark = false, body = "") => (
    <P to={to} className={`group relative block overflow-hidden bg-black ${cls}`}>
      {dark ? null : <img src={pickPic(`promo:${o.key}:${key}`).image} alt="" loading="lazy" decoding="async" className={`${imgCls} transition-transform duration-700 group-hover:scale-[1.04]`} />}
      <div className={dark ? "absolute inset-0 bg-[oklch(0.16_0.02_16)]" : shade} aria-hidden />
      {dark ? <BurgundyWaves tone="dark" density={6} /> : null}
      <div className="relative flex h-full min-h-[inherit] flex-col justify-end p-7 sm:p-9">
        <p className="eyebrow-invert">{eyebrow}</p>
        <h3 className="mt-4 max-w-md font-display text-3xl leading-[1.1] text-white sm:text-4xl">{title}</h3>
        {body ? <p className="mt-4 max-w-md text-base leading-relaxed text-white/85">{body}</p> : null}
        <span className={`${btn} mt-7 w-fit`}>{cta} <ArrowRight className="size-4" aria-hidden /></span>
      </div>
    </P>
  );
  return (
    <section className="bg-background" data-testid="opening-promos">
      <div className={`${shell} py-16 sm:py-24`}>
        <div className="grid gap-px bg-border lg:grid-cols-2">
          {tile("a", "/about", "About H-Hunters", "Where search discipline meets commercial judgement", "See how we work", "min-h-[32rem] lg:row-span-2", false, "Named owners, written scorecards and evidence a board can rely on. See how a mandate runs from brief to appointment, and who is accountable at each step.")}
          {tile("b", "/about", "Our people", "Seeing the whole mandate: how our consultants decide", "Meet the team", "min-h-[15.5rem]", false, "The partners and consultants behind every search, and how they weigh evidence before they recommend.")}
          {tile("c", "/services", "Our practices", "The H-Hunters practice library", "Explore", "min-h-[15.5rem]", true, "Recruitment, real estate, consultancy and household staffing: every practice, capability and sector brief in one place.")}
        </div>
      </div>
    </section>
  );
}

/** Opening sequence of every page: one BCG-style sequence shared with the home page. */
export function OpeningSequence({ pathname }: { pathname?: string }) {
  return pathname === undefined ? <HomeSequence /> : <HomeSequence pathname={pathname} />;
}
