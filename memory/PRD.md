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

## Backlog
- P0: approved logo, legal URLs, capability registry review, sign-in/enquiry destinations (owner approval)
- P1: axe/Lighthouse audit, full viewport matrix, lint/test scripts, CSP hashes
- P2: locale/RTL scaffolding, real product captures, price book components once approved

## Next tasks
Await founder feedback; then accessibility/performance audit and approved-asset swap.
