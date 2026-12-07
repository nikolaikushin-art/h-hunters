import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Ico } from "./icons";
import { PAD_ORDER, PHONE_SETS, PHONE_TABS, pick } from "./data";
import { PhoneApp } from "./Phone";
import { QUAD_PHOTOS, TRIO_PHOTOS } from "./people";
import { PadApp } from "./Pad";

/**
 * Hero device stage (replaces the three practice cards).
 * Loop: four practice sections (iPad-sized, 2 x 2, text inside) → three iPhones → one big iPad 13" → three smaller people photos → repeat.
 * Same structure as the NK&CO device demo; every screen is a working app. Pauses on hover / touch / focus.
 */
const SHOW_MS = 5200;
const PHOTO_MS = 4400;
/** 0 four sections · 1 three phones · 2 iPad · 3 three photos */
type Phase = 0 | 1 | 2 | 3;
const PW = 300, PH = 648, G = 24;
const DW = 1024, DH = 768;
const CAP = 64; // height reserved for the bottom control bar (screen px)

type Box = { w: number; h: number };

export function HeroDevices() {
  const arena = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<Box>({ w: 720, h: 540 });
  const [phase, setPhase] = useState<Phase>(0);
  const [trioI, setTrioI] = useState(0);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [set, setSet] = useState(0);
  const padRef = useRef(PAD_ORDER.length - 1); // index of the practice the iPad shows next
  const [padId, setPadId] = useState(PAD_ORDER[0]!);
  const [ready, setReady] = useState(false); // slides stay hidden until the client has mounted and measured
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [hold, setHold] = useState(false);
  const holdT = useRef<number | null>(null);

  // size of the drawing area
  useEffect(() => {
    const el = arena.current;
    if (!el) return;
    const read = () => { const r = el.getBoundingClientRect(); if (r.width > 20 && r.height > 20) setBox((b) => (Math.abs(b.w - r.width) < 0.5 && Math.abs(b.h - r.height) < 0.5 ? b : { w: r.width, h: r.height })); };
    read();
    setReady(true);
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // honour reduced motion: start paused
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  const goBig = useCallback(() => { setPhase(0); }, []);
  const goPhones = useCallback(() => { setSet((s) => (s + 1) % PHONE_SETS.length); setPhase(1); }, []);
  const goPad = useCallback(() => { padRef.current = (padRef.current + 1) % PAD_ORDER.length; setPadId(PAD_ORDER[padRef.current]!); setPhase(2); }, []);
  const goTrio = useCallback(() => { setTrioI((i) => (i + 1) % TRIO_PHOTOS.length); setPhase(3); }, []);
  const goPhase = useCallback((p: Phase) => ([goBig, goPhones, goPad, goTrio][p]!)(), [goBig, goPhones, goPad, goTrio]);

  const running = playing && !hover && !focus && !hold;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => goPhase(((phase + 1) % 4) as Phase), phase === 0 || phase === 3 ? PHOTO_MS : SHOW_MS);
    return () => window.clearTimeout(id);
  }, [running, phase, goPhase]);

  const touch = () => {
    setHold(true);
    if (holdT.current) window.clearTimeout(holdT.current);
    holdT.current = window.setTimeout(() => setHold(false), 14000);
  };
  const onDown = (e: React.PointerEvent) => { touch(); swipe.current = { x: e.clientX, y: e.clientY }; };
  const onUp = (e: React.PointerEvent) => {
    const st = swipe.current; swipe.current = null;
    if (!st || e.pointerType === "mouse") return;
    const dx = e.clientX - st.x, dy = e.clientY - st.y;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6 && phase !== 2) goPhase(((phase + (dx < 0 ? 1 : 3)) % 4) as Phase);
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight") { touch(); goPhase(((phase + 1) % 4) as Phase); }
    if (e.key === "ArrowLeft") { touch(); goPhase(((phase + 3) % 4) as Phase); }
  };
  useEffect(() => () => { if (holdT.current) window.clearTimeout(holdT.current); }, []);

  const { w, h: H } = box;
  const h = Math.max(H - CAP, 120); // device area (above the control bar); photos use the full height H
  const dTop = 6;
  // ---- layout: phones
  const SIDE = 0.93;
  const s1 = Math.min((w * 0.97) / (PW * (1 + 2 * SIDE) + 2 * G), (h * 0.96) / PH);
  const PEEK = 0.42; // share of a side phone that shows beside the centre phone when they overlap
  const s2 = Math.min((w * 0.97) / (PW * (1 + 2 * 0.88 * PEEK)), (h * 0.96) / PH);
  const overlap = s2 > s1 * 1.12;
  const phones = (() => {
    if (!overlap) {
      const sc = [SIDE * s1, s1, SIDE * s1];
      let x = (w - (PW * s1 * (1 + 2 * SIDE) + 2 * G * s1)) / 2;
      return sc.map((s, i) => {
        const o = { s, left: x, top: dTop + (h - PH * s) / 2, z: i === 1 ? 3 : 2, dim: i !== 1 };
        x += PW * s + G * s1;
        return o;
      });
    }
    const cx = w / 2, cs = s2, ss = 0.88 * s2;
    return [
      { s: ss, left: cx - (PW * cs) / 2 - PW * ss * PEEK, top: dTop + (h - PH * ss) / 2, z: 1, dim: true },
      { s: cs, left: cx - (PW * cs) / 2, top: dTop + (h - PH * cs) / 2, z: 3, dim: false },
      { s: ss, left: cx + (PW * cs) / 2 - PW * ss * (1 - PEEK), top: dTop + (h - PH * ss) / 2, z: 1, dim: true },
    ];
  })();
  // ---- layout: iPad (full-bleed screen, no bezel; the app lays itself out to the panel size)
  const portrait = w / H < 1.08;
  const baseW = portrait ? DH : DW, minH = portrait ? 700 : 560;
  const ps = Math.min(w / baseW, H / minH);
  const dw = w / ps, dh = H / ps;
  const pad = { s: ps, left: 0, top: 0 };

  const ids = PHONE_SETS[set]!;
  const trio = TRIO_PHOTOS[trioI]!;
  const cur = phase === 1 ? pick(ids[1]) : phase === 2 ? pick(padId) : null;
  const link = phase === 0 ? QUAD_PHOTOS[0]! : phase === 3 ? trio[0]! : null;
  const names = phase === 0 ? QUAD_PHOTOS.map((q) => q.label).join(" · ") : phase === 1 ? ids.map((i) => pick(i).label).join(" · ") : phase === 2 ? pick(padId).crm : trio.map((t) => t.label).join(" · ");
  const frame = { left: 0, top: 0, width: w, height: H };
  const photoR = 22;

  return (
    <div
      className="hhd-stage"
      data-ready={ready ? "1" : "0"}
      role="region"
      aria-roledescription="carousel"
      aria-label="H-Hunters people and workspace apps on iPhone and iPad"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHover(true); }}
      onPointerLeave={() => setHover(false)}
      onPointerDown={onDown}
      onPointerUp={onUp}
      onPointerCancel={() => { swipe.current = null; }}
      onKeyDown={onKey}
      tabIndex={0}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
    >
      <div className="hhd-glow" aria-hidden="true" />
      <div className="hhd-arena" ref={arena} style={{ visibility: ready ? undefined : "hidden" }}>
        {/* 3 phones */}
        {phones.map((ph, i) => (
          <div
            key={i}
            className="hhd-slot"
            data-on={phase === 1 ? "1" : "0"}
            data-dim={ph.dim ? "1" : "0"}
            aria-hidden={phase === 1 ? undefined : true}
            inert={phase === 1 ? undefined : true}
            style={{ left: ph.left, top: ph.top, width: PW * ph.s, height: PH * ph.s, zIndex: ph.z, transitionDelay: phase === 1 ? `${i * 70}ms` : "0ms" }}
          >
            <div className="hhd-fit" style={{ width: PW, height: PH, transform: `scale(${ph.s})` }}>
              <PhoneApp key={ids[i]} p={pick(ids[i]!)} tab0={PHONE_TABS[i]!} active={phase === 1 && playing && !hover && !focus && !hold ? true : false} label={`${pick(ids[i]!).label} app on iPhone`} />
            </div>
          </div>
        ))}
        {/* 1 iPad */}
        <div
          className="hhd-slot hhd-slot-pad"
          data-on={phase === 2 ? "1" : "0"}
          aria-hidden={phase === 2 ? undefined : true}
          inert={phase === 2 ? undefined : true}
          style={{ left: 0, top: 0, width: w, height: H, zIndex: 4 }}
        >
          <div className="hhd-fit hhd-fit-pad" style={{ width: dw, height: dh, transform: `scale(${pad.s})`, ["--cap-pad" as string]: `${CAP / pad.s}px` }}>
            <PadApp id={padId} portrait={portrait} onId={(id) => { setPadId(id); touch(); }} label="H-Hunters workspace on iPad" />
          </div>
        </div>
        {/* 0 · four practice sections, same frame as the iPad, text inside each photo */}
        <div className="hhd-slot hhd-quad" data-portrait={portrait ? "1" : "0"} data-on={phase === 0 ? "1" : "0"} aria-hidden={phase === 0 ? undefined : true} inert={phase === 0 ? undefined : true}
          style={{ ...frame, zIndex: 4 }}>
          {QUAD_PHOTOS.map((q, i) => (
            <Link key={q.n} to={q.to} {...(q.params ? { params: q.params } : {})} className="hhd-qtile" style={{ borderRadius: Math.max(14, photoR - 2), transitionDelay: `${i * 80}ms` }}>
              <img src={q.src} alt="" loading={i === 0 ? "eager" : "lazy"} decoding="async" draggable={false} data-on="1" className="hhd-img no-reveal" style={{ objectPosition: q.pos }} />
              <span className="hhd-shade" />
              <span className="hhd-qtop"><i>{q.n}</i><s><Ico n="chevron" sw={2} /></s></span>
              <span className="hhd-qcap">
                <small>{q.label}</small>
                <b>{q.line}</b>
                <em>{q.desc}</em>
                <u>{q.cta}<Ico n="chevron" sw={2} /></u>
              </span>
            </Link>
          ))}
        </div>
        {/* 3 · three smaller photos */}
        <div className="hhd-slot hhd-trio" data-portrait={portrait ? "1" : "0"} data-on={phase === 3 ? "1" : "0"} aria-hidden={phase === 3 ? undefined : true} inert={phase === 3 ? undefined : true}
          style={{ ...frame, zIndex: 4 }}>
          {TRIO_PHOTOS.flatMap((set3, si) => set3.map((t, ti) => (
            <Link key={`${si}-${ti}`} to={t.to} {...(t.params ? { params: t.params } : {})} tabIndex={si === trioI ? 0 : -1} data-on={si === trioI ? "1" : "0"} className="hhd-ptile" style={{ borderRadius: Math.max(14, photoR - 4), transitionDelay: `${ti * 90}ms`, gridColumn: portrait ? 1 : ti + 1, gridRow: portrait ? ti + 1 : 1 }}>
              <img src={t.src} alt="" loading="lazy" decoding="async" draggable={false} className="hhd-img no-reveal" data-on="1" style={{ objectPosition: t.pos }} />
              <span className="hhd-shade" />
              <span className="hhd-photocap"><small>{t.label}</small><b>{t.line}</b></span>
            </Link>
          )))}
        </div>
      </div>

      <div className="hhd-cap">
        <button type="button" className="hhd-playbtn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause devices" : "Play devices"}>
          {playing ? <svg viewBox="0 0 12 12" width="11" height="11" fill="currentColor" aria-hidden="true"><rect x="2" y="1.5" width="2.8" height="9" rx=".6" /><rect x="7.2" y="1.5" width="2.8" height="9" rx=".6" /></svg> : <svg viewBox="0 0 12 12" width="11" height="11" fill="currentColor" aria-hidden="true"><path d="M3 1.8v8.4L10 6 3 1.8Z" /></svg>}
        </button>
        <div className="hhd-pager" role="tablist" aria-label="Stage view">
          {(["Team", "iPhone", "iPad", "People"] as const).map((t, i) => (
            <button key={t} type="button" role="tab" aria-selected={phase === i} className={phase === i ? "on" : undefined} onClick={() => { touch(); goPhase(i as Phase); }}>{t}</button>
          ))}
        </div>
        <span className="hhd-capname" aria-live="off">{names}</span>
        <Link to={(cur ? cur.to : link!.to) as string} {...((cur ? cur.params : link!.params) ? { params: (cur ? cur.params : link!.params) as Record<string, string> } : {})} className="hhd-open">
          Open page <Ico n="chevron" sw={2} />
        </Link>
      </div>
    </div>
  );
}
