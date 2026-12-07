## Round 83 — hero stage: people photos + tablet touch
- Loop is now: one big photo of people (iPad-sized frame) → 3 iPhones → 1 iPad → 3 smaller people photos → repeat. Photos rotate each loop (3 big, 3 trios). Content in src/components/site/hero-devices/people.ts.
- Real photography only (Unsplash IDs already in src/lib/photos.ts). No AI images; the local public/images/studio/* files are not used here.
- Switcher is now Team / iPhone / iPad / People. Swipe left/right (touch) or arrow keys change view; pause on touch kept. Larger tap targets on touch screens; vertical page scroll stays native.
- iPad portrait frame: photos stack as three rows. Checked: tsc and vite build. Photo crops not eyeballed (no access to Unsplash from here).

## Round 82 — hero: live iPhone / iPad stage (NK&CO device structure)
- The three practice cards on the right of the hero are replaced by a device stage: 3 iPhones (a different practice each), then 1 big iPad 13", then 3 iPhones again, repeating every ~5 s. Pauses on hover / touch / focus; pause button and iPhone / iPad switch under the stage; "Open page" links to the practice on show. Respects reduced motion.
- iPhone: six working tabs (Today, Pipeline, Records, Diary, Insights, Ask HH). iPad: practices rail, module sidebar, KPI cards, filter chips, sortable table, Add record, pipeline board, diary, analytics, Ask HH chat, light/dark theme. Same structure as the NK&CO demo, H-Hunters burgundy branding, 8 practices (search, recruitment, HR, consultancy, real estate, domestic, hospitality, payroll).
- iPad frame is more rounded (iPad Pro 13" proportions). Devices are drawn at fixed size and scaled to the stage, so they look the same on every screen; narrow screens get overlapped phones and a portrait iPad.
- New: src/components/site/hero-devices/ (Stage, Phone, Pad, data, logic, icons, hero-devices.css). HeroCarousel.tsx now renders <HeroDevices />. No new dependencies.
- Checked: component bundled and clicked through in Chromium (desktop, 1024, tablet, mobile). Not run: full `vite build` (no network for npm install here).


## Round 81 — compact header on scroll (desktop)
- After scrolling, the full bar and nav hide; two floating pills stay: left [menu tile + HH icon, slightly larger, nudged right], right [Upload CV + Hire talent]. At the top of the page the normal header is unchanged. Icon: public/images/brand/h-hunters-mark-burgundy.png.

## Round 80 — new header logo
- Header uses the supplied lockup (HH mark + H-HUNTERS wordmark): burgundy on the light header, a white copy on the dark header. Files: public/images/brand/h-hunters-lockup-{burgundy,white}.png. Footer/loader logos unchanged.

## Round 79 — bigger hero service cards (taller, larger type/thumbs)

## Round 78 — desktop hamburger = full-screen picture menu (like mobile)
- Burger opens the full-screen MobileMegaMenu (big image left, list right) on all screen sizes. Top-nav items still open the dropdown mega menu.

## Round 77 — desktop hamburger opens the picture mega menu
- Desktop burger now opens the same big-picture mega menu as the top nav (HR Solutions first, columns + image), instead of the tabbed MegaSheet. Overlay, no hero shift.

## Round 76 — mega menu overlays the page
- The mega menu was opening inside the sticky header and growing it, which pushed the hero down. It is now absolutely positioned under the header (overlay with shadow); hero no longer moves.

## Round 75 — hero polish
- Explore the practice CTA is burgundy (same as Hire talent). Left column centred with larger headline: dead space removed. Practice images sit higher.

## Round 74 — hero bottom: dark band replaced by 4 service cards
- Removed the dark service band under the hero. Four white rounded cards (Recruitment & Search, HR Solutions, Management Consultancy, Real Estate & Domestic) now list every service as links.
- Hero is exactly one screen tall on desktop (100svh minus header), no scrolling inside it; type and cards scale with viewport height.
## Round 73 — dark header at top, light on scroll
- Header is dark (#1f2024, white logo) at the top of every page and fades to the light panel once scrolled past 24px. Open mega menu stays dark. The slightly-darker light tone from Round 72 is removed (light state is the plain page background again).
- Not run: npm install/build (no network).


## v91 — hero right side: people photos fixed
- Root cause: `.hhd-tile` was defined twice in `hero-devices/hero-devices.css`: once for the 28 x 28 px sidebar icon tile
  of the iPad mock, once for the "People" photo tiles. The photo tiles inherited `width/height: 28px` and
  `border-radius: 9px`, so the three photos collapsed into tiny circles with clipped caption text.
- Fix: photo tiles are now `.hhd-ptile` (CSS + `Stage.tsx`). The iPad sidebar `.hhd-tile` is unchanged.
