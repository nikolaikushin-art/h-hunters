import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { SocialIcons } from "./Socials";
import { CtaLabel, columnCta, shortHeading } from "./SectorsMega";
import { hireCta, menus, overlayEditorials, type MenuKey } from "@/lib/navigation";

type Props = {
  open: boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
};

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function lockPageScroll() {
  const y = window.scrollY;
  const gap = window.innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.overflow = "hidden";
  document.body.dataset["megaScrollY"] = String(y);
  document.body.style.position = "fixed";
  document.body.style.top = `-${y}px`;
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.overflow = "hidden";
  document.body.style.width = "100%";
  if (gap > 0) document.body.style.paddingRight = `${gap}px`;
}

function unlockPageScroll(toTop = false) {
  if (document.body.dataset["megaScrollY"] == null && document.body.style.position !== "fixed") {
    if (toTop) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return;
  }
  const y = Number(document.body.dataset["megaScrollY"] || 0);
  document.documentElement.style.overflow = "";
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.body.style.overflow = "";
  document.body.style.width = "";
  document.body.style.paddingRight = "";
  delete document.body.dataset["megaScrollY"];
  window.scrollTo({ top: toTop ? 0 : y, left: 0, behavior: "instant" });
}

function EditorialStage({ active, direction, className = "rounded-[1.25rem]", overlay = true }: { active: MenuKey; direction: number; className?: string; overlay?: boolean }) {
  const editorial = overlayEditorials[active];
  const [current, setCurrent] = useState(editorial);
  const [outgoing, setOutgoing] = useState<typeof editorial | null>(null);
  const [dir, setDir] = useState(direction);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (editorial.src === current.src) return;
    setOutgoing(current);
    setCurrent(editorial);
    setDir(direction);
    setAnimating(true);
    const t = window.setTimeout(() => {
      setOutgoing(null);
      setAnimating(false);
    }, 720);
    return () => window.clearTimeout(t);
  }, [editorial, current, direction]);

  const inClass = dir >= 0 ? "mega-image-in-right" : "mega-image-in-left";
  const outClass = dir >= 0 ? "mega-image-out-left" : "mega-image-out-right";

  return (
    <div className={`relative h-full min-h-[13.5rem] w-full overflow-hidden bg-ink sm:min-h-[18rem] md:min-h-0 ${className}`}>
      {outgoing && (
        <img
          loading="lazy"
          decoding="async"
          key={`out-${outgoing.src}`}
          src={outgoing.src}
          alt=""
          aria-hidden
          className={`no-reveal pointer-events-none absolute inset-0 h-full w-full object-cover ${outClass}`}
        />
      )}
      <img
        loading="lazy"
        decoding="async"
        key={current.src}
        src={current.src}
        alt={current.alt}
        className={`no-reveal pointer-events-none absolute inset-0 h-full w-full object-cover ${animating ? inClass : ""}`}
      />
      {overlay && (
        <>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/25"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 md:p-10">
        <p className="font-label text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-white/70">
          {current.kicker}
        </p>
        <span className="rule-gold mt-4" aria-hidden />
        <p className="mt-4 max-w-sm font-display text-2xl leading-tight text-white sm:text-3xl md:text-[2rem]">
          {current.caption}
        </p>
      </div>
        </>
      )}
    </div>
  );
}

