# Image toolkit

Order of work (run inside `frontend/`):

1. `PEXELS_API_KEY=your_key npm run images:source` (free key: pexels.com/api)
   - Pexels allows 200 requests/hour, Unsplash demo keys only 50/hour. Each photo needs 1-3 requests.
   - Progress is saved after every photo. If the limit is hit it stops; re-run later, or use `npm run images:source:wait`.
2. Open `audit/image-source-report.csv`. Check the `link` and `description` of every row that is not `high`
   (`medium`, `low`, `unscored`). Rows for opaque keys (mmK1, rsv4, ...) deserve a look too.
   To redo one: clear its `replace_with` in `photo-replacements.json`, add a phrase in `query-overrides.json`, re-run step 1.
3. `npm run images:apply` - writes ids into `src/lib/photos.ts`; skips anything already used in `src/`.
4. `npm run build && npm run images:audit`, then send the new audit CSVs.

Other commands: `npm run images:inline` lists image URLs hard-coded outside photos.ts
(currently HeroCarousel.tsx:43 and routes/index.tsx:33; the latter is the same photo as `rsv14`).
Flags for image-source.mjs: `--wait --loose --no-verify --redo-low --dry-run`.
