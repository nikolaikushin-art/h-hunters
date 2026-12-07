import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { leaders } from "@/lib/leadership";

/**
 * Senior leadership — presented as an institutional board, not as employee cards.
 * Two deliberately different compositions so the section never repeats across pages.
 */

/* ── Full board presentation: dark, layered, one principal + two seats ── */
export function SeniorLeadershipBoard() {
  const [principal, ...rest] = leaders;
  if (!principal) return null;
  return (
    <section className="surface-ink" data-testid="leadership-board">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-28">
        <div className="flex flex-col gap-6 border-b border-white/12 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow-invert">Senior management</p>
            <h2 className="mt-4 max-w-[18ch] font-display text-3xl leading-[1.06] text-ink-foreground sm:text-5xl">
              The people who still sign the shortlist.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-ink-muted">
            Leadership at H-Hunters is a working desk in Dubai, not a masthead. Each name below
            takes a brief, carries a mandate and answers for the appointment.
          </p>
        </div>

        {/* Principal — large editorial split */}
        <article
          className="group mt-14 grid items-stretch gap-0 border border-white/12 md:grid-cols-12"
          data-testid={`leader-${principal.index}`}
        >
          <figure className="relative aspect-[4/5] overflow-hidden md:col-span-5 md:aspect-auto">
            <img loading="lazy" decoding="async"
              src={principal.portrait}
              alt={`${principal.name} — ${principal.position}`}
              className="absolute inset-0 h-full w-full object-cover object-top grayscale transition-[filter,transform] duration-700 group-hover:grayscale-0 group-hover:scale-[1.02]"
            />
          </figure>
          <div className="flex flex-col justify-center px-6 py-12 sm:px-12 md:col-span-7">
            <span className="font-display text-6xl leading-none text-burgundy-bright/70">
              {principal.index}
            </span>
            <span className="rule-gold mt-6" aria-hidden />
            <h3 className="mt-7 font-display text-4xl text-ink-foreground sm:text-5xl">
              {principal.name}
            </h3>
            <p className="mt-3 font-label text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-burgundy-bright">
              {principal.position}
            </p>
            <p className="mt-8 max-w-md text-base leading-8 text-ink-muted">
              Founder of the house. The standard that opens every mandate — a written brief, evidence
              before charm, and a name the firm will still defend in month twelve — begins at this
              desk and is enforced from it.
            </p>
            <p className="mt-8 text-[0.66rem] uppercase tracking-[0.22em] text-ink-muted/70">
              {principal.desk}
            </p>
          </div>
        </article>

        {/* Two seats — portrait panels */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((leader) => (
            <article
              key={leader.name}
              className="group grid grid-cols-[7.5rem_1fr] items-stretch border border-white/12 sm:grid-cols-[10rem_1fr]"
              data-testid={`leader-${leader.index}`}
            >
              <figure className="relative overflow-hidden">
                <img loading="lazy" decoding="async"
                  src={leader.portrait}
                  alt={`${leader.name} — ${leader.position}`}
                  className="absolute inset-0 h-full w-full object-cover object-top grayscale transition-[filter] duration-700 group-hover:grayscale-0"
                />
              </figure>
              <div className="flex flex-col justify-center px-5 py-8 sm:px-8">
                <span className="font-display text-2xl leading-none text-burgundy-bright/70">
                  {leader.index}
                </span>
                <h3 className="mt-4 font-display text-2xl text-ink-foreground sm:text-3xl">
                  {leader.name}
                </h3>
                <p className="mt-2 font-label text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-burgundy-bright">
                  {leader.position}
                </p>
                <p className="mt-5 text-[0.62rem] uppercase tracking-[0.2em] text-ink-muted/70">
                  {leader.desk}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Compact roster: light, editorial, staggered — for the About overview ── */
export function SeniorLeadershipRoster() {
  return (
    <section className="bg-background" data-testid="leadership-roster">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-20 sm:py-24">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow">Senior management &amp; founders</p>
            <h2 className="mt-4 max-w-[16ch] font-display text-3xl leading-[1.06] sm:text-5xl">
              A named desk you can reach.
            </h2>
          </div>
          <p className="text-sm leading-7 text-muted-foreground md:col-span-5">
            The firm is led from Dubai by the people who built it. No anonymous bench, no committee
            behind a mandate — the person you meet is the person who answers for the work.
          </p>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-3">
          {leaders.map((leader, i) => (
            <article
              key={leader.name}
              className={`group ${i === 1 ? "sm:mt-12" : i === 2 ? "sm:mt-24" : ""}`}
              data-testid={`roster-${leader.index}`}
            >
              <figure className="relative aspect-[4/5] overflow-hidden border border-foreground/10">
                <img loading="lazy" decoding="async"
                  src={leader.portrait}
                  alt={`${leader.name} — ${leader.position}`}
                  className="absolute inset-0 h-full w-full object-cover object-top grayscale transition-[filter,transform] duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 bg-burgundy px-3 py-1.5 font-display text-sm text-burgundy-foreground rounded-full">
                  {leader.index}
                </span>
              </figure>
              <h3 className="mt-6 font-display text-2xl">{leader.name}</h3>
              <p className="mt-2 font-label text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-burgundy">
                {leader.position}
              </p>
              <p className="mt-3 text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                {leader.desk}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-16 border-t border-foreground/10 pt-8">
          <Link
            to="/about/$slug"
            params={{ slug: "leadership" }}
            className="group inline-flex items-center gap-2 font-label text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-burgundy"
            data-testid="leadership-roster-link"
          >
            The full leadership desk
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
