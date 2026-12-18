# Route & export manifest

All routes are statically exported (`out/<route>/index.html`, `trailingSlash: true`). Every route except `/` is **proposed** until Central Engineering approves the public inventory. None are in the sitemap (`approvedRoutes` is empty).

| Route | Status | Notes |
|---|---|---|
| `/` | existing — preserve | Flagship homepage candidate; maps onto the existing root |
| `/about/` | proposed | Mission, vision, philosophy |
| `/company/` | proposed | Company overview (is / is not); distinct from About |
| `/products/` | proposed | Ecosystem diagram + product index |
| `/products/guest-ordering/` | proposed | Phone demo |
| `/products/service-operations/` | proposed | KDS demo (dark) |
| `/products/merchant-operations/` | proposed | Workspace tabs |
| `/products/billing/` | proposed | Restaurant vs subscription billing |
| `/products/digital-storefronts/` | proposed | Fictional brand switcher |
| `/products/multi-outlet/` | proposed | Outlet switcher |
| `/products/printing-hardware/` | proposed | Printing pathways + paper preview |
| `/products/insights/` | proposed | Reports demo |
| `/solutions/` | proposed | Showcase + comparison table |
| `/solutions/restaurants/` … `/solutions/takeaway-delivery/` (7) | proposed | Hero layout varies: overlay / split / stacked |
| `/pricing/` | proposed | Proposal prices (subject to founder approval), term selector, comparison, add-ons, market reference |
| `/getting-started/` | proposed | Two paths: buy online (checkout preview) or talk to sales (enquiry) |
| `/checkout/` | review-only (noindex) | 8-step simulated checkout: plan, account, business, services, offer, review, payment (online / manual transfer), activation. Fictional data only; nothing is sent, stored or charged. `?plan=&term=` and `?quote=` params |
| `/quote/` | review-only (noindex) | Fictional sales-prepared quote (assisted path) that opens checkout |
| `/resources/` | proposed | Guides, product education, printer guidance |
| `/support/` | proposed | Merchant support guidance |
| `/faq/` | proposed | All FAQs |
| `/trust/` | proposed | Principles, no unverified claims |
| `/contact/` | proposed | Prospect / support / partnership routes |
| `/legal/privacy/`, `/legal/terms/`, `/legal/cookies/`, `/legal/contact/`, `/legal/cancellations-refunds/`, `/legal/delivery/` | review-only (noindex) | Verbatim reference copies of the published odernow.io documents (retrieved 2026-12-18); the published pages stay authoritative |
| `/legal/legal-notice/` | review-only (noindex) | Held layout, no approved text exists |
| `/legal/review-drafts/` | review-only (noindex) | Commercial policies that need founder/legal drafting. No policy text is published |
| `/404.html` | exported | Custom not-found page |

Not created on purpose: careers, press, partners, investors, real sign-up/registration, live payments.

Merchant Sign In is a local chooser dialog (no route, no credential fields). Wire `integrations.merchantSignInUrl` / `staffSignInUrl` only after approval.