export function MobileMegaMenu({ open, onClose, returnFocusRef }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const deskCloseRef = useRef<HTMLButtonElement>(null);
  const firstCategoryRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const [present, setPresent] = useState(false);
  const [entered, setEntered] = useState(false);
  const [active, setActive] = useState<MenuKey>("recruitment");
  const [direction, setDirection] = useState(1);
  const [detail, setDetail] = useState(false);
  const [confirmed, setConfirmed] = useState<MenuKey | null>(null);
  // Desktop: the panel hangs from the header, exactly like the top-navigation dropdown.
  const [deskTop, setDeskTop] = useState(80);
  useEffect(() => {
    if (!present) return;
    const calc = () => {
      const h = document.querySelector(".apple-header");
      if (h) setDeskTop(Math.round(h.getBoundingClientRect().bottom) - 1);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, [present]);

  const go = () => {
    unlockPageScroll(true);
    onClose();
  };

  const openCategory = (key: MenuKey) => {
    const from = menus.findIndex((m) => m.key === active);
    const to = menus.findIndex((m) => m.key === key);
    setDirection(to >= from ? 1 : -1);
    setActive(key);
    setDetail(true);
    window.setTimeout(() => backRef.current?.focus(), 60);
  };

  // Desktop: hovering or focusing a category previews it in place (no drill-in).
  const preview = (key: MenuKey) => {
    if (key === active) return;
    const from = menus.findIndex((m) => m.key === active);
    const to = menus.findIndex((m) => m.key === key);
    setDirection(to >= from ? 1 : -1);
    setActive(key);
  };

  const back = () => {
    setDetail(false);
    window.setTimeout(() => firstCategoryRef.current?.focus(), 60);
  };

  useEffect(() => {
    if (open) {
      setPresent(true);
      setActive("recruitment");
      setDirection(1);
      setDetail(false);
      setConfirmed(null);
      if (!window.matchMedia("(min-width: 1024px)").matches) lockPageScroll();
      menus.forEach((m, i) => {
        if (i === 0) return;
        const img = new Image();
        img.src = overlayEditorials[m.key].src;
      });
      return;
    }
    setEntered(false);
  }, [open]);

  useEffect(() => {
    if (!open || !present) return;
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setEntered(true);
        [closeRef.current, deskCloseRef.current].find((b) => b && b.offsetParent !== null)?.focus();
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [open, present]);

  useEffect(() => {
    if (open || !present || entered) return;
    const t = window.setTimeout(() => {
      setPresent(false);
      unlockPageScroll();
      returnFocusRef.current?.focus();
    }, 520);
    return () => window.clearTimeout(t);
  }, [open, present, entered, returnFocusRef]);

  useEffect(() => {
    if (!present) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (detail) back();
        else onClose();
        return;
      }
      if (e.key !== "Tab" || !rootRef.current) return;
      const nodes = [...rootRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (el) => !el.hasAttribute("disabled") && el.tabIndex !== -1 && el.offsetParent !== null,
      );
      if (nodes.length < 2) return;
      const first = nodes[0]!;
      const last = nodes[nodes.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [present, onClose, detail]);

  useEffect(() => {
    return () => {
      if (document.body.dataset["megaScrollY"] != null) unlockPageScroll();
    };
  }, []);

  if (!present) return null;

  const menu = menus.find((m) => m.key === active)!;

  return (
    <div
      ref={rootRef}
      id="mobile-mega-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      data-testid="mobile-mega-menu"
      style={{ ["--mega-top" as string]: `${deskTop}px` }}
      className={`fixed inset-0 z-[120] flex h-[100dvh] flex-col overflow-hidden !rounded-none bg-[#17181b] lg:inset-x-[var(--band-gap)] lg:bottom-auto lg:top-[var(--mega-top)] lg:h-[min(calc(100dvh-var(--mega-top)-var(--band-gap)),46rem)] lg:!rounded-b-[var(--header-radius)] lg:bg-[#1f2024] lg:shadow-[0_28px_60px_-28px_rgba(0,0,0,.55)] ${
        entered ? "mega-overlay-in" : "mega-overlay-out"
      }`}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        data-open="true"
        data-testid="mobile-mega-close"
        className="apple-burger apple-burger--on-image absolute left-4 top-4 z-20 sm:left-6 sm:top-6 hh-mobile-only"
      >
        <span className="apple-burger-line" aria-hidden />
        <span className="apple-burger-line" aria-hidden />
      </button>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col md:flex-row lg:hidden">
        <div className="relative h-[34vh] w-full shrink-0 overflow-hidden md:h-auto md:w-1/2">
          <EditorialStage active={active} direction={direction} />
        </div>

        {/* Content half — categories, with the submenu drilling in from the right. */}
        <div className="relative min-h-0 min-w-0 flex-1 overflow-hidden border-t border-border bg-background md:w-1/2 md:border-l md:border-t-0">
          {/* Level 0 — category list (the original menu) */}
          <div
            className="absolute inset-0 flex flex-col overflow-y-auto overscroll-contain px-5 pb-6 pt-5 transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-8 sm:pb-10 md:pt-16"
            style={{ transform: detail ? "translateX(-100%)" : "translateX(0)" }}
            aria-hidden={detail}
          >
            <nav aria-label="Practices" className="flex flex-1 flex-col">
              <ul className="flex flex-1 flex-col border-t border-border">
                {menus.map((m, i) => (
                  <li key={m.key} className="flex min-h-[3.5rem] flex-1 border-b border-border">
                    <button
                      ref={i === 0 ? firstCategoryRef : undefined}
                      type="button"
                      onClick={() => openCategory(m.key)}
                      aria-haspopup="true"
                      data-testid={`mobile-mega-category-${m.key}`}
                      className="group/cat flex w-full items-center justify-between gap-4 py-3 text-left transition-colors"
                    >
                      <span className="font-display text-[1.65rem] leading-none tracking-[-0.02em] text-muted-foreground transition-colors group-hover/cat:text-foreground sm:text-3xl">
                        {m.label}
                      </span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground/60" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-6 shrink-0">
              <div className="flex flex-wrap gap-3">
                <Link
                  to={hireCta.to}
                  onClick={go}
                  resetScroll
                  data-testid="mobile-mega-hire-cta"
                  className="inline-flex items-center bg-burgundy px-5 py-2.5 text-[0.78rem] font-medium text-burgundy-foreground transition-colors hover:bg-burgundy-light rounded-full"
                >
                  {hireCta.label}
                </Link>
                <Link
                  to="/job-seekers"
                  onClick={go}
                  resetScroll
                  data-testid="mobile-mega-uploadcv-cta"
                  className="inline-flex items-center border border-burgundy px-5 py-2.5 text-[0.78rem] font-medium text-burgundy transition-colors hover:bg-burgundy hover:text-burgundy-foreground rounded-full"
                >
                  Upload CV
                </Link>
              </div>
            </div>
          </div>

          {/* Level 1 — submenu, slides in from the right */}
          <div
            className="absolute inset-0 flex flex-col transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: detail ? "translateX(0)" : "translateX(100%)" }}
            aria-hidden={!detail}
          >
            <div className="flex min-h-[4.75rem] items-center gap-3 border-b border-border bg-background px-5 py-4 sm:min-h-[5.25rem] sm:px-8">
              <button
                ref={backRef}
                type="button"
                onClick={back}
                data-testid="mobile-mega-back"
                className="inline-flex items-center gap-1.5 font-label text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-burgundy transition-colors hover:text-burgundy-light"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-8 pt-6 sm:px-8 sm:pb-10">
              <Link
                to={menu.to}
                {...((menu.feature.params ? { params: menu.feature.params } : {}) as object)}
                onClick={go}
                resetScroll
                data-testid={`mobile-mega-viewall-${menu.key}`}
                className="group/practice inline-flex items-center gap-2 font-label text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-burgundy"
              >
                {menu.feature.cta}
              </Link>

              <div className="mt-3 grid gap-0 sm:grid-cols-2 sm:divide-x sm:divide-border">
                {menu.columns.map((col, i) => (
                  <div
                    key={col.heading}
                    className={`min-w-0 px-0 py-6 sm:px-5 ${i > 0 ? "border-t border-border sm:border-t-0" : ""} ${
                      i > 1 ? "sm:border-t sm:border-border" : ""
                    }`}
                  >
                    <Link
                      to={col.to}
                      {...(col.params ? { params: col.params } : {})}
                      onClick={go}
                      resetScroll
                      className="block font-display text-[1.15rem] leading-tight tracking-[-0.02em] text-foreground transition-colors hover:text-burgundy"
                    >
                      {col.heading}
                    </Link>
                    <span className="mt-4 block h-px w-full bg-border" aria-hidden />
                    <ul className="mt-2">
                      {col.items.map((item) => (
                        <li key={item.label} className="border-b border-border/70 last:border-b-0">
                          <Link
                            to={item.to}
                            {...(item.params ? { params: item.params } : {})}
                            onClick={go}
                            resetScroll
                            data-testid="mobile-mega-subitem"
                            className="group/si flex items-baseline justify-between gap-3 py-2.5"
                          >
                            <span className="text-[0.88rem] font-medium leading-snug text-foreground/85 transition-colors group-hover/si:text-burgundy">
                              {item.label}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Desktop (lg+) — institutional index: grouped categories, the active practice, one photograph with its caption. */}
      <div className="hh-mega-dark hidden min-h-0 flex-1 flex-col !rounded-none bg-[#1f2024] text-[color:var(--mg-fg)] lg:flex" data-testid="desktop-mega-menu">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-x-10 px-[calc(var(--band-gap)+.9rem)] pb-3 pt-[clamp(.75rem,2.2vh,2rem)] xl:gap-x-16">
          {/* Left column: index + photograph */}
          <div className="col-span-3 flex min-h-0 flex-col">
          <nav
            aria-label="Practices"
            className="flex shrink-0 flex-col justify-between overflow-hidden pr-1 pb-0"
            onKeyDown={(e) => {
              if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
              const links = [...e.currentTarget.querySelectorAll<HTMLElement>("a[data-cat]")];
              const i = links.indexOf(document.activeElement as HTMLElement);
              if (i < 0) return;
              e.preventDefault();
              links[(i + (e.key === "ArrowDown" ? 1 : links.length - 1)) % links.length]?.focus();
            }}
          >
            {[
              { label: "Services", keys: ["hrsolutions", "recruitment", "consultancy", "realestate", "domestic"] },
              { label: "Industries", keys: ["sectors"] },
              { label: "The firm", keys: ["about", "contact"] },
            ].map((group, gi) => (
              <div
                key={group.label}
                style={{ borderRadius: "1.25rem" }}
                className={`flex shrink-0 flex-col border border-[color:var(--mg-card-line)] bg-[color:var(--mg-card)] px-4 py-[clamp(.35rem,1vh,.7rem)] ${gi > 0 ? "mt-[clamp(.3rem,.9vh,.75rem)]" : ""}`}
              >
                <p className="shrink-0 pb-[clamp(.15rem,.5vh,.4rem)] text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-[color:var(--mg-cta)]">{group.label}</p>
                <ul className="flex flex-col border-t border-[color:var(--mg-line)]">
                  {group.keys.map((k) => {
                    const m = menus.find((x) => x.key === k)!;
                    const on = m.key === active;
                    return (
                      <li key={m.key} className="flex min-h-[clamp(1.7rem,4.1vh,2.3rem)] border-b border-[color:var(--mg-hair)] last:border-b-0">
                        <Link
                          to={m.to}
                          onClick={(e) => {
                            // First click shows the category; a second click opens its page.
                            if (confirmed !== m.key) {
                              e.preventDefault();
                              preview(m.key);
                              setConfirmed(m.key);
                              return;
                            }
                            go();
                          }}
                          resetScroll
                          data-cat
                          aria-current={on ? "true" : undefined}
                          data-testid={`desktop-mega-category-${m.key}`}
                          className="group/cat flex w-full items-center justify-between gap-4"
                        >
                          <span
                            className={`font-display text-[clamp(.9rem,min(1.12vw,2.4vh),1.08rem)] leading-none tracking-[-0.02em] transition-colors ${on ? "text-[color:var(--mg-cta)]" : "text-white/70 group-hover/cat:text-white"}`}
                          >
                            {m.label}
                          </span>
                          <ArrowRight
                            aria-hidden
                            className={`h-4 w-4 shrink-0 text-[color:var(--mg-cta)] transition-all duration-200 ${on ? "translate-x-0 opacity-100" : "-translate-x-1.5 opacity-0"}`}
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

          </nav>

          {/* Photograph, set at the foot of the left column */}
          <figure className="mt-[clamp(.5rem,1.4vh,1rem)] flex min-h-0 flex-1 flex-col">
            <div className="relative min-h-[4.5rem] flex-1 overflow-hidden rounded-[1.25rem]">
              <EditorialStage active={active} direction={direction} overlay={false} className="rounded-[1.25rem]" />
            </div>
            <figcaption className="mt-2 line-clamp-2 shrink-0 font-display text-[0.92rem] leading-snug tracking-[-0.01em] text-[color:var(--mg-fg)] [@media(max-height:780px)]:hidden">
              {overlayEditorials[active].caption}
            </figcaption>
          </figure>
          </div>

          {/* Active practice */}
          <section key={menu.key} aria-label={menu.label} className="hh-panel-in col-span-9 flex min-h-0 flex-col overflow-hidden">
            {/* Lead card — same treatment as the page sections: photograph, serif title, white pill action */}
            <div className="relative flex min-h-[clamp(7rem,21vh,13rem)] shrink-0 flex-col justify-end overflow-hidden rounded-[1.25rem] bg-ink p-[clamp(1rem,2.2vh,1.75rem)] pt-10 text-white">
              <img src={menu.feature.image} alt="" aria-hidden loading="lazy" decoding="async" className="no-reveal pointer-events-none absolute inset-0 h-full w-full object-cover" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" aria-hidden />
              <div className="relative">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white/70">{menu.feature.eyebrow}</p>
                <h2 className="mt-2 max-w-[34ch] font-display text-[1.5rem] leading-[1.12] tracking-[-0.02em]">{menu.feature.title}</h2>
                <p className="mt-2 line-clamp-2 max-w-[52ch] text-[0.84rem] leading-relaxed text-white/80 [@media(max-height:700px)]:hidden">{menu.feature.body}</p>
                <Link
                  to={menu.to}
                  {...((menu.feature.params ? { params: menu.feature.params } : {}) as object)}
                  onClick={go}
                  resetScroll
                  data-testid={`desktop-mega-viewall-${menu.key}`}
                  style={{ borderRadius: "9999px" }}
                  className="group/va mt-4 inline-flex h-10 items-center gap-2 bg-white px-5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy transition-colors hover:bg-white/90"
                >
                  {menu.feature.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/va:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            </div>

            {/* One small section per part of this page */}
            <div className="mt-[clamp(.5rem,1.6vh,1rem)] grid min-h-0 flex-1 gap-[clamp(.5rem,1.4vh,1rem)]" style={{ gridTemplateColumns: `repeat(${Math.min(menu.columns.length, 4)}, minmax(0, 1fr))` }}>
              {menu.columns.map((col) => (
                <div key={col.heading} style={{ borderRadius: "1.25rem" }} className="flex min-h-0 min-w-0 flex-col overflow-hidden border border-[color:var(--mg-card-line)] bg-[color:var(--mg-card)] p-[clamp(.6rem,1.6vh,1rem)]">
                  <Link
                    to={col.to}
                    {...(col.params ? { params: col.params } : {})}
                    onClick={go}
                    resetScroll
                    className="group/ch flex items-start justify-between gap-3 font-display text-[1.12rem] leading-snug tracking-[-0.01em] text-[color:var(--mg-fg)] transition-colors hover:text-[color:var(--mg-dim)]"
                  >
                    {shortHeading[col.heading] ?? col.heading}
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[color:var(--mg-cta)] opacity-60 transition-all group-hover/ch:-translate-y-0.5 group-hover/ch:translate-x-0.5 group-hover/ch:opacity-100" aria-hidden />
                  </Link>
                  {col.blurb && <p className="mt-1 line-clamp-1 text-[0.78rem] [@media(max-height:760px)]:hidden leading-snug text-[color:var(--mg-dim)]">{col.blurb}</p>}
                  <ul className="mt-3 border-t border-[color:var(--mg-hair)]">
                    {col.items.map((item) => (
                      <li key={item.label} className="border-b border-[color:var(--mg-hair)] last:border-b-0">
                        <Link
                          to={item.to}
                          {...(item.params ? { params: item.params } : {})}
                          onClick={go}
                          resetScroll
                          data-testid="desktop-mega-subitem"
                          className="group/si flex items-center justify-between gap-3 py-[clamp(.15rem,.75vh,.45rem)] text-[clamp(.72rem,.9vw,.8125rem)] font-medium leading-tight text-[color:var(--mg-fg)] opacity-85 transition-all hover:opacity-100"
                        >
                          {item.label}
                          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[color:var(--mg-chev-dim)] transition-all duration-200 group-hover/si:translate-x-0.5 group-hover/si:text-[color:var(--mg-hov)]" strokeWidth={1.8} aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={col.to}
                    {...(col.params ? { params: col.params } : {})}
                    onClick={go}
                    resetScroll
                    className="hh-cta mt-auto inline-flex items-center self-start pt-[clamp(.3rem,1vh,.75rem)] text-[0.8125rem] font-semibold text-[color:var(--mg-hov)]"
                  >
                    <CtaLabel>{col.cta ?? columnCta[col.heading] ?? "Explore"}</CtaLabel>
                  </Link>
                </div>
              ))}
            </div>

          </section>

        </div>

        <div className="flex h-[3.5rem] shrink-0 items-center gap-5 border-t border-[color:var(--mg-line)] px-[calc(var(--band-gap)+.9rem)] text-[0.8rem] xl:gap-7">
          <div className="flex shrink-0 items-center gap-6 xl:gap-8">
            <Link to="/contact" onClick={go} resetScroll className="whitespace-nowrap text-[color:var(--mg-fg)] transition-colors hover:text-[color:var(--mg-dim)]">
              Contact the office <span aria-hidden>↗</span>
            </Link>
            <a href="mailto:info@h-hunters.com" className="whitespace-nowrap text-[color:var(--mg-dim)] transition-colors hover:text-[color:var(--mg-fg)]">info@h-hunters.com</a>
            <a href="tel:+97145820202" className="whitespace-nowrap text-[color:var(--mg-dim)] transition-colors hover:text-[color:var(--mg-fg)]">+971 4 582 0202</a>
          </div>

          {/* Work-with-us form, set in the free middle of the line */}
          <div style={{ borderRadius: "1rem" }} className="mx-auto flex min-w-0 max-w-[44rem] flex-1 items-center justify-between gap-4 bg-burgundy py-1 pl-4 pr-1.5 text-white">
            <div className="hidden min-w-0 min-[1250px]:block">
              <p className="text-[0.5rem] font-semibold uppercase leading-none tracking-[0.22em] text-white/60">Work with us</p>
              <p className="mt-0.5 font-display text-[0.85rem] leading-none">Brief us on a mandate, or register your CV.</p>
            </div>
            <div className="ml-auto flex shrink-0 gap-2">
              <Link to={hireCta.to} onClick={go} resetScroll style={{ borderRadius: "9999px" }} className="inline-flex h-7 items-center whitespace-nowrap bg-white px-3.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-burgundy transition-colors hover:bg-white/90">
                {hireCta.label}
              </Link>
              <Link to="/job-seekers" onClick={go} resetScroll style={{ borderRadius: "9999px" }} className="inline-flex h-7 items-center whitespace-nowrap border border-white/40 px-3.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-white">
                Upload CV
              </Link>
            </div>
          </div>

          <SocialIcons className="shrink-0" size="h-8 w-8" />
        </div>
      </div>
    </div>
  );
}
