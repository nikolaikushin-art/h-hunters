import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Pause, Play } from "lucide-react";
import { photos } from "@/lib/photos";
import { BurgundyWaves } from "./firm-chrome";
import { HeroDevices } from "./hero-devices/Stage";

/** NK&CO-structured hero: copy column left, live device stage right (3 iPhones, then 1 iPad, repeating), service band below. */

type Slide = {
  index: string;
  category: string;
  headline: string;
  sub: string;
  cta: { label: string; to: string; params?: Record<string, string> };
};

const slides: Slide[] = [
  {
    index: "01",
    category: "H-Hunters — Institutional Overview",
    headline: "The people behind\nexceptional organisations.",
    sub: "An international professional-services firm across recruitment, executive search, human resources, management consultancy, real estate and private household staffing.",
    cta: { label: "Explore the firm", to: "/about" },
  },
  {
    index: "02",
    category: "Executive Search",
    headline: "Leadership is decided\nlong before the offer.",
    sub: "Confidential, fully mapped retained search for board, C-suite and business-critical appointments across the GCC and international markets.",
    cta: {
      label: "Executive search",
      to: "/capabilities/$slug",
      params: { slug: "executive-search" },
    },
  },
  {
    index: "03",
    category: "Recruitment",
    headline: "Shortlists built\non evidence.",
    sub: "Permanent, contract, volume and international recruitment across corporate, hospitality, real estate and technical functions — verified, not forwarded.",
    cta: { label: "Recruitment services", to: "/services" },
  },
  {
    index: "04",
    category: "Human Resources",
    headline: "A people plan your\nboard can fund.",
    sub: "HR strategy, operating-model design, policy architecture and advisory retainers that connect commercial goals to how the organisation is run.",
    cta: { label: "HR solutions", to: "/hr-solutions" },
  },
  {
    index: "05",
    category: "Management Consultancy",
    headline: "We think. We advise.\nWe execute.",
    sub: "Strategy, structure, performance and growth advisory for businesses professionalising their management layer across the region.",
    cta: { label: "Management consultancy", to: "/management-consultancy" },
  },
  {
    index: "06",
    category: "Strategy & Transformation",
    headline: "Change, designed\nwith discipline.",
    sub: "Growth strategy, market entry, organisation design and workforce transformation — sequenced against capability, not ambition alone.",
    cta: { label: "Digital transformation", to: "/digital-transformation" },
  },
  {
    index: "07",
    category: "Real Estate",
    headline: "Building stronger\nreal estate businesses.",
    sub: "A specialist practice across recruitment, brokerage, property operations, investment advisory, technology and training for property businesses.",
    cta: { label: "Real estate", to: "/real-estate" },
  },
  {
    index: "08",
    category: "Domestic — Private Household",
    headline: "Discretion is a\nprofessional instinct.",
    sub: "Estate managers, house managers, private chefs, butlers, nannies and full residence teams — vetted, referenced and introduced with absolute confidentiality.",
    cta: { label: "Domestic staffing", to: "/domestic-staffing" },
  },
  {
    index: "09",
    category: "Dubai & the UAE",
    headline: "Headquartered\nin Dubai.",
    sub: "A deep understanding of the UAE and wider GCC labour market, its regulation and its international talent flows — applied to every mandate.",
    cta: { label: "Speak with us", to: "/contact" },
  },
  {
    index: "10",
    category: "International Talent — Global Reach",
    headline: "Sourced globally.\nMobilised compliantly.",
    sub: "A genuinely international network spanning Europe, the subcontinent, Southeast Asia, Africa and the Americas, mobilised into the region with care.",
    cta: {
      label: "International recruitment",
      to: "/capabilities/$slug",
      params: { slug: "international-recruitment" },
    },
  },
];

const DURATION = 7000;

type Row = { label: string; to: string; params?: Record<string, string> };
type Group = { eyebrow: string; title: string; to: string; thumb: string; rows: readonly [Row, Row, Row] };
const cap = (label: string, slug: string): Row => ({ label, to: "/capabilities/$slug", params: { slug } });

