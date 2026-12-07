import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { WHATSAPP_DISPLAY, WHATSAPP_HREF } from "./WhatsApp";

type Col = { title: string; links: [string, string][] };

const columns: Col[] = [
  {
    title: "The firm",
    links: [
      ["/about", "About"],
      ["/about/leadership", "Leadership"],
      ["/about/our-people", "Our people"],
      ["/about/governance", "Governance"],
      ["/about/careers", "Careers"],
    ],
  },
  {
    title: "What we do",
    links: [
      ["/hr-solutions", "HR Solutions"],
      ["/services", "Recruitment Services"],
      ["/consultancy", "HR Consultancy"],
      ["/management-consultancy", "Management Consultancy"],
      ["/training-programs", "Training Programs"],
      ["/digital-transformation", "Digital Transformation"],
      ["/brand-development", "Brand Development"],
    ],
  },
  {
    title: "Practices",
    links: [
      ["/sectors", "Sectors"],
      ["/real-estate", "Real Estate"],
      ["/hospitality", "Hospitality Recruitment"],
      ["/domestic-staffing", "Domestic Staffing"],
      ["/people-hr-technology", "People, HR & Technology"],
      ["/solutions", "Business Solutions"],
    ],
  },
  {
    title: "Households",
    links: [
      ["/domestic-staffing/estate-manager", "Estate Managers"],
      ["/domestic-staffing/house-manager", "House Managers"],
      ["/domestic-staffing/butler", "Butlers"],
      ["/domestic-staffing/private-chef", "Private Chefs"],
      ["/domestic-staffing/nanny", "Nannies"],
      ["/domestic-staffing/family-office-staff", "Family Office"],
      ["/domestic-staffing/yacht-crew", "Yacht Crew"],
    ],
  },
  {
    title: "Engage",
    links: [
      ["/employers", "Employers"],
      ["/job-seekers", "Job Seekers"],
      ["/contact", "Contact"],
    ],
  },
];

function linkProps(path: string): { to: string; params?: { slug: string } } {
  const nested = path.match(/^\/(domestic-staffing|real-estate|sectors|about|contact)\/([^/]+)$/);
  if (nested?.[1] && nested[2]) {
    return { to: `/${nested[1]}/$slug`, params: { slug: nested[2] } };
  }
  return { to: path };
}

export function Footer() {
  const year = new Date().getFullYear();
  const linkCls = "text-[0.9rem] leading-6 text-ink-muted transition-colors hover:text-ink-foreground";
  return (
    <footer className="surface-ink-gradient mt-0 text-ink-foreground" data-testid="site-footer">
      {/* 1 — Identity + index of the house */}
      <div className="mx-auto max-w-[96rem] px-5 py-16 md:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <Logo variant="light" size="large" />
            <p className="mt-8 max-w-sm font-display text-2xl leading-snug text-ink-foreground">
              Discretion, rigour and long-term placements — every time.
            </p>
            <p className="mt-6 max-w-sm text-sm leading-7 text-ink-muted">
              H-Hunters is an international executive recruitment consultancy specialising in luxury
              hospitality, private household staffing and senior corporate search.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-5"
          >
            {columns.map((c) => (
              <div key={c.title}>
                <h2 className="border-b border-white/15 pb-3 font-label text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-ink-foreground">
                  {c.title}
                </h2>
                <ul className="mt-5 space-y-2.5">
                  {c.links.map(([to, label]) => {
                    const p = linkProps(to);
                    return (
                      <li key={to}>
                        <Link to={p.to} {...(p.params ? { params: p.params } : {})} resetScroll className={linkCls}>
                          {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* 2 — Current focus band */}
      <div className="border-y border-white/12 bg-white/[0.03]">
        <div className="mx-auto grid max-w-[96rem] gap-10 px-5 py-14 md:px-8 lg:grid-cols-12 lg:items-end lg:px-10 lg:py-16">
          <div className="lg:col-span-8">
            <p className="flex items-center gap-4 font-label text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-ink-muted">
              <span className="h-px w-10 bg-burgundy-bright" aria-hidden />
              Current focus / H-Hunters
            </p>
            <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] text-ink-foreground sm:text-5xl">
              Start with the brief. A named consultant answers.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-ink-muted">
              Tell us the role, the household or the question. A named consultant replies within one
              business day, Dubai time.
            </p>
          </div>
          <div className="lg:col-span-4 lg:pl-10">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("hh:open-contact"))}
              className="rule-row group flex w-full items-center justify-between border-b border-white/25 py-4 text-left text-base font-semibold text-ink-foreground transition-colors hover:border-white"
            >
              Send a brief
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
            </button>
            <Link
              to="/contact"
              resetScroll
              className="rule-row group flex w-full items-center justify-between border-b border-white/25 py-4 text-base font-semibold text-ink-foreground transition-colors hover:border-white"
            >
              Contact the desk
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </div>

      {/* 3 — Desk details */}
      <div className="mx-auto max-w-[96rem] px-5 py-12 md:px-8 lg:px-10">
        <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="font-label text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-ink-muted">Office</dt>
            <dd className="mt-3 text-sm leading-7 text-ink-foreground">
              Dubai, United Arab Emirates
              <br />
              <span className="text-ink-muted">Serving the UAE, GCC, UK, Europe &amp; wider international markets</span>
            </dd>
          </div>
          <div>
            <dt className="font-label text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-ink-muted">Email</dt>
            <dd className="mt-3 text-sm leading-7">
              <a href="mailto:info@h-hunters.com" className="text-ink-foreground hover:underline">info@h-hunters.com</a>
            </dd>
          </div>
          <div>
            <dt className="font-label text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-ink-muted">Telephone</dt>
            <dd className="mt-3 text-sm leading-7">
              <a href="tel:+97145820202" className="block text-ink-foreground hover:underline">+971 4 582 0202</a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-whatsapp"
                className="block text-ink-muted hover:text-ink-foreground"
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-label text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-ink-muted">Hours</dt>
            <dd className="mt-3 text-sm leading-7 text-ink-foreground">Sun–Thu · 09:00–18:00 GST</dd>
          </div>
        </dl>
      </div>

      {/* 4 — Legal bar */}
      <div className="border-t border-white/12">
        <div className="mx-auto flex max-w-[96rem] flex-col gap-2 px-5 py-6 text-xs text-ink-muted md:px-8 sm:flex-row sm:justify-between lg:px-10">
          <p>© {year} H-Hunters. All rights reserved.</p>
          <p>Recruitment · Real Estate · Domestic · Consultancy · UAE · GCC · UK · Europe · International</p>
        </div>
      </div>
    </footer>
  );
}
