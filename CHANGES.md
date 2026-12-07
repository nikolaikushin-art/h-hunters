## Round 72 — header tone
- Sticky header background slightly darker (5% ink mixed into the page background) with a matching border; dark-image state unchanged.

## Round 71 — header wider
- Side inset of header and hero bands reduced (--band-gap now 6-10px, was 8-24px); header inner padding 1.4rem -> .9rem and the 100rem inner cap removed, so logo and buttons sit closer to the edges. Hero and header still share one edge.
- Not run: npm install/build (no network).

## Round 70 — header radius
- Sticky header corner radius reduced from the hero band radius (24-36px, near pill) to 16px (--header-radius). Side inset still matches the hero.

## Round 69 — hero: no dead areas
- HeroCarousel copy column is now one tight stack (category, headline, paragraph, buttons, rail) with no centring/spreading, so nothing floats apart; tighter spacing between each piece.
- Practice cards stretch to the copy column's height on desktop (grid items-stretch, h-full chain) instead of a fixed 27rem, so the two columns always end on the same line; 3-up grid from tablet (3:4), swipe row on phones.
- Slide 05 headline set to two lines so column/card height does not jump between slides.
- Service band sits directly under the hero (no gap); paragraph size scales with viewport on large screens.
- Home hero paragraph size on large screens now wins over the global `main section p` clamp (was silently ignored); tablet headline and paragraph widen to fill the row (no empty right half at 640-1023px).
- Not run: npm install/build (no network). Check at 390, 820, 1280, 1440, 1920 and 2560 wide.

## Round 68 — rounded header panel
- Header is now a floating rounded panel with the same side inset (--band-gap) and corner radius (--band-radius) as the hero bands, so header and hero share one left/right edge with an even .5rem gap.
- Mega panel follows the header's rounded bottom; its max-height reduced by the extra 1rem.
- Not run: npm install/build (no network). Check at 1440, 820 and 390 wide, including the open mega menu and the dark header on image heroes.

## Round 67 — balanced layout, original rounded look kept
- Geometry: the original rounded look is kept (rounded practice cards with rounded bottoms, pill buttons, rounded menu rows and photos). Only spacing and alignment were changed.
- Hero: section grows with its content so the rail is never clipped by the dark band; copy stacks tightly and the cards match the text column height (no gap between headline and paragraph); a little more air under the header.
- Mega menu (hamburger sheet): the same photo repeated on every row replaced by 01–04 serif numerals; rows stretch to the height of the feature column, feature photo stretches to fill the column, phone added to the contact strip. No empty space left under the list.
- Mega menu (top navigation ledger): columns now stretch to the intro block's height (rows flex), ruled column headings, photo stretches to the column height, labels wrap instead of truncating.
- Not run: npm install/build/visual audit (no network here). Run `npm i && npm run build && npm run audit:visual` and check the hero at 1280×720, 1440×900 and 1920×1080.
## Round 66
- Header: globe and search icons moved to the right of "Hire talent" (order: Upload CV, Hire talent, globe, search).
- Header sized like NK&CO: 64px bar, 12.5px top links, 38px icon cells with 25px icons, smaller logo.
- Hamburger matched to NK&CO: 40px square cell, 30x19 four-line glyph, square line ends, no rounded hover tile.
- Both mega menus smaller (NK&CO scale): tabs 14px, row titles 20px, descriptions 13px, thumbnails 88px, feature card 26px title, tighter padding.

## Round 65
- Header: UAE flag removed.

## Round 64
- Top navigation opens the ledger-style mega menu (title, tagline, rounded photo, 4 columns, per-column CTA, contact strip). Top links hide while the hamburger panel is open.

## Round 63
- Header: top navigation back from 1024px up (smaller 0.72rem text) alongside the hamburger; "Upload CV" and "Hire talent" pill restored on the right.

# H-Hunters redesign: summary

## Changed
- Header and mega menu: nav now shows from tablet landscape (1024px) up, with a hamburger drawer below. Hover opens with a short delay (mouse only), tap/click on the chevron toggles, Esc and outside click close, and menus auto-close on route change. Mega menu has a frosted, scrollable panel with a 4-column layout from 1024px.
- Navigation links: top-level labels are real links, so they navigate reliably on every device.
- Visual style: Apple-inspired. Inter/SF system type, frosted header, rounded cards and pill buttons, soft shadows, visible focus rings, reduced-motion support.
- "›"/arrow glyphs: all ArrowRight icons removed site-wide; mega-menu links use an underline on hover instead.
- Forms (LeadForm, used site-wide): inline validation, email check, select-field support, consent checkbox, honeypot spam trap, accessible labels/errors, a confirmation state.
- Tablet/responsive: tablet breakpoints for the header, mega columns and hero headline sizing.
- Added Inter font to index.html.