/** Four rounded service groups; each lists three services as ruled rows. */
const groups: readonly Group[] = [
  {
    eyebrow: "Talent", title: "Search & Hiring", to: "/services", thumb: "/images/studio/studio-rec-leadership.jpg",
    rows: [cap("Executive Search", "executive-search"), cap("Permanent Recruitment", "permanent-recruitment"), cap("International Recruitment", "international-recruitment")],
  },
  {
    eyebrow: "Workforce", title: "People & Payroll", to: "/hr-solutions", thumb: "/images/studio/studio-org-floor.jpg",
    rows: [cap("HR Strategy", "hr-strategy-advisory"), cap("Payroll & WPS", "payroll-management"), cap("Employee Relations", "employee-relations")],
  },
  {
    eyebrow: "Leadership", title: "Advisory & Growth", to: "/management-consultancy", thumb: "/images/studio/studio-rec-boardroom.jpg",
    rows: [cap("Workforce Planning", "workforce-planning"), cap("Leadership Development", "leadership-development"), cap("Executive Coaching", "executive-coaching")],
  },
  {
    eyebrow: "Specialist", title: "Property & Household", to: "/real-estate", thumb: photos.reSkylineDubai,
    rows: [{ label: "Real Estate", to: "/real-estate" }, { label: "Estate Managers", to: "/domestic-staffing" }, { label: "Private Chefs", to: "/domestic-staffing" }],
  },
];

