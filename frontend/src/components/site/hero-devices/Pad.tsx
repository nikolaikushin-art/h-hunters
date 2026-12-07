import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Ico, Spark } from "./icons";
import type { IconName, Practice } from "./data";
import { PRACTICES, RAIL, STAGE_TONE, initials, pick } from "./data";
import { SUGGEST, stageCounts, useRows } from "./logic";
import { useChat } from "./Phone";

/** iPad Pro 13" style frame: aluminium band, deep corner radius, thin even bezel, front camera, status bar, home indicator.
 *  Design size 1024 x 768 (landscape) or 768 x 1024 (portrait), exactly the 4:3 of the real panel. */
export function IPad({ children, portrait, label }: { children: ReactNode; portrait: boolean; label: string }) {
  return (
    <div className={portrait ? "hhd-ipd hhd-ipd-p" : "hhd-ipd"} role="group" aria-label={label}>
      <i className="hhd-ipb hhd-ipb-top" /><i className="hhd-ipb hhd-ipb-v1" /><i className="hhd-ipb hhd-ipb-v2" />
      <div className="hhd-ipd-body">
        <div className="hhd-ipd-screen">
          <div className="hhd-ipd-sb" aria-hidden="true">
            <span><b>9:41</b><em>Mon 7 Dec</em></span>
            <span>
              <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" width="16" height="11"><path d="M1 4.2a11 11 0 0 1 16 0M3.5 7a7.3 7.3 0 0 1 11 0M6 9.7a3.6 3.6 0 0 1 6 0" /><circle cx="9" cy="11" r=".7" fill="currentColor" /></svg>
              <b>100%</b><i className="hhd-bat"><s /></i>
            </span>
          </div>
          {children}
          <span className="hhd-ipd-home" />
          <span className="hhd-sheen" />
        </div>
        <span className="hhd-ipd-cam" />
      </div>
    </div>
  );
}

type Rows = ReturnType<typeof useRows>["rows"];
const VIEW_OF = (m: string, p: Practice): "table" | "board" | "diary" | "insights" | "activity" => {
  if (m === "Pipeline") return "board";
  if (m === "Diary") return "diary";
  if (m === "Analytics" || m === "Reports" || m === "Targets") return "insights";
  if (m === "Activity") return "activity";
  void p;
  return "table";
};
const MOD_ICON: Record<string, IconName> = {
  Pipeline: "pipeline", Diary: "diary", Reports: "file", Analytics: "chart", Activity: "bell", Automations: "bolt", Team: "users",
  Contacts: "people", Documents: "file", Tasks: "list", Clients: "briefcase", Candidates: "people", Longlists: "list", Interviews: "users",
  Offers: "mail", Placements: "check", Referencing: "shield", Screening: "search", Onboarding: "check", Vacancies: "records", Mandates: "records",
  "Payroll runs": "wallet", "WPS files": "file", "Visas & PRO": "shield", Policies: "file", Cases: "list", Compliance: "shield", Proposals: "file",
  Workstreams: "pipeline", Deliverables: "file", "Sign-offs": "check", Reviews: "target", Mortgage: "wallet", Developments: "building", Rentals: "key",
  Valuations: "target", "Open houses": "diary", Commissions: "wallet", Vetting: "shield", References: "shield", Trials: "clock", Contracts: "file",
  Households: "key", "Trade tests": "target", "Pre-openings": "building", Venues: "building", Timesheets: "clock", Deductions: "list", Gratuity: "wallet",
  Payslips: "file", Entities: "building", Engagements: "records", Listings: "records", Openings: "records", Placements2: "check",
};
const modIcon = (m: string, primary: string): IconName => (m === primary ? "records" : MOD_ICON[m] ?? "list");

/** iPad workspace: practices rail, module sidebar, KPI cards, filterable / sortable table, pipeline board, diary, analytics, Ask HH. */
export function PadApp({ id, portrait, onId, label }: { id: string; portrait: boolean; onId: (id: string) => void; label: string }) {
  const p = pick(id);
  return <PadInner key={p.id} p={p} portrait={portrait} onId={onId} label={label} />;
}

