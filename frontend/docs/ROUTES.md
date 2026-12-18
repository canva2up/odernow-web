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
| `/pricing/` | proposed | Pricing on request; comparison ready for approved data |
| `/getting-started/` | proposed | Assisted onboarding + demo enquiry (Get Started target) |
| `/resources/` | proposed | Guides, product education, printer guidance |
| `/support/` | proposed | Merchant support guidance |
| `/faq/` | proposed | All FAQs |
| `/trust/` | proposed | Principles, no unverified claims |
| `/contact/` | proposed | Prospect / support / partnership routes |
| `/legal/privacy/`, `/legal/terms/`, `/legal/legal-notice/` | review-only (noindex) | Reserved layouts. Replace with existing approved legal URLs; footer links must point to those URLs at integration |
| `/404.html` | exported | Custom not-found page |

Not created on purpose: careers, press, partners, investors, public sign-up, checkout.

Merchant Sign In is a local chooser dialog (no route, no credential fields). Wire `integrations.merchantSignInUrl` / `staffSignInUrl` only after approval.
