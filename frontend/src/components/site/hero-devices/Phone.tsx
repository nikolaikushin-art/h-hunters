import { useEffect, useRef, useState, type ReactNode } from "react";
import { Ico, Spark } from "./icons";
import type { IconName, Practice } from "./data";
import { STAGE_TONE, initials } from "./data";
import { SUGGEST, answer, stageCounts, useRows } from "./logic";

/** iPhone Pro Max style frame: titanium band, thin bezel, Dynamic Island, status bar, home indicator, side keys. Fixed 300 x 648 design size. */
export function IPhone({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="hhd-iph" role="group" aria-label={label}>
      <i className="hhd-ib hhd-ib-act" /><i className="hhd-ib hhd-ib-up" /><i className="hhd-ib hhd-ib-dn" /><i className="hhd-ib hhd-ib-pw" /><i className="hhd-ib hhd-ib-cc" />
      <div className="hhd-iph-body">
        <div className="hhd-iph-screen">
          <div className="hhd-iph-sb" aria-hidden="true">
            <b>9:41</b>
            <span>
              <svg viewBox="0 0 18 11" fill="currentColor" width="15" height="10"><rect x="0" y="7" width="3" height="4" rx=".8" /><rect x="5" y="5" width="3" height="6" rx=".8" /><rect x="10" y="2.5" width="3" height="8.5" rx=".8" /><rect x="15" y="0" width="3" height="11" rx=".8" /></svg>
              <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" width="15" height="11"><path d="M1 4.2a11 11 0 0 1 16 0M3.5 7a7.3 7.3 0 0 1 11 0M6 9.7a3.6 3.6 0 0 1 6 0" /><circle cx="9" cy="11" r=".7" fill="currentColor" /></svg>
              <i className="hhd-bat"><s /></i>
            </span>
          </div>
          <span className="hhd-iph-di"><s /></span>
          {children}
          <span className="hhd-iph-home" />
          <span className="hhd-sheen" />
        </div>
      </div>
    </div>
  );
}

const TABS: [string, IconName][] = [["Today", "today"], ["Pipeline", "pipeline"], ["Records", "records"], ["Diary", "diary"], ["Insights", "insights"], ["Ask HH", "sparkle"]];

/** Working CRM on the phone: six iOS tabs. Flips to the next tab on its own until the visitor touches it. */
export function PhoneApp({ p, tab0, active, label }: { p: Practice; tab0: number; active: boolean; label: string }) {
  const [tab, setTab] = useState(tab0);
  const [touched, setTouched] = useState(false);
  const { rows, advance } = useRows(p);

  useEffect(() => { setTab(tab0); }, [tab0, p.id]);
  useEffect(() => {
    if (!active || touched) return;
    const id = window.setInterval(() => setTab((t) => (t + 1) % TABS.length), 2600);
    return () => window.clearInterval(id);
  }, [active, touched]);

  const go = (i: number) => { setTouched(true); setTab(i); };
  const title = TABS[tab]![0];

  return (
    <IPhone label={label}>
      <div className="hhd-ph-app" onPointerDown={() => setTouched(true)}>
        <div className="hhd-ph-head">
          <span className="hhd-ph-title">{title === "Ask HH" ? "Ask HH" : title}</span>
          <u className="hhd-av" aria-hidden="true">HH</u>
        </div>
        <div className="hhd-ph-body" key={tab}>
          {tab === 0 && <PhToday p={p} rows={rows} go={go} />}
          {tab === 1 && <PhPipeline p={p} rows={rows} advance={advance} />}
          {tab === 2 && <PhRecords p={p} rows={rows} />}
          {tab === 3 && <PhDiary p={p} />}
          {tab === 4 && <PhInsights p={p} rows={rows} />}
          {tab === 5 && <PhAsk p={p} rows={rows} />}
        </div>
        <nav className="hhd-ph-tabs" aria-label={`${p.label} tabs`}>
          {TABS.map(([l, ic], i) => (
            <button key={l} type="button" className={i === tab ? "on" : undefined} aria-current={i === tab ? "page" : undefined} onClick={() => go(i)}>
              <Ico n={ic} sw={1.6} /><span>{l}</span>
            </button>
          ))}
        </nav>
      </div>
    </IPhone>
  );
}