## Next steps
1. Forms still send via mailto: connect a backend (Formspree, Resend, or a Vercel function) for real submissions.
2. Add richer NKCO-style sections (stats strip, process timeline, FAQ accordion) to individual pages. Only the shared layer was redesigned in this pass.
3. Test on real iPad/Android devices and run an accessibility audit (axe/Lighthouse).
4. Not all ~55 route pages were reviewed visually; spot-check them.

## Round 2: NKCO features ported
- Site search overlay (header button, Ctrl/Cmd+K), indexing every menu page.
- Slide-over quick enquiry panel: open from anywhere with `window.dispatchEvent(new Event("hh:open-contact"))`.
- Engagement-models section and FAQ accordion on all 22 capability pages; FAQ also on Contact.
- Back-to-top button.
- Not ported: Arabic/RTL toggle (needs full translations) and NKCO's pricing/OMS showcase modules.

## Round 3: tablet sections
- 3 and 4 column section grids now use 2 columns on tablets (768-1023px).
- Section side padding steps up at tablet and desktop widths.
- Heroes, headings and tables are sized for tablets; 12-column editorial sections stack cleanly.

## Round 58 (this pass)
- Header logo: now swaps to the white lockup whenever the header is dark, including the search overlay on every page (CSS-driven, no JS state).
- Leadership hero: the man-by-a-car photo was `photos.civicBuilding`, a portrait that was reused as a "civic façade" in ~20 slots (contact, sectors, navigation, studio). Re-pointed to a building frame; leadership hero now uses a reading-room shelf image, no unnamed person.
- About > Leadership "Accountability" essay: the 36rem single column left the right half of the section empty. Now a 7/5 editorial grid: letter left, image and numbered points right.
- Not done: full build/visual pass (no node_modules or network in this environment). Run `npm i && npm run build && node scripts/dead-audit.mjs` locally.
- Removed photo-1763025957629 (stock man by a car, used as a "civic building" slot, incl. mega menu) from src and from the image-toolkit replacement tables so `images:apply` cannot reintroduce it.
- Mega-menu cards: Recruitment showed Earth-at-night (europeanEmptyBoard), Domestic showed a Burj crop (livingRoomLuxe). Swapped to recHiringPanel and nvMansionTrees (nav + nav-images route map).
- Source-level fix: livingRoomLuxe (was a Burj shot, 12 domestic slots) and europeanEmptyBoard (was Earth-at-night, ~13 hero slots) re-pointed in photos.ts. europeanEmptyBoard now shares an image with boardChairs (known repeat, replace when a new boardroom photo is sourced).
- Added scripts/visual-audit.mjs (npm run audit:visual): screenshots every route at 1440/820/390 and reports broken images, heavy crops, dead areas, overflow, dup images. Needs `npm i -D @playwright/test`.
- Added scripts/image-sheet.mjs (npm run images:sheet) -> audit/image-sheet.html: all 681 photos with key, usage count/locations, duplicate-ID flag; click to mark wrong and copy the keys.
- Added scripts/image-clip-audit.py: open-source CLIP + OpenCV audit of every photo (relevance vs each slot's alt text, person-in-non-people-slot, face-safe object-position suggestions). Needs internet + pip deps; not run here.
- Repetition pass (capability pages, 26 routes): the identical three-card "Engagement models" block and a second generic FAQ sat under every page's own FAQ. The generic FAQ is removed there; Engagement models is now a four-column ledger (how it runs / fee basis / pace / best for) with a per-capability title and the model that normally carries that capability highlighted. No new figures were invented.
- Not changed: same ledger still renders unhighlighted on services, hr-solutions, consultancy, real-estate and domestic pages; generic FAQ remains on those.
- Search overlay: white panel with dark text and the dark logo on every page; dark panel + white logo only on the home screen (body class hh-search-dark, set from the route).
- Removed the floating back-to-top button.
- Footer redesigned in the UNERA institutional pattern: identity + five captioned link columns (The firm / What we do / Practices / Private household / Engage), a 'Current focus' band with two rule-lined actions, a desk-details row (office, email, telephone + WhatsApp, hours) and a legal bar. Uses only existing routes and contact details; no back-to-top.

## Round 62
- Home page rebuilt as one curated sequence: 40 stacked sections (many duplicated) reduced to 22 with no repeats. New "firm at a glance" band under the hero (facts + hire talent / find a role / speak to a consultant). Talent Institute banner gains Research, Assessment and Standards pillars. News feed opens with one row and expands on demand.

## Round 61
- Every home section enriched: descriptions on collection tiles, unique excerpts on news cards, one-line briefs for each market, new "How every mandate runs" strip, careers highlights.

## Round 60
- Home "Explore related expertise" cards now carry a description (no title+arrow-only cards). Oversized min-heights and gaps tightened so no section has dead space. Fixed dark headings on the dark promo tiles.

## Round 59: mega-menu CTA (CBRE effect, reversed)
- At rest every mega-menu CTA reads "—— Label" (brand burgundy line first). On hover/focus the line collapses, an arrow grows in on the right and the label shifts left.
- Changed: `styles.css` (`.hh-cta__line`, `.hh-cta__arrow`); `SectorsMega.tsx` unchanged from v104.
- CTA line and arrow use the brand burgundy (`--burgundy-bright`) in every menu, not red.

## Deploy fix (based on the FULL original design)
- Base: h-hunters-FULL (original design). The AUDIT-CLEAN variant had altered/stripped components and was NOT used.
- Renamed components/site/bcg.tsx -> editorial-kit.tsx; Bcg* identifiers -> Kit*; removed all "BCG" text (source and built HTML: 0 matches).
- institutional-panels.tsx: closed an unterminated `/** ... (` comment that swallowed `ModuleHeader`.
- ImpactStatCards: `headline` / `href` now optional (callers already omit them).
- CapabilityPage.tsx: fixed `outcomes[i].title` and `band.imageAlt` (wrong field names).
- real-estate.$slug.tsx: string hrefs -> {label,to}. SiteSearch/Leadership strict-type fixes.
- Verified: tsc 0 errors, `npm run build` OK, 143 pages prerendered (same as original), 0 error screens.
- Node: Vercel disabled Node 20 on 2026-10-01. Pinned engines.node = "22.x" (root + frontend) and .nvmrc = 22. Built/tested on Node 22.

## Round: clean-section audit
- QuotePanel (waves + quote), ArchStatement (dark photo statement) and GeographicReach (dark "International reach") now use the clean "Institutional method" layout: light surface, burgundy eyebrow, serif heading, rounded image on the right.
- PromoBand (dark image-overlay band) uses the same clean layout.
- Changes are in the shared components, so every page that used them is updated at once.

## Round 62
- Home page rebuilt as one curated sequence: 40 stacked sections (many duplicated) reduced to 22 with no repeats. New "firm at a glance" band under the hero (facts + hire talent / find a role / speak to a consultant). Talent Institute banner gains Research, Assessment and Standards pillars. News feed opens with one row and expands on demand.

## Round 61
- Every home section enriched: descriptions on collection tiles, unique excerpts on news cards, one-line briefs for each market, new "How every mandate runs" strip, careers highlights.

## Round 60
- Home "Explore related expertise" cards now carry a description (no title+arrow-only cards). Oversized min-heights and gaps tightened so no section has dead space. Fixed dark headings on the dark promo tiles.

## Round 59
- Fixed the brief "This page didn't load" flash: prerendered links point at `.../index.html`, which the client router did not recognise (404/error on a fast click). The address is now normalised to the clean path before the router starts (main.tsx + inline script in index.html). Error boundary retries once silently before showing a message. `/web-it-consultancy` is now a proper router redirect.
- Removed the glass "Latest · Standards / Read the briefing" pill from every page hero.
- One type system, hero font everywhere: Newsreader (headings, regular weight) + Inter (body). Old bold 600 / 4.2rem headings removed. Fonts are now bundled locally (@fontsource), no Google Fonts request.
- Section padding and heading sizes reduced site-wide for a cleaner BCG-style rhythm.
- Verified: all 143 pages open in a real browser via both `/path` and `/path/index.html` with no error screen.
- Photos are still hot-linked from Unsplash/Pexels. To make the build 100% self-contained run `node scripts/localize-images.mjs` (needs internet), then `npm run build`.

## Round: hero CTA
- Hero buttons ("Explore the practice", "Discuss your mandate") are now fully rounded pills (HeroCarousel.tsx).

## Home hero: one screen, no scrolling
- HeroCarousel: on desktop (>=1024px) the hero is `100svh - header` tall, cards and copy flex to fit, and the dark service band sits fully in view (NK&CO behaviour). Headline/spacing scale with viewport height; the duplicate rail title hides on short screens.
- Hero fill pass: columns now 1fr / 1.18fr so cards scale with the screen (no gap between copy and cards); headline, body and card titles scale with viewport width and height; copy spreads top/middle/bottom (no dead gap); rail spans the column; height capped at 60rem on very tall screens; phones show swipeable full-width cards, tablets 3-up.
- Large-screen pass: html font-size scales at >=1600px (1vw, max 30px) so every rem-based container/section fills 24-32" monitors proportionally; <1600px unchanged.
- Full-width sections: all mx-auto max-w-6xl/96rem/88rem section wrappers now use the same 100rem frame as header/hero from 1280px up (5xl -> 84rem), so no section sits in a narrower centred column on large monitors.

