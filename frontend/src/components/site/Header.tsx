import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Logo } from "./Logo";
import { MobileMegaMenu } from "./MobileMegaMenu";
import { hireCta, menus, type MenuKey } from "@/lib/navigation";
import { MegaSheet } from "./MegaSheet";
import { SectorsMega } from "./SectorsMega";
import { BurgerIcon, GlobeIcon } from "./HeaderIcons";
import { SearchButton } from "./SiteSearch";
import { HeaderFormDialog } from "./HeaderForms";

const iconBtn =
  "inline-flex h-10 w-[38px] items-center justify-center bg-transparent text-foreground transition-opacity hover:opacity-65";
const cvBtn =
  "hidden h-8 items-center justify-center whitespace-nowrap rounded-full border border-foreground/25 px-3.5 text-[0.75rem] font-medium leading-none text-foreground transition-colors hover:border-foreground hover:bg-foreground/5 md:inline-flex";

const hireBtn =
  "inline-flex h-8 items-center justify-center whitespace-nowrap rounded-full bg-burgundy px-3.5 text-[0.74rem] leading-none min-[380px]:px-4 min-[380px]:text-[0.75rem] font-medium text-burgundy-foreground transition-colors hover:bg-burgundy-light";

export function Header() {
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [via, setVia] = useState<"top" | "burger">("top");
  const [drawer, setDrawer] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(null);
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const headerRef = useRef<HTMLElement>(null);
  // Dark at the very top of every page, light once the page has scrolled; an open mega menu
  // always uses the dark surface so the bar and the panel match.
  const [scrolled, setScrolled] = useState(false);
  const dark = (open !== null && !drawer) || !scrolled;
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
  useEffect(() => {
    setOpen(null);
    setDrawer(false);
  }, [pathname]);
  const drawerRef = useRef(false);
  drawerRef.current = drawer;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      if (headerRef.current && !headerRef.current.contains(t)) setOpen(null);
      // Desktop hamburger panel behaves like the top-nav dropdown: click outside closes it.
      if (drawerRef.current && window.matchMedia("(min-width: 1024px)").matches && !headerRef.current?.contains(t) && !t.closest?.("#mobile-mega-menu")) setDrawer(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);
  const closeAll = () => {
    setOpen(null);
    setDrawer(false);
  };

  const menuOverlay = (
    <MobileMegaMenu open={drawer} onClose={() => setDrawer(false)} returnFocusRef={toggleRef} />
  );

  const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;
  // Burger opens the full-screen picture menu on every screen size (desktop too).
  const onBurger = () => {
    setOpen(null);
    setDrawer((v) => !v);
  };
  const burgerOpen = drawer || open !== null;

  return (
    <>
      <header ref={headerRef} data-compact={scrolled && open === null && !drawer ? "true" : undefined} className={`apple-header sticky top-0 border-b border-border z-50 ${dark ? "hh-header-dark" : ""} ${drawer ? "hh-header-joined" : ""}`}>
        <div className="relative mx-auto flex h-[4.25rem] items-center gap-2 px-[.9rem] lg:gap-4">
          <div className="hh-left flex shrink-0 items-center gap-2">
          <button
            ref={toggleRef}
            type="button"
            className="hh-burger-left -ml-[5px] inline-flex h-10 w-10 shrink-0 items-center justify-center bg-transparent text-foreground transition-opacity hover:opacity-65"
            aria-label={burgerOpen ? "Close menu" : "Open menu"}
            aria-expanded={burgerOpen}
            aria-controls="mobile-mega-menu"
            data-testid="mobile-menu-toggle"
            onClick={onBurger}
          >
            <BurgerIcon open={burgerOpen} />
          </button>

          <Link
            to="/"
            onClick={closeAll}
            resetScroll
            aria-label="H-Hunters home"
            data-testid="logo-home"
            className="ml-2 inline-flex shrink-0 items-center bg-transparent [&_img]:h-8 sm:[&_img]:h-[2.9rem]"
          >
            <Logo variant="auto" />
          </Link>
          </div>

          <nav aria-label="Primary" className={`hh-nav ml-auto hidden items-center gap-5 ${(open !== null && via === "burger") || drawer ? "min-[1024px]:invisible" : ""} min-[1024px]:flex min-[1200px]:gap-5 min-[1440px]:gap-6`}>
            {menus.map((m) => (
              <Link
                key={m.key}
                to={m.to}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  setVia("top");
                  setDrawer(false);
                  setOpen((v) => (v === m.key ? null : m.key));
                }}
                resetScroll
                data-testid={`nav-${m.key}`}
                aria-haspopup="true"
                aria-expanded={open === m.key}
                className="hh-nav-link flex shrink-0 items-center whitespace-nowrap py-3 text-[12.5px] text-foreground"
              >
                {m.label}
              </Link>
            ))}
          </nav>

          <div className="hh-right ml-auto flex shrink-0 items-center gap-2 min-[1024px]:ml-6 min-[1200px]:ml-8">
            <HeaderFormDialog kind="cv">
              <button type="button" onClick={() => setOpen(null)} data-testid="nav-upload-cv" className={cvBtn}>
                Upload CV
              </button>
            </HeaderFormDialog>
            <HeaderFormDialog kind="hire">
              <button type="button" onClick={() => setOpen(null)} data-testid="nav-hire" aria-label={hireCta.label} className={hireBtn}>
                {hireCta.label}
              </button>
            </HeaderFormDialog>
            <span className="hh-right-icons ml-1 flex items-center sm:ml-2">
              <Link to="/contact" aria-label="Offices and contact" className={`${iconBtn} max-sm:hidden`}><GlobeIcon /></Link>
              <SearchButton className="!h-10 !w-[38px]" />
            </span>
          </div>
        </div>

        {open && !drawer && (
          <div className={`apple-mega ${dark ? "hh-mega-dark" : "hh-mega-light"} hidden max-h-[calc(100vh-5.25rem)] overflow-y-auto border-t border-border lg:block`}>
            <div className="mx-auto max-w-[100rem]">
              {via === "burger" ? (
                <MegaSheet active={open} showRail onSelect={setOpen} onNavigate={close} />
              ) : (
                <SectorsMega menu={menus.find((m) => m.key === open)!} onNavigate={close} />
              )}
            </div>
          </div>
        )}
      </header>
      {typeof document !== "undefined" ? createPortal(menuOverlay, document.body) : null}
    </>
  );
}
