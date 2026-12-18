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
- Automated accessibility audit (axe/Lighthouse) and manual screen-reader testing.
- Lighthouse / Core Web Vitals measurement (LCP, INP, CLS targets are unverified).
- Every listed viewport: tested 320, 390, 768, 1440 only; 360/375/414/430/820/1024/1280/1366/1920/2560, landscape and 200 % text zoom not individually verified.
- Slow-network and failed-image scenarios.
- No lint or unit-test scripts exist yet.

## Known limitations
- Logo is a **temporary** typeset wordmark/mark; replace with approved assets.
- Photography is AI-generated; confirm usage policy or replace.
- Production CSP may need build-time script hashes instead of `'unsafe-inline'`.
- `framer-motion` adds ~45 kB to first-load JS; acceptable for the motion brief but a candidate for trimming.
- Capability statuses in `availability.ts` are initial assumptions derived from the brief; engineering must confirm each before any `publicClaim` is set to `true`.

## Handoff checklist
- [ ] Engineering confirms route inventory (docs/ROUTES.md) and fills `approvedRoutes`
- [ ] Legal links pointed to existing approved URLs
- [ ] Approved logo files dropped into `public/assets/brand/`
- [ ] Capability registry reviewed
- [ ] Sign-in destinations and enquiry endpoint approved (docs/INTEGRATION.md §3–4)
- [ ] Price book approved before any monetary values appear
- [ ] Security headers merged with existing host policy
- [ ] Accessibility + performance audit run on the static export

## Self-assessment against the brief's rubric (not a score)
Strengths: distinct Paper/Wine/Brass editorial identity, arched photo frames and brass "connection thread" motif, interactive product storytelling on every product page, truthful availability labelling, separate mobile compositions. Weaknesses: illustrative UIs are hand-built, not product captures; the hero rail sits partly below the fold at shorter desktop heights; accessibility not externally audited.
