import { useCallback, useState } from "react";
import type { Practice, RowT } from "./data";

/** Rows are live state: advancing a card or adding a record updates every view of the same workspace. */
export function useRows(p: Practice) {
  const [rows, setRows] = useState<RowT[]>(p.rows);
  const last = p.stages.length - 1;
  const advance = useCallback(
    (i: number) => setRows((r) => r.map((x, k) => (k === i && x.stage < last ? { ...x, stage: x.stage + 1 } : x))),
    [last],
  );
  const add = useCallback(() => {
    setRows((r) => {
      if (r.some((x) => x.c[0] === p.newRow.c[0])) return r;
      return [{ ...p.newRow, c: [...p.newRow.c] as RowT["c"] }, ...r];
    });
  }, [p]);
  return { rows, advance, add, hasNew: rows.some((x) => x.c[0] === p.newRow.c[0]) };
}

export const stageCounts = (p: Practice, rows: RowT[]) => p.stages.map((_, i) => rows.filter((r) => r.stage === i).length);

/** Small rule-based assistant over the workspace data, so "Ask HH" answers from the same records the screens show. */
export function answer(p: Practice, rows: RowT[], q: string): string {
  const s = q.toLowerCase();
  const counts = stageCounts(p, rows);
  if (/pipeline|summar|status|overview/.test(s)) {
    return `${rows.length} ${p.noun}s in flight. ` + p.stages.map((n, i) => `${counts[i]} ${n.toLowerCase()}`).join(", ") + ".";
  }
  if (/attention|risk|stuck|first|new|early|start/.test(s)) {
    const first = rows.filter((r) => r.stage === 0).map((r) => r.c[0]);
    return first.length ? `Waiting for a first move (${p.stages[0]}): ${first.slice(0, 3).join("; ")}.` : "Nothing is waiting at the first stage.";
  }
  if (/diary|today|next|meeting|schedule|agenda/.test(s)) {
    const d = p.diary[0];
    return d ? `Next in your diary: ${d.t} at ${d.time}, ${d.sub}. ${p.diary.length - 1} more follow today.` : "Your diary is clear.";
  }
  if (/close|closing|done|won|placed|sold|paid|complete/.test(s)) {
    const done = rows.filter((r) => r.stage === p.stages.length - 1).map((r) => r.c[0]);
    return done.length ? `Completed: ${done.join("; ")}.` : "Nothing has completed yet.";
  }
  const words = s.split(/\W+/).filter((w) => w.length > 2);
  const hit = rows.filter((r) => words.some((w) => r.c.join(" ").toLowerCase().includes(w)));
  if (hit.length) return `Found ${hit.length}: ` + hit.slice(0, 3).map((r) => `${r.c[0]} (${p.stages[r.stage]})`).join("; ") + ".";
  return `Try "pipeline summary", "what needs attention" or "next in my diary".`;
}

export const SUGGEST = ["Pipeline summary", "What needs attention?", "Next in my diary"];
