# H-Hunters

Institutional website for **H-Hunters** — recruitment, executive search, real estate
talent, private household staffing and consultancy across the UAE, GCC, UK, Europe
and wider international markets.

The production application lives in [`frontend/`](./frontend). It is a fully
independent React + Vite + TanStack Router single-page application with **no
dependency on Lovable, Emergent, or any other website-builder runtime**.

## Deploy to Vercel

Import this GitHub repository into Vercel. Two configurations both work:

1. **Recommended (this repository's default):** leave the Vercel Root Directory
   empty. The root [`vercel.json`](./vercel.json) installs and builds `frontend/`
   and publishes `frontend/dist`.
2. **Alternative:** set the Vercel project Root Directory to `frontend`. The
   nested [`frontend/vercel.json`](./frontend/vercel.json) then takes over.

SPA rewrites send unknown paths to `index.html`, so deep links such as
`/real-estate/recruitment` resolve correctly. `cleanUrls` is off on purpose:
Vercel otherwise looks for `/about.html` and returns 404 before the rewrite.

No environment variables are required.

## Local development

Requires Node.js 20+.

```sh
npm --prefix frontend install
npm --prefix frontend run dev     # http://localhost:3000
npm --prefix frontend run build   # static output in frontend/dist
```

Or from the repository root after `npm --prefix frontend install`:

```sh
npm run dev
npm run build
```

## Standalone static pages

`npm run build` now also **prerenders every route to its own standalone HTML file**
(`dist/<route>/index.html`, 143 pages: home, top-level pages, 26 capabilities, 24 sectors,
22 domestic roles, 14 real-estate pages, 19 about pages, 17 contact pages, hubs).
Each file contains the full page content, per-page `<title>`/meta/canonical tags, and
relative links/asset paths, so the pages work on any static host (and open from disk
for reading). When served over http(s) the React app takes over for interactivity.
`dist/spa.html` is the fallback for unknown URLs (see `vercel.json`).

Route list: `frontend/prerender/routes.json`. Pipeline: client build -> SSR bundle
(`prerender/vite.ssr.config.ts`) -> `prerender/prerender.mjs`.
