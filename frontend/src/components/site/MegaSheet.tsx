import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { menus, type MenuKey } from "@/lib/navigation";
import { ArrowIcon } from "./HeaderIcons";

/** Desktop navigation sheet — NK&CO structure (section row, serif tabs, photo rows, featured card), H-Hunters styling. */
export function MegaSheet({
  active,
  showRail,
  onSelect,
  onNavigate,
}: {
  active: MenuKey;
  showRail: boolean;
  onSelect: (k: MenuKey) => void;
  onNavigate: () => void;
}) {
  const menu = menus.find((m) => m.key === active)!;
  const [col, setCol] = useState(0);
  useEffect(() => setCol(0), [active]);
  const c = menu.columns[Math.min(col, menu.columns.length - 1)]!;
  const f = menu.feature;

  return (
    <div className="hh-sheet px-[1.4rem] text-[color:var(--mg-fg)]" data-testid={`mega-${menu.key}`}>
      {showRail && (
        <div className="hh-sheet-rail flex items-center justify-between border-b border-[color:var(--mg-line)]">
          <div className="flex items-center gap-7">
            {menus.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => onSelect(m.key)}
                data-on={m.key === active || undefined}
                className="hh-sheet-sec py-3.5 text-[14px]"
              >
                {m.label}
              </button>
            ))}
          </div>
          <Link to={menu.to as string} onClick={onNavigate} resetScroll className="hh-sheet-all flex items-center gap-3 text-[14px]">
            <i aria-hidden /> Explore all {menu.label}
          </Link>
        </div>
      )}

      <div className="grid items-stretch gap-x-12 pb-0 pt-6 lg:grid-cols-[1fr_19rem] xl:grid-cols-[1fr_24rem]">
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-end gap-x-8 gap-y-1">
            {menu.columns.map((k, i) => (
              <button
                key={k.heading}
                type="button"
                onClick={() => setCol(i)}
                data-on={i === col || undefined}
                className="hh-sheet-tab font-display text-[15px] leading-tight"
              >
                {k.heading}
              </button>
            ))}
          </div>

          <ul className="mt-4 flex flex-1 flex-col border-t border-[color:var(--mg-line)]">
            {c.items.map((it, n) => (
              <li key={it.label} className="flex flex-1 border-b border-[color:var(--mg-line)]">
                <Link
                  to={it.to as string}
                  {...(it.params ? { params: it.params } : {})}
                  onClick={onNavigate}
                  resetScroll
                  className="hh-sheet-row group flex min-h-[3.6rem] w-full items-center gap-6 py-2"
                >
                  <span aria-hidden className="w-8 shrink-0 font-display text-[15px] tabular-nums text-[color:var(--mg-accent)]">{String(n + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[21px] leading-tight">{it.label}</span>
                    {it.desc && <span className="mt-1 block text-[13px] leading-snug text-[color:var(--mg-dim)]">{it.desc}</span>}
                  </span>
                  <span className="hh-sheet-arrow text-[color:var(--mg-dim)]"><ArrowIcon /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Link to={f.to as string} {...(f.params ? { params: f.params } : {})} onClick={onNavigate} resetScroll className="hh-sheet-feature group flex flex-col">
          <span className="relative block min-h-[8rem] flex-1 overflow-hidden"><img src={f.image} alt="" loading="lazy" decoding="async" className="no-reveal absolute inset-0 h-full w-full object-cover object-center" /></span>
          <span className="mt-4 block text-[0.66rem] font-medium uppercase tracking-[0.24em] text-[color:var(--mg-dim)]">{f.eyebrow}</span>
          <span className="mt-2 block font-display text-[26px] leading-[1.12]">{f.title}</span>
          <span className="mt-2 block text-[13.5px] leading-[1.55] text-[color:var(--mg-dim)]">{f.body}</span>
          <span className="hh-sheet-all flex items-center gap-3 pt-5 text-[14px]"><i aria-hidden /> {f.cta}</span>
        </Link>
      </div>

      <div className="mt-6 flex items-center gap-7 border-t border-[color:var(--mg-line)] py-3.5 text-[13.5px]">
        <Link to="/contact" onClick={onNavigate} resetScroll>Contact the office ↗</Link>
        <a href="mailto:info@h-hunters.com" className="text-[color:var(--mg-dim)]">info@h-hunters.com</a>
        <a href="tel:+97145820202" className="text-[color:var(--mg-dim)]">+971 4 582 0202</a>
      </div>
    </div>
  );
}
