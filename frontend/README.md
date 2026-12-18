# OderNow — Flagship Corporate Website (design candidate)

Isolated, static-export corporate website candidate for **odernow.io**. It is **not** a production release, does not touch the SaaS application or the live corporate site, and collects no data.

## Stack
- Next.js 15.5.4 (App Router, `output: "export"`, `trailingSlash: true`), React 19.1.1, TypeScript 5.9.2
- Organised modern CSS with design tokens (`src/styles/tokens.css`), CSS Grid/Flexbox, `clamp()` fluid type
- Motion: framer-motion 15.0.3 (scroll reveals, hero 3D tilt/parallax, ticket layout), Lenis 1.3.11 (smooth scroll, disabled under `prefers-reduced-motion`). The hero headline reveal is pure CSS so it never depends on JavaScript.
- Font: Plus Jakarta Sans, self-hosted via `@fontsource-variable/plus-jakarta-sans` (SIL OFL 1.1). No external font fetch.

## Commands
```bash
yarn install          # generates/uses the real yarn.lock (this repo ships yarn.lock)
yarn dev              # local dev on :3000
yarn build            # static export to ./out (also ./build). Builds in an isolated copy, so it's safe while `yarn start` runs
yarn preview          # serve ./out on :4000 (python3 http.server)
yarn typecheck        # tsc --noEmit
```
If you prefer npm: run `npm install` once to generate `package-lock.json`, then `npm ci`, `npm run dev`, `npm run build`. No lint or test scripts are defined yet, so none are claimed.

## Structure
```
src/app/            routes, layout, not-found, robots.ts, sitemap.ts, icon.svg
src/components/     Header (mega menus, mobile nav), Footer, SignInDialog, EnquiryForm, FaqList,
                    Reveal (motion primitives), Marquee, Sections/Blocks/Guides
src/components/home Hero (signature stage story), StageScreens, SolutionsShowcase
src/components/demos Ecosystem, GuestPhone, OpsBoard (KDS), Workspace, BillingInsights,
                    BrandSwitcher, OutletSwitcher, PrintingEcosystem, Demo (switch)
src/content/        typed copy: site/nav/CTA/integration data, availability registry,
                    products, solutions, faq, route inventory
src/styles/         tokens, base, header, sections, pages
public/assets/      images (AI-generated, see docs/ASSETS.md), brand/ (drop approved logo here)
docs/               ROUTES, ASSETS, INTEGRATION (CSP, enquiry contract), STATUS (checklist, evidence)
```

## Key configuration
- `NEXT_PUBLIC_ALLOW_INDEXING` — unset by default ⇒ every page `noindex, nofollow`, robots.txt disallows all, sitemap is empty.
- `NEXT_PUBLIC_SITE_URL` — canonical base URL (defaults to https://odernow.io).
- `src/content/availability.ts` — private capability status registry; `publicClaim` defaults to `false`.
- `src/content/site.ts › integrations` — sign-in URLs, enquiry endpoint, social links. All `null`/empty until owner approval.
- `src/content/routes.ts › approvedRoutes` — only these are ever listed in the sitemap.

See `docs/STATUS.md` for the progress table, verification evidence and known limitations.
