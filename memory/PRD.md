# OderNow Flagship Corporate Website — PRD

## Original problem statement
"Read the complete attached OderNow master prompt and follow all system-role and generation instructions. Implement the complete flagship corporate website using your strongest creative, design and engineering capabilities. Deliver complete runnable source code. If output limits prevent full delivery, complete the first implementation batch and provide an exact continuation manifest. Do not omit sections, simplify the creative requirements or modify existing production systems."
(Attached: ODERNOW_FLAGSHIP_CORPORATE_WEBSITE_MASTER_PROMPT.md — the authoritative brief.)

## User choices
- Next.js static export as the brief mandates
- Photos: original AI-generated photography plus SVG/illustrated UI
- Logo: not supplied, so a temporary typeset wordmark is used

## Architecture
- /app/frontend is now a Next.js 15 App Router + TypeScript project (`output: export`, trailingSlash). Supervisor `yarn start` runs `next dev` on :3000; `yarn build` exports to out/ (copied to build/).
- The original CRA template was moved to /app/frontend_cra_template. The FastAPI backend is unused because the brief requires no server.
- Content is kept in typed modules (src/content), the capability registry is in availability.ts, styling uses CSS tokens, motion uses framer-motion + Lenis, and the hero line reveal is pure CSS.
- Source + export archive: /app/odernow-corporate-site.zip

## User personas
Restaurant, café, bakery, QSR, cloud-kitchen, hotel and multi-outlet owners/operators in India; founder and Central Engineering as reviewers.

## Core requirements (static)
Truthful claims only (Pricing on request, no fake stats/logos/certs, illustrative labels), closed sign-up, no data collection, noindex previews, WCAG 2.2 AA target, mobile-first, full route inventory.

## Implemented (2026-12-17)
- Global header with Products/Solutions mega menus, mobile full-height nav, and a Merchant Sign In chooser dialog (no credentials)
- Homepage: hero with masked reveal, arch photo parallax, 3D tilt device, and a 6-stage service-loop selector that plays once with pause/replay; editorial marquee with pause; ecosystem diagram; guest phone demo; dark KDS ops board; workspace tabs; solutions showcase (2 patterns); fictional brand switcher; onboarding steps; insights; outlet switcher; printing ecosystem; trust; plan families; FAQ; CTA; footer
- 8 product pages, 7 solution pages (3 hero layouts), and Products, Solutions, Pricing, Get Started, Contact (3 enquiry routes), About, Company, Resources, Support, FAQ, Trust, review-only legal pages, and a 404 page
- Enquiry form demo with all states (nothing is sent)
- Docs: README, ROUTES, ASSETS, INTEGRATION (CSP, enquiry contract), STATUS

## Implemented (2026-12-18)
- Accessibility and speed audit:
  - axe: 0 violations on all 31 pages at 1440 and 390 px.
  - Lighthouse: accessibility 100 and best practices 100 on 14 key pages; performance 89–100.
  - Fixes: contrast, footer nav semantics, live-region noise, labelled table regions, responsive images and hero preload, lazy-loaded motion features.
  - Audit scripts are in frontend/scripts/audit.
- Order Journey on the homepage, inside the ecosystem section:
  - A scroll-linked brass dot travels a wine thread from the guest's phone (order placed) to the kitchen screen (New → Preparing → Ready) to the owner's reports (orders today 47 → 48).
  - It uses a horizontal wave on desktop and a vertical line on phones.
  - With reduced motion, everything shows in its finished state.

## Implemented (2026-12-18, commercial readiness v2, no redesign)
- Founder proposal prices, all subject to approval: Starter ₹23,988 and Growth ₹41,988 for 12 months; 24/36-month term savings; 48/60 months preview-only; Enterprise quoted.
- Commerce engine (src/lib/commerce/engine.ts) with 7 passing unit tests: founding offers (20%/15%/10%, capped) don't stack with term savings, and add-ons stay out of totals.
- Pricing explorer and blocks: plans, comparison, add-ons, offers, market reference.
- /checkout/: 8-step SIMULATED checkout. Online and manual-transfer payments are mocked: nothing is sent, stored or charged.
- /quote/: assisted quote (fictional), including expired quote and requote handling.
- Getting Started has two paths.
- Legal pages carry verbatim reference copies of the published odernow.io documents. /legal/review-drafts/ lists policies awaiting drafting; no new policy text is published.
- Checks: axe found 0 violations on 39 pages at 1440 and 390 px, and there are 0 broken internal links. Lighthouse: performance 89–95, accessibility, best practices 100.
- The Follow one order journey is unchanged.
- Fixes after the review: quote add-ons carry into checkout, the payment step stays locked until the review is valid, and an applied offer is rechecked on plan or term change. The ZIP was rebuilt.

## Implemented (2026-12-18, follow-ups)
- Unstyled preview fixed: `yarn build` now builds in an isolated copy (scripts/build-safe.sh), so it can't overwrite the dev server's .next.
- Saved checkout progress: kept in this browser tab only (sessionStorage) and restored when the visitor returns, e.g. after reading an agreement. Includes the typed offer code. An interrupted payment comes back as "check payment status", never as a live payment. Start over clears it.
- Fictional order reference (ODN-DEMO-XXXX), created at payment and shown in the payment step, the summary, as the bank-transfer reference and on activation.
- /approval/ founder approval sheet (private, noindex, not linked). Figures come from the price engine. Sections: plans, terms, public offers, rules, optional services and founder decisions. Each row has Approve / Change / Hold, a note and "Mark as open". Decisions are saved in this browser; it prints on about two A4 landscape sheets. Internal sales offers, quotas and targets are excluded.

## Backlog
- Open from the review: checkout progress resets if the visitor leaves the page; activation shows no order reference; add-on prices show only as quoted (no approved figures); the order-journey dot is desktop-only.
- P0: founder approval of prices and offers, approved logo, real payment provider, and backend registration (Central).
- P0: approved logo, legal URLs, capability registry review, sign-in/enquiry destinations (owner approval)
- P1: manual screen-reader pass, photo-hero LCP under 2.5 s (critical CSS), lint/test scripts, CSP hashes
- P2: locale/RTL scaffolding, real product captures, price book components once approved

## Next tasks
Await founder feedback; then accessibility/performance audit and approved-asset swap.