function PhToday({ p, rows, go }: { p: Practice; rows: { stage: number }[]; go: (i: number) => void }) {
  const k0 = p.kpis[0]!, k2 = p.kpis[2]!;
  const open = rows.filter((r) => r.stage < p.stages.length - 1).length;
  return (
    <>
      <div className="hhd-sub">{p.today} · Mon 7 Dec</div>
      <div className="hhd-ph-kpis">
        {[k0, k2].map((k) => (
          <div key={k.l} className="hhd-ph-kpi"><small>{k.l}</small><b>{k.v}</b><i>{k.d}</i><Spark v={k.t} className="hhd-spark" /></div>
        ))}
      </div>
      <section className="hhd-card">
        <header><small>Next up · {open} open</small><button type="button" onClick={() => go(3)}>Diary</button></header>
        {p.diary.slice(0, 3).map((d) => (
          <div key={d.t} className="hhd-li"><i className="hhd-time">{d.time}</i><div><b>{d.t}</b><span>{d.sub}</span></div></div>
        ))}
      </section>
      <section className="hhd-card">
        <header><small>Live activity</small></header>
        {p.live.slice(0, 2).map((d) => (
          <div key={d.t} className="hhd-li"><u className="hhd-badge">{d.b}</u><div><b>{d.t}</b><span>{d.sub}</span></div><em>{d.time}</em></div>
        ))}
      </section>
    </>
  );
}

function PhPipeline({ p, rows, advance }: { p: Practice; rows: Parameters<typeof stageCounts>[1]; advance: (i: number) => void }) {
  const counts = stageCounts(p, rows);
  const [st, setSt] = useState(() => Math.max(0, counts.indexOf(Math.max(...counts))));
  const last = p.stages.length - 1;
  const list = rows.map((r, i) => ({ r, i })).filter((x) => x.r.stage === st);
  return (
    <>
      <div className="hhd-seg" role="tablist" aria-label="Stages">
        {p.stages.map((s, i) => (
          <button key={s} type="button" role="tab" aria-selected={i === st} className={i === st ? "on" : undefined} onClick={() => setSt(i)}>{s}<em>{counts[i]}</em></button>
        ))}
      </div>
      {list.length === 0 && <div className="hhd-empty">Nothing at this stage.</div>}
      {list.map(({ r, i }) => (
        <section key={r.c[0]} className="hhd-card hhd-deal">
          <div><b>{r.c[0]}</b><span>{r.c[1]} · {r.c[2]}</span></div>
          <div className="hhd-deal-r">
            <u className="hhd-av">{initials(r.c[3])}</u>
            {st < last ? <button type="button" className="hhd-adv" onClick={() => advance(i)}>Advance <Ico n="chevron" sw={2.2} /></button> : <em className="hhd-done"><Ico n="check" sw={2.4} /> {p.stages[last]}</em>}
          </div>
        </section>
      ))}
    </>
  );
}

