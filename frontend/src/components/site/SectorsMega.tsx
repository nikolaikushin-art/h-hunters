import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { SocialIcons } from "./Socials";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import type { MenuDef } from "@/lib/navigation";

/**
 * Unique call-to-action per column — each one says something different and
 * never repeats the column heading. A column can override via `cta` in navigation.ts.
 */
export const columnCta: Record<string, string> = {
  // HR Solutions
  "HR Strategy & Structure": "Plan the structure",
  "People & Performance": "Lift performance",
  "Payroll & Compliance": "Stay compliant",
  "Operations & Technology": "Streamline operations",
  // Recruitment
  "Search & Selection": "Start a search",
  "Scale & Reach": "Grow your team",
  "Market Needs": "Hire for your sector",
  "For You": "Find your next role",
  // Consultancy
  "Strategy & Management": "Shape the strategy",
  "Structure & Foundation": "Build the foundation",
  "Transformation & Growth": "Drive the change",
  "Capability Building": "Develop your people",
  // Real Estate
  "Talent Acquisition": "Hire property talent",
  "Operations & Sales": "Strengthen delivery",
  "Strategy & Growth": "Plan your growth",
  // Domestic
  "Household Management": "Run the household",
  "Culinary & Service": "Set the table",
  "Family & Care": "Care for the family",
  "Estate & Security": "Protect the estate",
  // Sectors
  "Built Environment": "Build with experts",
  "Financial & Professional Services": "Meet finance leaders",
  "Consumer, Technology & Industry": "Back the innovators",
  "Essential Services & Infrastructure": "Serve the public",
  // About
  "Our Firm": "Know the firm",
  "Leadership & Organisation": "Meet the leaders",
  "Expertise & Intelligence": "Read our insight",
  "Our Impact": "See the results",
  // Contact
  "Connect With Us": "Say hello",
  "Our Offices": "Find an office",
  "Start a Conversation": "Brief us today",
  "Client & Candidate Support": "Get support",
};

/**
 * Mega-menu CTA label. At rest: "Label ——→". On hover the trailing arrow collapses
 * and a line grows in from the left, so the label slides right and "starts with a line".
 * Motion lives in styles.css (.hh-cta*); the hover trigger is the link itself, or a
 * parent carrying `.hh-cta-host` (used by the photo card).
 */
export function CtaLabel({ children }: { children: ReactNode }) {
  return (
    <>
      <span aria-hidden className="hh-cta__line" />
      <span>{children}</span>
      <span aria-hidden className="hh-cta__arrow">
        <svg viewBox="0 0 28 10" width="24" height="9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 5h26M22.5 1 27 5l-4.5 4" />
        </svg>
      </span>
    </>
  );
}

/** Short display names so every column heading fits one line at one size. */
export const shortHeading: Record<string, string> = {
  "For You": "Employers & Jobs",
  "HR Strategy & Structure": "Strategy & Structure",
  "Operations & Technology": "Operations & Tech",
  "Transformation & Growth": "Change & Growth",
  "Structure & Foundation": "Structure & Setup",
  "Financial & Professional Services": "Finance & Services",
  "Consumer, Technology & Industry": "Consumer & Industry",
  "Essential Services & Infrastructure": "Essential Services",
  "Leadership & Organisation": "Leadership & Team",
  "Expertise & Intelligence": "Insight & Expertise",
  "Client & Candidate Support": "Help & Support",
};

/**
 * Institutional mega-menu — ivory ledger: intro block on the left with the photo
 * as its background (kicker, title, link over it), then four ruled columns with
 * hairline rows, a quiet call-to-action per column, and a contact strip.
 */