const btn =
  "inline-flex h-[clamp(2.2rem,5vh,2.9rem)] items-center gap-3 whitespace-nowrap !rounded-full px-5 font-label text-[0.74rem] font-medium uppercase tracking-[0.14em] transition-colors xl:px-7 xl:text-[0.8rem]";

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // pointer/focus on the practice cards pauses autoplay
  const running = playing && !held;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const next = useCallback(() => setActive((v) => (v + 1) % slides.length), []);

  useEffect(() => {
    if (!running) return;
    timer.current = setTimeout(next, DURATION);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [active, next, running]);

  const s = slides[active]!;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="H-Hunters practices"
      className="flex flex-col overflow-hidden !bg-[#f5f4f6] lg:h-[calc(100svh-4.9rem)] lg:min-h-[34rem]"
      style={{ backgroundImage: "none" }}
    >
      {/* Edges match the header: same side gap as the top navigation */}
      <div className="grid w-full gap-[0.6rem] !px-[var(--band-gap)] pt-2 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.22fr)] lg:gap-[0.6rem] lg:pb-[0.6rem] lg:pt-[0.5rem]">
        {/* Copy panel — same treatment as the journal banner: burgundy, topographic waves, white pill */}
        <div className="relative flex min-w-0 flex-col overflow-hidden rounded-[1.4rem] bg-burgundy p-5 text-white sm:p-7 lg:h-full lg:min-h-0 lg:p-[clamp(1.1rem,min(2.2vw,3.4vh),2.6rem)]">
          <BurgundyWaves tone="dark" density={11} />
          <div className="relative flex min-h-0 flex-1 flex-col justify-center">
            <p key={`cat-${active}`} className="fade-up font-label text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/70">
              {s.category}
            </p>
            <h1
              key={`h-${active}`}
              className="fade-up mt-3 whitespace-pre-line font-display text-[2.2rem] font-normal leading-[1.04] tracking-[-0.01em] text-white sm:text-[3rem] lg:mt-[clamp(.5rem,1.6vh,1rem)] lg:text-[clamp(2rem,min(3.5vw,6.6vh),4.4rem)]"
            >
              {s.headline}
            </h1>
            <p key={`sub-${active}`} className="fade-up mt-4 max-w-[38rem] text-[0.98rem] !leading-[1.5] text-white/85 lg:mt-[clamp(.5rem,1.8vh,1.2rem)] lg:!text-[clamp(.9rem,min(1.08vw,2.5vh),1.25rem)]" style={{ animationDelay: "120ms" }}>
              {s.sub}
            </p>
            <div key={`cta-${active}`} className="fade-up mt-5 flex flex-wrap gap-3 lg:mt-[clamp(.6rem,2.2vh,1.5rem)]" style={{ animationDelay: "200ms" }}>
              <Link
                to={s.cta.to}
                {...(s.cta.params ? { params: s.cta.params } : {})}
                data-testid="hero-primary-cta"
                className={`${btn} border border-white bg-white text-burgundy hover:bg-white/90`}
              >
                Explore the practice <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link to="/contact" className={`${btn} border border-white/50 text-white hover:border-white hover:bg-white/10`}>
                Discuss your mandate
              </Link>
            </div>
          </div>

          {/* Slide rail */}
          <div className="relative mt-5 shrink-0 border-t border-white/20 pt-3 lg:mt-[clamp(.5rem,2vh,1.5rem)]">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause slides" : "Play slides"}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:bg-white/10"
              >
                {playing ? <Pause className="h-3.5 w-3.5" fill="currentColor" /> : <Play className="h-3.5 w-3.5" fill="currentColor" />}
              </button>
              <span className="font-label text-[0.8rem] tabular-nums text-white/70">{s.index}</span>
              <div className="flex flex-1 items-center gap-1" role="tablist" aria-label="Slides">
                {slides.map((sl, i) => (
                  <button
                    key={sl.index}
                    role="tab"
                    aria-selected={i === active}
                    aria-label={sl.category}
                    data-testid={`hero-dot-${i}`}
                    onClick={() => setActive(i)}
                    className="group relative h-6 flex-1"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/25" aria-hidden />
                    <span className="absolute left-0 top-1/2 h-px -translate-y-1/2 bg-white/80" style={{ width: i <= active ? "100%" : "0%" }} aria-hidden />
                    {i === active && (
                      <span
                        key={`bar-${active}-${running}`}
                        className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 origin-left bg-white"
                        style={{ width: "100%", animation: running ? `barGrow ${DURATION}ms linear` : undefined }}
                        aria-hidden
                      />
                    )}
                  </button>
                ))}
              </div>
              <span className="font-label text-[0.8rem] tabular-nums text-white/70">{String(slides.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>

        {/* Device stage: three iPhones (one practice each), then one iPad 13", repeating. Every screen is a working app. */}
        <div
          className="relative min-h-0 min-w-0 aspect-[4/5] min-[560px]:aspect-[16/11] lg:aspect-auto lg:h-full"
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <HeroDevices />
        </div>
      </div>

      {/* Four groups, three small photo tiles each */}
      <div className="shrink-0 !px-[var(--band-gap)] pb-3 pt-[0.6rem] lg:pb-[0.7rem] lg:pt-0">
        <ul className="grid grid-cols-1 gap-[0.6rem] min-[520px]:grid-cols-2 lg:grid-cols-4" aria-label="All services">
          {groups.map((g, gi) => (
            <li key={g.title} className="min-w-0">
              <div className="flex h-full flex-col overflow-hidden rounded-[1.1rem] border border-burgundy/25 bg-white px-3 pt-3 lg:h-[clamp(9.5rem,24vh,14rem)]">
                <Link to={g.to} className="group/t flex shrink-0 items-center gap-2.5 pb-2.5 hover:text-burgundy">
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[0.8rem] bg-ink">
                    <img src={g.thumb} alt="" loading="eager" decoding="async" className="no-reveal absolute inset-0 h-full w-full object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-label text-[0.62rem] font-semibold uppercase leading-none tracking-[0.16em] text-burgundy">{g.eyebrow}</span>
                    <span className="mt-1 block font-display text-[clamp(1rem,1.5vw,1.2rem)] font-normal leading-[1.1] text-foreground group-hover/t:text-burgundy">{g.title}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/t:translate-x-0.5" aria-hidden />
                </Link>
                <ul className={`flex min-h-0 flex-1 flex-col border-t border-burgundy/60 ${gi === groups.length - 1 ? "lg:pr-12" : ""}`}>
                  {g.rows.map((r) => (
                    <li key={r.label} className="flex min-h-[2.4rem] flex-1 border-b border-burgundy/35 last:border-b-0 lg:min-h-0">
                      <Link
                        to={r.to}
                        {...(r.params ? { params: r.params } : {})}
                        className="group/row flex w-full items-center justify-between gap-3 text-[0.82rem] leading-tight text-foreground/90 transition-colors hover:text-burgundy"
                      >
                        <span className="min-w-0">{r.label}</span>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-burgundy/70 transition-transform group-hover/row:translate-x-0.5" strokeWidth={1.8} aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