function PhRecords({ p, rows }: { p: Practice; rows: Parameters<typeof stageCounts>[1] }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const list = rows.filter((r) => r.c.join(" ").toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <label className="hhd-find"><Ico n="search" sw={2} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${p.primary.toLowerCase()}`} aria-label={`Search ${p.primary}`} /></label>
      <section className="hhd-card hhd-flush">
        {list.length === 0 && <div className="hhd-empty">No matches.</div>}
        {list.map((r) => {
          const on = open === r.c[0];
          return (
            <div key={r.c[0]} className={on ? "hhd-rec on" : "hhd-rec"}>
              <button type="button" onClick={() => setOpen(on ? null : r.c[0])} aria-expanded={on}>
                <div><b>{r.c[0]}</b><span>{r.c[1]}</span></div>
                <em className="hhd-pill" data-t={STAGE_TONE(r.stage, p.stages.length)}>{p.stages[r.stage]}</em>
              </button>
              {on && <dl><div><dt>{p.cols[2]}</dt><dd>{r.c[2]}</dd></div><div><dt>{p.cols[3]}</dt><dd>{r.c[3]}</dd></div></dl>}
            </div>
          );
        })}
      </section>
    </>
  );
}

function PhDiary({ p }: { p: Practice }) {
  const [done, setDone] = useState<Record<number, boolean>>({});
  const open = p.diary.filter((_, i) => !done[i]).length;
  return (
    <>
      <section className="hhd-card">
        <header><small>Engagement diary · {open} open</small></header>
        {p.diary.map((d, i) => (
          <button key={d.t} type="button" className={done[i] ? "hhd-chk on" : "hhd-chk"} aria-pressed={!!done[i]} onClick={() => setDone((x) => ({ ...x, [i]: !x[i] }))}>
            <span className="hhd-circ">{done[i] && <Ico n="check" sw={3} />}</span>
            <span><b>{d.t}</b><span>{d.time} · {d.sub}</span></span>
          </button>
        ))}
      </section>
      <section className="hhd-card">
        <header><small>Live activity</small></header>
        {p.live.map((d) => (
          <div key={d.t} className="hhd-li"><u className="hhd-badge">{d.b}</u><div><b>{d.t}</b><span>{d.sub}</span></div><em>{d.time}</em></div>
        ))}
      </section>
    </>
  );
}

function PhInsights({ p, rows }: { p: Practice; rows: Parameters<typeof stageCounts>[1] }) {
  const counts = stageCounts(p, rows);
  const total = counts.reduce((a, b) => a + b, 0) || 1;
  return (
    <>
      <section className="hhd-card">
        <header><small>{p.bars.title}</small></header>
        {p.bars.items.map(([n, v]) => (
          <div key={n} className="hhd-bar"><b>{n}<em>{v}%</em></b><i><s style={{ width: `${v}%` }} /></i></div>
        ))}
      </section>
      <section className="hhd-card">
        <header><small>Stage mix</small></header>
        <div className="hhd-stack">{counts.map((c, i) => <s key={p.stages[i]} style={{ flex: c || 0.0001 }} data-i={i} title={`${p.stages[i]} ${c}`} />)}</div>
        <div className="hhd-legend">{p.stages.map((s, i) => <span key={s}><i data-i={i} />{s} {Math.round(((counts[i] ?? 0) / total) * 100)}%</span>)}</div>
      </section>
      <div className="hhd-facts">{p.facts.map(([l, v]) => <div key={l}><b>{v}</b><small>{l}</small></div>)}</div>
    </>
  );
}

export type Msg = { me: boolean; t: string };
export function useChat(p: Practice, rows: Parameters<typeof stageCounts>[1]) {
  const [msgs, setMsgs] = useState<Msg[]>([{ me: false, t: `Good morning. I can see ${rows.length} ${p.noun}s and ${p.diary.length} diary items today.` }]);
  const timer = useRef<number | null>(null);
  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);
  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    setMsgs((m) => [...m, { me: true, t: text }]);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMsgs((m) => [...m, { me: false, t: answer(p, rows, text) }]), 450);
  };
  return { msgs, ask };
}

function PhAsk({ p, rows }: { p: Practice; rows: Parameters<typeof stageCounts>[1] }) {
  const { msgs, ask } = useChat(p, rows);
  const [v, setV] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = end.current?.parentElement; if (el) el.scrollTop = el.scrollHeight; }, [msgs]);
  return (
    <div className="hhd-chat">
      <div className="hhd-msgs">
        {msgs.map((m, i) => <p key={i} className={m.me ? "me" : undefined}>{m.t}</p>)}
        <div ref={end} />
      </div>
      <div className="hhd-sug">{SUGGEST.map((s) => <button key={s} type="button" onClick={() => ask(s)}>{s}</button>)}</div>
      <form className="hhd-ask" onSubmit={(e) => { e.preventDefault(); ask(v); setV(""); }}>
        <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Ask H-Hunters AI" aria-label="Ask HH" />
        <button type="submit" aria-label="Send"><Ico n="send" sw={2} /></button>
      </form>
    </div>
  );
}
