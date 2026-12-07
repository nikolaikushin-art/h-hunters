# Opening sequence (hero + six sections on every page)

- Content: `src/lib/openings.ts` (feed items, per-topic mandates, library tiles, insights, questions, markets).
  Topics resolve from the pathname; capability pages inject their own name and related capabilities.
- Components: `src/components/site/opening-kit.tsx` (`OpeningSequence`).
- Hero: `PageHero` in `Layout.tsx` adds a glass "Latest" card and renders the sequence after itself.
  Bespoke heroes call `<OpeningSequence />` directly (routes, `CapabilityPage`, `FolioImageHero`, `SectorBriefing`).
- Mandates are anonymised and contain no client names or figures. Replace with real case studies when approved.

## Redesign (v2)
`opening-kit.tsx` now renders eleven sections in the H-Hunters system (square corners, burgundy eyebrow + serif headline + rule, hairline grids, ink / blush / paper surfaces):
feed · featured collections · mandates · practice library · journal banner · news & insights · institute banner · related expertise + markets · subscribe · careers · about/promo trio.
