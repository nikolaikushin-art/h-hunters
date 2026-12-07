# Repository guide

H-Hunters marketing website. Independent React + Vite + TanStack Router single-page
application with no builder/runtime lock-in.

- Content lives in `src/lib/*` (typed data) and is rendered by routes in `src/routes/*`.
- Shared layout and page renderers live in `src/components/site/*`.
- Design tokens are defined in `src/styles.css` (Tailwind v4 `@theme`). Use tokens; do not
  hardcode colours in components.
- Build with `npm run build` (static output to `dist/`). Deploys to Vercel via `vercel.json`.
