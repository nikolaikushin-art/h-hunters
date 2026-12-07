import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { menus } from "@/lib/navigation";
import { SearchIcon } from "./HeaderIcons";

type Entry = { label: string; section: string; to: string; params?: Record<string, string>; desc?: string };

function buildIndex(): Entry[] {
  const seen = new Set<string>();
  const out: Entry[] = [];
  for (const m of menus)
    for (const c of m.columns)
      for (const i of c.items) {
        const key = i.to + JSON.stringify(i.params ?? {});
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({
          label: i.label,
          section: m.label,
          to: i.to,
          ...(i.params ? { params: i.params } : {}),
          ...(i.desc ? { desc: i.desc } : {}),
        });
      }
  return out;
}

export function SearchButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Search the site"
      onClick={() => window.dispatchEvent(new Event("hh:open-search"))}
      className={`inline-flex h-10 w-[38px] items-center justify-center bg-transparent text-foreground transition-opacity hover:opacity-65 ${className}`}
    >
      <SearchIcon />
    </button>
  );
}

export function SiteSearch() {
  const [open, setOpen] = useState(false);
  // Dark search surface on the home screen only; every other page gets the white one.
  const isHome = useRouterState({ select: (r) => r.location.pathname === "/" });
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const index = useMemo(buildIndex, []);

  useEffect(() => {
    const show = () => setOpen(true);
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("hh:open-search", show);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("hh:open-search", show);
      window.removeEventListener("keydown", key);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return index.slice(0, 8);
    return index
      .filter((e) => `${e.label} ${e.section} ${e.desc ?? ""}`.toLowerCase().includes(t))
      .slice(0, 12);
  }, [q, index]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("hh-search-open");
    document.body.classList.toggle("hh-search-dark", isHome);
    return () => {
      document.body.style.overflow = prev;
      document.body.classList.remove("hh-search-open", "hh-search-dark");
    };
  }, [open, isHome]);

  if (!open) return null;

  const quickLinks = menus.slice(0, 5).map((m) => ({ label: m.label, to: m.to, params: undefined as Record<string, string> | undefined }));
  const searching = q.trim().length > 0;
  const list = searching ? results.map((r) => ({ label: r.label, to: r.to, params: r.params })) : quickLinks;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className="fixed inset-0 z-[48] bg-black/35 backdrop-blur-md"
      />
      <div
        className={`hh-search-panel fixed inset-x-0 top-16 z-[49] max-h-[calc(100dvh-4rem)] lg:top-12 lg:max-h-[calc(100dvh-3rem)] overflow-y-auto ${isHome ? "bg-[#1f2024] text-white shadow-[0_24px_48px_-24px_rgba(0,0,0,.6)]" : "bg-white text-foreground shadow-[0_24px_48px_-24px_rgba(0,0,0,.25)]"} sm:top-[4.5rem] sm:max-h-[calc(100dvh-4.5rem)] lg:top-[4.5rem] lg:max-h-[calc(100dvh-4.5rem)]`}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
      >
        <div className="mx-auto max-w-[100rem] px-5 pb-10 pt-6 sm:pb-12 sm:pt-8 lg:px-8">
          <div className={`flex items-center gap-4 border-b pb-5 sm:gap-5 ${isHome ? "border-white/12" : "border-foreground/15"}`}>
            <Search className={`h-6 w-6 shrink-0 ${isHome ? "text-white/60" : "text-foreground/60"}`} strokeWidth={1.5} />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search services, sectors, pages"
              aria-label="Search the site"
              className={`h-12 min-w-0 flex-1 bg-transparent text-xl outline-none sm:text-2xl ${isHome ? "text-white placeholder:text-white/45" : "text-foreground placeholder:text-foreground/45"}`}
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={() => setOpen(false)}
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center bg-transparent transition-opacity hover:opacity-65 ${isHome ? "text-white" : "text-foreground"}`}
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <p className={`mt-8 text-sm ${isHome ? "text-white/55" : "text-foreground/55"}`}>{searching ? "Results" : "Quick links"}</p>
          <ul className="mt-4 space-y-0.5">
            {list.length === 0 && (
              <li className={`py-3 ${isHome ? "text-white/60" : "text-foreground/60"}`}>No matches yet. A broader term will open more pages.</li>
            )}
            {list.map((r) => (
              <li key={r.to + r.label}>
                <Link
                  to={r.to}
                  {...(r.params ? { params: r.params } : {})}
                  resetScroll
                  onClick={() => setOpen(false)}
                  className={`group flex items-center gap-5 py-2.5 text-xl font-medium transition-colors sm:text-2xl ${isHome ? "text-white hover:text-white/70" : "text-foreground hover:text-burgundy"}`}
                >
                  <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                  <span>{r.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
