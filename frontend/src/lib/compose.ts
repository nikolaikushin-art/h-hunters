import type { ReactNode } from "react";

/** Deterministic PRNG seeded by a stable string (SSR + client agree → no hydration drift). */
export function seededRng(seed: string) {
  let s = 0;
  for (let i = 0; i < seed.length; i++) s = (Math.imul(s, 31) + seed.charCodeAt(i)) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleInPlace<T>(arr: T[], rng: () => number): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

export type ComposeBlock = { k: string; zone: "a" | "b" | "c"; opt?: boolean; node: ReactNode };

/**
 * Compose a page body from a shared component vocabulary so no two pages of the same type
 * read identically. Blocks are shuffled WITHIN three narrative zones (establish → argue →
 * prove) and a seeded number of optional blocks are dropped, so both section ORDER and the
 * section SET vary per page. Seeded by a stable key ⇒ consistent across SSR + client.
 */
export function composeBlocks(seed: string, blocks: ComposeBlock[], maxDrop = 2): ComposeBlock[] {
  const rng = seededRng(seed);
  const optionalKeys = shuffleInPlace(
    blocks.filter((b) => b.opt).map((b) => b.k),
    rng,
  );
  const dropCount = optionalKeys.length
    ? 1 + Math.floor(rng() * Math.min(maxDrop, optionalKeys.length))
    : 0;
  const dropped = new Set(optionalKeys.slice(0, Math.min(dropCount, optionalKeys.length)));
  const kept = blocks.filter((b) => !dropped.has(b.k));
  const a = shuffleInPlace(
    kept.filter((b) => b.zone === "a"),
    rng,
  );
  const b = shuffleInPlace(
    kept.filter((b) => b.zone === "b"),
    rng,
  );
  const c = shuffleInPlace(
    kept.filter((b) => b.zone === "c"),
    rng,
  );
  return [...a, ...b, ...c];
}