function PadInner({ p, portrait, onId, label }: { p: Practice; portrait: boolean; onId: (id: string) => void; label: string }) {
  const { rows, advance, add, hasNew } = useRows(p);
  const [mod, setMod] = useState(p.primary);
  const [dark, setDark] = useState(false);
  const [side, setSide] = useState(true);
  const [chip, setChip] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<{ k: number; d: 1 | -1 } | null>(null);
  const [ask, setAsk] = useState(false);
  const [toast, setToast] = useState("");
  const tt = useRef<number | null>(null);
  useEffect(() => () => { if (tt.current) window.clearTimeout(tt.current); }, []);
  const say = (t: string) => { setToast(t); if (tt.current) window.clearTimeout(tt.current); tt.current = window.setTimeout(() => setToast(""), 1800); };

  const view = VIEW_OF(mod, p);
  const shown = useMemo(() => {
    let r = rows.map((x, i) => ({ x, i }));
    if (chip !== "All") r = r.filter(({ x }) => x.chip === chip);
    if (q.trim()) r = r.filter(({ x }) => x.c.join(" ").toLowerCase().includes(q.trim().toLowerCase()));
    if (sort) {
      const { k, d } = sort;
      r = [...r].sort((a, b) => {
        const av = k === 4 ? a.x.stage : a.x.c[k]!;
        const bv = k === 4 ? b.x.stage : b.x.c[k]!;
        const num = (s: string | number) => (typeof s === "number" ? s : parseFloat(String(s).replace(/[^0-9.]/g, "")) * (/K/.test(String(s)) ? 0.001 : 1));
        if (k === 2 || k === 4) return (num(av) - num(bv)) * d;
        return String(av).localeCompare(String(bv)) * d;
      });
    }
    return r;
  }, [rows, chip, q, sort]);

  const doSort = (k: number) => setSort((s) => (s && s.k === k ? (s.d === 1 ? { k, d: -1 } : null) : { k, d: 1 }));
  const mods = p.modules;

  return (
    <IPad portrait={portrait} label={label}>
      <div className="hhd-pad" data-theme={dark ? "dark" : "light"}>
        {/* 1 · practices rail */}
        <aside className="hhd-rail" aria-label="Practices">
          <div className="hhd-rail-scroll">
            {RAIL.map((g) => (
              <div key={g.title} className="hhd-rail-g">
                <small>{g.title}</small>
                {g.ids.map((rid) => {
                  const r = pick(rid);
                  return (
                    <button key={rid} type="button" className={rid === p.id ? "on" : undefined} aria-current={rid === p.id ? "page" : undefined} onClick={() => onId(rid)} title={r.label}>
                      <span className="hhd-tile"><Ico n={r.icon} sw={1.6} /></span><span className="hhd-lbl">{r.rail ?? r.label}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="hhd-rail-foot">
            <button type="button" className="hhd-theme" onClick={() => setDark((d) => !d)} aria-pressed={dark}>
              <Ico n={dark ? "moon" : "sun"} sw={1.6} /><span className="hhd-lbl">Theme: {dark ? "Dark" : "Light"}</span>
            </button>
            <div className="hhd-me"><u className="hhd-av hhd-av-l">AR</u><span className="hhd-lbl"><b>A. Rahman</b><small>Managing director</small></span></div>
          </div>
        </aside>

        {/* 2 · module sidebar */}
        {side && (
          <nav className="hhd-mods" aria-label={`${p.label} modules`}>
            <div className="hhd-mods-h">
              <span className="hhd-tile hhd-tile-d"><Ico n={p.icon} sw={1.7} /></span>
              <small>{p.short.toUpperCase()}</small>
              <button type="button" onClick={() => setSide(false)} aria-label="Hide sidebar"><Ico n="panel" sw={1.6} /></button>
            </div>
            <div className="hhd-mods-scroll">
              {mods.map((m) => (
                <button key={m} type="button" className={m === mod ? "on" : undefined} aria-current={m === mod ? "page" : undefined} onClick={() => { setMod(m); setChip("All"); setQ(""); }}>
                  <Ico n={modIcon(m, p.primary)} sw={1.5} /><span>{m}</span>
                </button>
              ))}
            </div>
          </nav>
        )}

        {/* 3 · main */}
        <main className="hhd-main">
          <div className="hhd-top">
            {!side && <button type="button" className="hhd-icobtn" onClick={() => setSide(true)} aria-label="Show sidebar"><Ico n="panel" sw={1.6} /></button>}
            <span className="hhd-h">{view === "table" ? p.crm : `${p.short} · ${mod}`}</span>
            <label className="hhd-gsearch"><Ico n="search" sw={1.8} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${p.primary.toLowerCase()}, deals, contacts`} aria-label="Search" /></label>
            <button type="button" className="hhd-icobtn hhd-bell" onClick={() => say("3 new notifications")} aria-label="Notifications"><Ico n="bell" sw={1.6} /><i /></button>
            <button type="button" className={ask ? "hhd-askbtn on" : "hhd-askbtn"} onClick={() => setAsk((a) => !a)} aria-pressed={ask}><Ico n="sparkle" sw={1.7} />Ask HH</button>
            <u className="hhd-av hhd-av-l hhd-av-top">HH</u>
          </div>

          {/* portrait / narrow: module tabs replace the sidebar */}
          <div className="hhd-modtabs" role="tablist" aria-label="Modules">
            {mods.slice(0, 8).map((m) => (
              <button key={m} type="button" role="tab" aria-selected={m === mod} className={m === mod ? "on" : undefined} onClick={() => { setMod(m); setChip("All"); setQ(""); }}>{m}</button>
            ))}
          </div>

          <div className="hhd-scroll">
            <div className="hhd-kpis">
              {p.kpis.map((k) => (
                <div key={k.l} className="hhd-kpi"><small>{k.l}</small><b>{k.v}</b><i>{k.d}</i><Spark v={k.t} className="hhd-spark" /></div>
              ))}
            </div>

            {view === "table" && (
              <section className="hhd-panel">
                <div className="hhd-panel-h">
                  <span className="hhd-ptitle">{mod}</span>
                  <label className="hhd-psearch"><Ico n="search" sw={1.8} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label={`Search ${mod}`} /></label>
                  <button type="button" className="hhd-add" onClick={() => { if (!hasNew) { add(); say(`${p.noun[0]!.toUpperCase()}${p.noun.slice(1)} added`); } else say("Already added"); }}>
                    <Ico n="plus" sw={2.2} />{p.add}
                  </button>
                </div>
                <div className="hhd-chips" role="group" aria-label="Filter">
                  {["All", ...p.chips].map((c) => <button key={c} type="button" className={c === chip ? "on" : undefined} aria-pressed={c === chip} onClick={() => setChip(c)}>{c}</button>)}
                </div>
                <div className="hhd-tbl" role="table">
                  <div className="hhd-tr hhd-th" role="row">
                    {[...p.cols, "Status"].map((c, k) => (
                      <button key={c} type="button" role="columnheader" className={sort?.k === k ? "on" : undefined} onClick={() => doSort(k)}>{c}<Ico n="sort" sw={1.8} /></button>
                    ))}
                  </div>
                  {shown.length === 0 && <div className="hhd-empty">No rows match.</div>}
                  {shown.map(({ x, i }) => (
                    <div key={x.c[0]} className="hhd-tr" role="row">
                      <b role="cell">{x.c[0]}</b><span role="cell">{x.c[1]}</span><span role="cell">{x.c[2]}</span><span role="cell">{x.c[3]}</span>
                      <span role="cell"><button type="button" className="hhd-pill" data-t={STAGE_TONE(x.stage, p.stages.length)} onClick={() => advance(i)} title={x.stage < p.stages.length - 1 ? "Advance stage" : "Completed"}>{p.stages[x.stage]}</button></span>
                    </div>
                  ))}
                </div>
                <div className="hhd-foot">{shown.length} rows</div>
              </section>
            )}

            {view === "board" && <Board p={p} rows={rows} advance={advance} />}
            {view === "diary" && <PadDiary p={p} />}
            {view === "insights" && <Insights p={p} rows={rows} />}
            {view === "activity" && (
              <section className="hhd-panel">
                <div className="hhd-panel-h"><span className="hhd-ptitle">Activity</span></div>
                {[...p.live, ...p.diary.slice(0, 3).map((d) => ({ b: initials(d.t), t: d.t, sub: d.sub, time: d.time }))].map((d, i) => (
                  <div key={i} className="hhd-li"><u className="hhd-badge">{d.b}</u><div><b>{d.t}</b><span>{d.sub}</span></div><em>{d.time}</em></div>
                ))}
              </section>
            )}

            {view === "table" && <Insights p={p} rows={rows} compact />}
          </div>
          <div className="hhd-audit"><i />Synced 09:41 · Audit log on · Encrypted<em>Confidential · Internal</em></div>

          {ask && <AskPanel p={p} rows={rows} close={() => setAsk(false)} />}
          {!ask && <button type="button" className="hhd-fab" onClick={() => setAsk(true)} aria-label="Open Ask HH"><Ico n="sparkle" sw={1.8} /></button>}
          {toast && <div className="hhd-toast" role="status">{toast}</div>}
        </main>
      </div>
    </IPad>
  );
}

function Board({ p, rows, advance }: { p: Practice; rows: Rows; advance: (i: number) => void }) {
  const last = p.stages.length - 1;
  return (
    <div className="hhd-board">
      {p.stages.map((s, si) => (
        <div key={s} className="hhd-col">
          <small>{s} <em>{rows.filter((r) => r.stage === si).length}</em></small>
          {rows.map((r, i) => r.stage === si && (
            <div key={r.c[0]} className="hhd-task">
              <b>{r.c[0]}</b><span>{r.c[1]} · {r.c[2]}</span>
              <div><u className="hhd-av">{initials(r.c[3])}</u>{si < last ? <button type="button" onClick={() => advance(i)} aria-label={`Advance ${r.c[0]}`}><Ico n="chevron" sw={2.4} /></button> : <Ico n="check" sw={2.4} />}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function PadDiary({ p }: { p: Practice }) {
  const [done, setDone] = useState<Record<number, boolean>>({});
  return (
    <div className="hhd-two">
      <section className="hhd-panel">
        <div className="hhd-panel-h"><span className="hhd-ptitle">Engagement diary · {p.diary.filter((_, i) => !done[i]).length} open</span></div>
        {p.diary.map((d, i) => (
          <button key={d.t} type="button" className={done[i] ? "hhd-chk on" : "hhd-chk"} aria-pressed={!!done[i]} onClick={() => setDone((x) => ({ ...x, [i]: !x[i] }))}>
            <span className="hhd-circ">{done[i] && <Ico n="check" sw={3} />}</span><span><b>{d.t}</b><span>{d.time} · {d.sub}</span></span>
          </button>
        ))}
      </section>
      <section className="hhd-panel">
        <div className="hhd-panel-h"><span className="hhd-ptitle">Live activity</span></div>
        {p.live.map((d) => <div key={d.t} className="hhd-li"><u className="hhd-badge">{d.b}</u><div><b>{d.t}</b><span>{d.sub}</span></div><em>{d.time}</em></div>)}
      </section>
    </div>
  );
}

function Insights({ p, rows, compact }: { p: Practice; rows: Rows; compact?: boolean }) {
  const counts = stageCounts(p, rows);
  const total = counts.reduce((a, b) => a + b, 0) || 1;
  return (
    <>
      {compact && <div className="hhd-eyebrow">{p.primary} analytics</div>}
      <div className="hhd-two">
        <section className="hhd-panel">
          <div className="hhd-panel-h"><span className="hhd-ptitle">{p.bars.title}</span></div>
          {p.bars.items.map(([n, v]) => <div key={n} className="hhd-bar"><b>{n}<em>{v}%</em></b><i><s style={{ width: `${v}%` }} /></i></div>)}
        </section>
        <section className="hhd-panel">
          <div className="hhd-panel-h"><span className="hhd-ptitle">Stage mix</span></div>
          <div className="hhd-stack">{counts.map((c, i) => <s key={p.stages[i]} style={{ flex: c || 0.0001 }} data-i={i} />)}</div>
          <div className="hhd-legend">{p.stages.map((s, i) => <span key={s}><i data-i={i} />{s} {Math.round(((counts[i] ?? 0) / total) * 100)}%</span>)}</div>
          <div className="hhd-facts">{p.facts.map(([l, v]) => <div key={l}><b>{v}</b><small>{l}</small></div>)}</div>
        </section>
      </div>
    </>
  );
}

function AskPanel({ p, rows, close }: { p: Practice; rows: Rows; close: () => void }) {
  const { msgs, ask } = useChat(p, rows);
  const [v, setV] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = end.current?.parentElement; if (el) el.scrollTop = el.scrollHeight; }, [msgs]);
  return (
    <aside className="hhd-askpanel" aria-label="Ask HH">
      <header><span><Ico n="sparkle" sw={1.8} />Ask HH</span><button type="button" onClick={close} aria-label="Close"><Ico n="close" sw={2} /></button></header>
      <div className="hhd-msgs">{msgs.map((m, i) => <p key={i} className={m.me ? "me" : undefined}>{m.t}</p>)}<div ref={end} /></div>
      <div className="hhd-sug">{SUGGEST.map((s) => <button key={s} type="button" onClick={() => ask(s)}>{s}</button>)}</div>
      <form className="hhd-ask" onSubmit={(e) => { e.preventDefault(); ask(v); setV(""); }}>
        <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Ask H-Hunters AI" aria-label="Ask HH" />
        <button type="submit" aria-label="Send"><Ico n="send" sw={2} /></button>
      </form>
    </aside>
  );
}

export { PRACTICES };
