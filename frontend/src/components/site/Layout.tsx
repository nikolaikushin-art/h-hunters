import { chipsFor } from "@/lib/page-copy";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { InsightsSubscribe } from "./InsightsSubscribe";
import { WhatsAppFloat } from "./WhatsApp";
import { Breadcrumbs } from "./ui";
import { SiteSearch } from "./SiteSearch";
import { QuickContact } from "./QuickContact";
import { useRouterState } from "@tanstack/react-router";
import { OpeningSequence } from "./opening-kit";

export function Layout({
  children,
  register = true,
}: {
  children: ReactNode;
  /** Newsletter band above footer. Default on for all pages; set false to hide. */
  register?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-burgundy focus:px-4 focus:py-2 focus:text-burgundy-foreground rounded-full"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1" data-bcg="body">
        {children}
      </main>
      {register && <InsightsSubscribe />}
      <Footer />
      <WhatsAppFloat />
      <SiteSearch />
      <QuickContact />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  breadcrumbs,
  actions,
  size = "default",
  opening = true,
}: {
  /** Render the shared six-section opening sequence after the hero. */
  opening?: boolean;
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  breadcrumbs?: { label: string; to?: string; params?: Record<string, string> }[];
  actions?: ReactNode;
  size?: "default" | "large";
}) {
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  return (
    <>
      <section
        className={`reveal-media surface-ink relative flex overflow-hidden ${
          size === "large" ? "min-h-[82vh]" : "min-h-[72vh]"
        }`}
        tabIndex={0}
      >
        {image && (
          <>
            <img
              loading="lazy"
              decoding="async"
              src={image}
              alt={imageAlt ?? ""}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="photo-veil hero-scrim absolute inset-0" aria-hidden />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10"
              aria-hidden
            />
          </>
        )}
        <div className="relative mx-auto flex w-full max-w-[100rem] flex-col justify-end px-5 md:px-8 lg:px-10 py-20 sm:py-28">
          {breadcrumbs && breadcrumbs.length > 1 && (
            <div className="mb-8">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          )}
          <p className="eyebrow-invert">{eyebrow}</p>
          <h1
            className={`mt-5 max-w-4xl font-display font-normal leading-[1.05] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.55)] ${
              size === "large" ? "text-5xl sm:text-7xl" : "text-4xl sm:text-6xl"
            }`}
          >
            {title}
          </h1>
          <span className="rule-gold mt-7" aria-hidden />
          {intro && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]">
              {intro}
            </p>
          )}
          {actions && <div className="mt-10 flex flex-wrap gap-4">{actions}</div>}
          <ul className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3" aria-label="At a glance">
            {chipsFor(pathname).map(([a, b]) => (
              <li key={a} className="rounded-[1.25rem] border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-md">
                <p className="font-display text-xl leading-none text-white">{a}</p>
                <p className="mt-1.5 text-[0.8rem] leading-snug text-white/75">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {opening && <OpeningSequence pathname={pathname} />}
    </>
  );
}
