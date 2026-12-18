# Status, verification evidence & handoff checklist

Date: 2026-12-17 · Environment: Emergent preview pod (Node 24.19, Linux), Next.js dev server + separate production build.

## Progress (batches 1–4 of the brief)
| Area | Status | Evidence | Remaining |
|---|---|---|---|
| Foundation: tokens, type, registry, content model | implemented, tested | `tsc --noEmit` clean; `next build` OK | — |
| Navigation: mega menus, mobile nav, sign-in chooser | implemented, tested | Browser: Products mega opens via keyboard Enter, closes on Escape; mobile panel + groups + sign-in chooser rendered at 390 px | Screen-reader pass not executed |
| Homepage (14 sections incl. multi-outlet + printing chapters) | implemented, tested | Screenshots at 1440 and 390; hero stage select updates text + UI; KDS bump moves ticket; workspace tabs, outlet switcher, paper format/doc toggles verified | — |
| 8 product pages, products overview | implemented, tested | 200 on all routes; no horizontal overflow at 320 px | — |
| 7 solution pages, solutions overview | implemented, tested | 200; overflow fixed on phone-demo pages at 320 px | — |
| Pricing, Get Started, Contact, Company, About, Resources, Support, FAQ, Trust, legal review layouts, 404 | implemented, tested | 200 on all; `/nope/` → 404 | Legal: approved texts/URLs not supplied |
| Enquiry demo states | implemented, tested | Empty submit → 7 field errors; synthetic fill → loading → error demo; then synthetic completion panel; nothing transmitted (no endpoint exists) | Real destination needs approval |
| Static export | tested | 31 `index.html` + `404.html`; robots disallow; empty sitemap; `noindex` meta | Host header config (docs/INTEGRATION.md) |
| Reduced motion | tested | Emulated `prefers-reduced-motion`: content visible without animation, hero autoplay off (shows Replay) | — |

## Checks NOT executed (stated honestly)
- Manual screen-reader testing (NVDA/VoiceOver) and real-device testing.
- Field (real-user) Core Web Vitals; only Lighthouse lab numbers exist.
- Viewports other than 320, 390, 768 and 1440, landscape, and 200 % text zoom were not individually verified.
- No lint or unit-test scripts exist yet.

## Audit 2026-12-18 (automated, static export served locally)
**axe-core** (WCAG 2.0/2.1/2.2 A+AA + best practices) on all 31 pages at 1440 and 390 px, run with reduced motion and after scrolling the full page. Script: `scripts/audit/axe.js`.
- Before: 1 rule type failed, 62 elements (colour contrast). The "Illustrative" tags were 4.4:1, the dimmed ecosystem columns were 3.74:1, and the decorative card numbers on /products/ also failed.
- After: **0 violations**.

**Lighthouse** (mobile preset, simulated throttling) on 14 key pages. Script: `scripts/audit/lighthouse.sh`; raw results in `docs/lighthouse-2026-12-18.txt`.
- Accessibility: 96–97 before, **100 on every audited page** after.
- Best practices: 100.
- Performance: 89–100. TBT is 20–170 ms and CLS is 0.058 or lower.
- LCP: 1.4 s on text-led pages and 2.2–3.6 s on pages that open with a large photo, so the 2.5 s target is **not yet met** on the overlay and stacked photo heroes.
- SEO: 66–69. This is expected: preview builds are `noindex` on purpose, and it becomes 100 when indexing is approved.

Fixes applied:
- Contrast: darker "Illustrative" tags (#6B4C12, 12 px); inactive ecosystem columns no longer use opacity; decorative numbers moved into CSS.
- Footer accordions replaced by `<nav>` groups with headings (desktop keyboard users could collapse them by accident).
- Hero stage text only announces to screen readers when autoplay is paused, so autoplay no longer creates repeated announcements.
- Scrollable tables now have `role="region"` and labels.
- Responsive images: 320/640/full WebP variants with `srcset`/`sizes`, and 320 px thumbnails instead of 1264 px. Hero images are preloaded with high fetch priority.
- Motion uses `LazyMotion` with features loaded asynchronously, which cut blocking time (for example /solutions/ went from 940 ms to 110 ms).
- On phones, hero photos use a softer scale-only entrance.

Remaining performance work: inline the critical CSS or split it per route (the CSS file is 82 KB raw), and test the photo-hero LCP on a real CDN with caching headers (docs/INTEGRATION.md §1).

## Known limitations
- Logo is a **temporary** typeset wordmark/mark; replace with approved assets.
- Photography is AI-generated; confirm usage policy or replace.
- Production CSP may need build-time script hashes instead of `'unsafe-inline'`.
- `framer-motion` adds ~45 kB to first-load JS; acceptable for the motion brief but a candidate for trimming.
- Capability statuses in `availability.ts` are initial assumptions derived from the brief; engineering must confirm each before any `publicClaim` is set to `true`.

## Handoff checklist
- [ ] Engineering confirms route inventory (docs/ROUTES.md) and fills `approvedRoutes`
- [x] Automated accessibility (axe) + Lighthouse audit run on the static export (see above)
- [ ] Legal links pointed to existing approved URLs
- [ ] Approved logo files dropped into `public/assets/brand/`
- [ ] Capability registry reviewed
- [ ] Sign-in destinations and enquiry endpoint approved (docs/INTEGRATION.md §3–4)
- [ ] Price book approved before any monetary values appear
- [ ] Security headers merged with existing host policy
- [ ] Manual screen-reader and real-device pass

## Self-assessment against the brief's rubric (not a score)
Strengths: distinct Paper/Wine/Brass editorial identity, arched photo frames and brass "connection thread" motif, interactive product storytelling on every product page, truthful availability labelling, separate mobile compositions. Weaknesses: illustrative UIs are hand-built, not product captures; the hero rail sits partly below the fold at shorter desktop heights; accessibility not externally audited.