export function SectorsMega({ menu, onNavigate }: { menu: MenuDef; onNavigate: () => void }) {
  const f = menu.feature;
  const n = menu.columns.length;
  const card = { borderRadius: "1.25rem" } as const;

  return (
    <div
      className="grid items-stretch gap-x-4 gap-y-0 px-[1.4rem] pb-0 pt-6 text-[color:var(--mg-fg)] lg:grid-cols-[17rem_1fr] xl:grid-cols-[21rem_1fr]"
      data-testid={`mega-${menu.key}`}
    >
      {/* Lead card: photograph, small label, serif title, short description, white pill */}
      <div style={card} className="relative flex min-h-[18rem] min-w-0 flex-col justify-end overflow-hidden bg-ink p-6 text-white">
        <img
          decoding="async"
          src={f.image}
          alt=""
          aria-hidden
          loading="lazy"
          className="no-reveal pointer-events-none absolute inset-0 block h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" aria-hidden />
        <div className="relative">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white/70">{f.eyebrow}</p>
          <h2 className="mt-2 font-display text-[1.9rem] font-light leading-[1.05] tracking-[-0.02em] xl:text-[2.2rem]">{menu.label}</h2>
          <p className="mt-2 line-clamp-2 text-[0.8rem] leading-relaxed text-white/80">{f.body}</p>
          <Link
            to={f.to}
            {...(f.params ? { params: f.params } : {})}
            onClick={onNavigate}
            resetScroll
            style={{ borderRadius: "9999px" }}
            className="group/va mt-4 inline-flex h-10 items-center gap-2 bg-white px-5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy transition-colors hover:bg-white/90"
          >
            {f.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover/va:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>

      {/* One small bordered card per part of this page */}
      <div className="flex min-w-0 flex-col" data-testid={`mega-columns-${menu.key}`}>
        <div className={`grid flex-1 ${n >= 4 ? "lg:grid-cols-4" : n === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"} gap-4`}>
          {menu.columns.map((col) => (
            <div
              key={col.heading}
              style={card}
              className="flex min-w-0 flex-col border border-[color:var(--mg-card-line)] bg-[color:var(--mg-card)] p-4"
            >
              <Link
                to={col.to}
                {...(col.params ? { params: col.params } : {})}
                onClick={onNavigate}
                resetScroll
                className="group/ch flex items-start justify-between gap-3 font-display text-[1.12rem] leading-snug tracking-[-0.01em] text-[color:var(--mg-fg)] transition-colors hover:text-[color:var(--mg-dim)]"
              >
                <span className="min-w-0">{shortHeading[col.heading] ?? col.heading}</span>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[color:var(--mg-cta,#e0526a)] opacity-70 transition-all group-hover/ch:-translate-y-0.5 group-hover/ch:translate-x-0.5 group-hover/ch:opacity-100" aria-hidden />
              </Link>
              {col.blurb && <p className="mt-1 line-clamp-1 text-[0.78rem] leading-snug text-[color:var(--mg-dim)]">{col.blurb}</p>}
              <ul className="mt-3 flex flex-col border-t border-[color:var(--mg-hair)]">
                {col.items.map((item) => (
                  <li key={item.label} className="flex border-b border-[color:var(--mg-hair)] last:border-b-0">
                    <Link
                      to={item.to}
                      {...(item.params ? { params: item.params } : {})}
                      onClick={onNavigate}
                      resetScroll
                      className="group/si flex min-h-[2.4rem] w-full items-center justify-between gap-2 text-[0.8125rem] font-medium text-[color:var(--mg-fg)] opacity-85 transition-all duration-200 hover:opacity-100"
                    >
                      <span className="truncate">{item.label}</span>
<ChevronRight
                        className="h-3.5 w-3.5 shrink-0 text-[color:var(--mg-chev-dim)] transition-all duration-200 group-hover/si:translate-x-0.5 group-hover/si:text-[color:var(--mg-hov)]"
                        strokeWidth={1.8}
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to={col.to}
                {...(col.params ? { params: col.params } : {})}
                onClick={onNavigate}
                resetScroll
                className="hh-cta mt-auto inline-flex items-center self-start pt-3 text-[0.8125rem] font-semibold text-[color:var(--mg-hov)]"
              >
                <CtaLabel>{col.cta ?? columnCta[col.heading] ?? "Explore"}</CtaLabel>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Contact strip */}
      <div className="col-span-full mt-5 flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-[color:var(--mg-line)] py-3 text-[0.75rem]">
        <Link to="/contact" onClick={onNavigate} resetScroll className="text-[color:var(--mg-fg)] transition-colors hover:text-[color:var(--mg-dim)]">
          Contact the office <span aria-hidden>↗</span>
        </Link>
        <a href="mailto:info@h-hunters.com" className="text-[color:var(--mg-faint)] transition-colors hover:text-[color:var(--mg-fg)]">
          info@h-hunters.com
        </a>
        <a href="tel:+97145820202" className="text-[color:var(--mg-faint)] transition-colors hover:text-[color:var(--mg-fg)]">
          +971 4 582 0202
        </a>
        <SocialIcons size="h-8 w-8" className="ml-auto" />
      </div>
    </div>
  );
}
