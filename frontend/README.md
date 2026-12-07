# H-Hunters

International professional-services website for **H-Hunters** — recruitment, executive
search, real estate talent, private household staffing and consultancy across the UAE,
GCC, UK, Europe and wider international markets.

This is a fully independent, portable web application. It has **no dependency on any
website builder, hosted runtime, or proprietary SDK** and can be cloned and deployed
anywhere that serves a static single-page application.

## Tech stack

- **React 19** + **TypeScript**
- **Vite** (build & dev server)
- **TanStack Router** (file-based routing, client-side SPA)
- **Tailwind CSS v4**
- **shadcn/ui** primitives + **lucide-react** icons

## Local development

Requires Node.js 20+.

```sh
npm install       # or: yarn install
npm run dev       # starts the dev server on http://localhost:3000
```

## Production build

```sh
npm run build     # outputs a static SPA to ./dist
npm run preview   # serves the production build locally
```

## Deployment (Vercel)

This app sits in `frontend/` inside a GitHub monorepo. Deploying from the
repository root **without** a root `vercel.json` produces Vercel's `404: NOT_FOUND`
because there is no `index.html` at the repo root.

The repository root now contains `vercel.json` which:

- installs dependencies inside `frontend/`
- runs `vite build`
- publishes `frontend/dist`
- rewrites all routes to `index.html` (SPA)

Alternatively, set the Vercel project **Root Directory** to `frontend`.

No environment variables are required.

## Project structure

```
index.html                # SPA entry document
src/
  main.tsx                # client entry (RouterProvider)
  router.tsx              # router factory
  routes/                 # file-based routes (pages)
  components/
    site/                 # layout, header, footer, shared UI + page renderers
    ui/                   # shadcn/ui primitives
  lib/                    # content data (capabilities, real-estate, domestic roles, photos)
  styles.css              # Tailwind v4 theme & design tokens
public/                   # static assets
vercel.json               # Vercel deployment configuration
```
