import type { IconName } from "./data";

/** Small stroke icon set for the device apps (no external icon dependency, so the devices render the same everywhere). */
const P: Record<IconName, string> = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4",
  people: "M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11ZM3.5 19c.4-3 2.6-4.8 5.5-4.8s5.1 1.8 5.5 4.8M16.5 5.2a3 3 0 0 1 0 5.6M18 14.6c1.6.6 2.6 2 2.9 4.4",
  briefcase: "M4 8h16v10.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8ZM9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13h16",
  wallet: "M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3M4 7.5V17a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 7.5ZM16 13.5h2",
  compass: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM15.5 8.5l-2 5-5 2 2-5 5-2Z",
  building: "M6 20V5.5A1.5 1.5 0 0 1 7.5 4h6A1.5 1.5 0 0 1 15 5.5V20M15 9h2.5A1.5 1.5 0 0 1 19 10.5V20M3.5 20h17M9 8h2M9 11.5h2M9 15h2",
  key: "M8.5 14.5a4 4 0 1 1 3.2-6.4l7.3 0M16 8.1v3M19 8.1v2M11 11.5 4.5 18v2h2.5v-1.5H8.5V17h1.5l1.5-1.5",
  bed: "M3.5 18V7M3.5 14h17v4M20.5 14v-2.5a2.5 2.5 0 0 0-2.5-2.5h-7v5M7 11.5a1.5 1.5 0 1 0 0-.01",
  shield: "M12 3.5 5 6v5.6c0 4 2.8 7 7 8.9 4.2-1.9 7-4.9 7-8.9V6l-7-2.5ZM9 12l2.2 2.2L15.2 10",
  today: "M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z",
  pipeline: "M3.5 16.5 9 11l3.5 3.5 7-7.5M15 7h5.5v5.5",
  records: "M4 5.5h16v13H4zM4 10h16M10 10v8.5",
  diary: "M5 6.5h14V19H5zM5 10.5h14M8.5 4v4M15.5 4v4M8.5 14h2M13.5 14h2M8.5 16.8h2",
  insights: "M5.5 19V12M10 19V6M14.5 19v-9M19 19V9.5M4 19.5h16",
  sparkle: "M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6L12 4ZM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z",
  bell: "M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5l1.5-1.5ZM10 20.5a2 2 0 0 0 4 0",
  plus: "M12 5v14M5 12h14",
  chevron: "M9 6l6 6-6 6",
  sort: "M8 9l4-4 4 4M8 15l4 4 4-4",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4",
  moon: "M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z",
  panel: "M4.5 6.5a2.5 2.5 0 0 1 2.5-2.5h10a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1-2.5 2.5H7a2.5 2.5 0 0 1-2.5-2.5v-11ZM9.5 4.2v15.6",
  send: "M4 12 20 4l-5.5 16-3.2-6.3L4 12Z",
  check: "M5 12.5l4.2 4.2L19 7",
  close: "M6 6l12 12M18 6 6 18",
  list: "M8.5 6.5H20M8.5 12H20M8.5 17.5H20M4 6.5h.01M4 12h.01M4 17.5h.01",
  users: "M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11ZM3.5 19c.4-3 2.6-4.8 5.5-4.8s5.1 1.8 5.5 4.8",
  file: "M7 3.5h6.5L18 8v12.5H7zM13.5 3.5V8H18M9.5 12.5h5M9.5 15.5h5",
  target: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 11.2a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Z",
  chart: "M4 19.5h16M6.5 15l3.5-4 3 2.5 4.5-6",
  clock: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 7.5V12l3 2",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM19 12a7 7 0 0 0-.1-1.3l1.8-1.4-1.8-3.1-2.1.8a7 7 0 0 0-2.2-1.3L14.2 3h-3.6l-.4 2.7a7 7 0 0 0-2.2 1.3l-2.1-.8-1.8 3.1 1.8 1.4a7 7 0 0 0 0 2.6l-1.8 1.4 1.8 3.1 2.1-.8a7 7 0 0 0 2.2 1.3l.4 2.7h3.6l.4-2.7a7 7 0 0 0 2.2-1.3l2.1.8 1.8-3.1-1.8-1.4c.1-.4.1-.9.1-1.3Z",
  mail: "M4 6.5h16v11H4zM4.5 7.5 12 13l7.5-5.5",
  bolt: "M13 3 5.5 13.2H11L10 21l8-10.5h-5.6L13 3Z",
};

export function Ico({ n, className, sw = 1.7 }: { n: IconName; className?: string; sw?: number }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={P[n]} />
    </svg>
  );
}

/** Smooth sparkline path from values (same Catmull-Rom smoothing as the NK&CO KPI tiles). */
export function smooth(xs: number[], ys: number[]) {
  let d = `M${xs[0]},${ys[0]}`;
  for (let i = 0; i < xs.length - 1; i++) {
    const x0 = xs[i - 1] ?? xs[i]!, y0 = ys[i - 1] ?? ys[i]!;
    const x1 = xs[i]!, y1 = ys[i]!, x2 = xs[i + 1]!, y2 = ys[i + 1]!;
    const x3 = xs[i + 2] ?? x2, y3 = ys[i + 2] ?? y2;
    d += ` C${(x1 + (x2 - x0) / 6).toFixed(1)},${(y1 + (y2 - y0) / 6).toFixed(1)} ${(x2 - (x3 - x1) / 6).toFixed(1)},${(y2 - (y3 - y1) / 6).toFixed(1)} ${x2},${y2}`;
  }
  return d;
}

export function Spark({ v, className }: { v: number[]; className?: string }) {
  const W = 100, H = 28;
  const lo = Math.min(...v), hi = Math.max(...v);
  const xs = v.map((_, i) => (i * W) / (v.length - 1));
  const ys = v.map((q) => H - 3 - ((q - lo) / (hi - lo || 1)) * (H - 6));
  return (
    <svg className={className} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={smooth(xs, ys)} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
