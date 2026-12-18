# ODERNOW — Flagship corporate website | Final refinement and commercial readiness
**V3 · 18 December 2026 · Master implementation brief for the existing Emergent project**

## 0. Execute this, not a new design

Founder direction: the original Emergent OderNow design is the first corporate design that the founder genuinely likes. The updated commercial preview continues that design. Make it a mature, detailed, responsive, convincing hospitality technology website, without losing its personality. Work in the CURRENT Emergent project, not a rebuild, new theme, landing-page template or generic SaaS interface.

This brief supersedes previous Emergent refinement prompts for this iteration. It is not a production deployment instruction. Work on an isolated preview using synthetic data only. Central Engineering owns real product, auth, tenant routing, billing, payment, commercial catalogues and policy publication. Antigravity owns separate product-experience refinements. Do not replace or duplicate their systems, touch their branches/worktrees, use production credentials or activate a commercial offer. Do not publish. Spend credits in one planned implementation pass, reuse existing components and assets, and report what was achieved rather than starting repeated redesigns.

### Preserve as a hard constraint

- Current visual identity: ivory/cream backgrounds, burgundy, dark forest/charcoal, restrained gold, typography, logo placement, existing proportions, editorial composition, photographic hospitality stories, arch-shaped photo treatments, card radii, spacing, subtle borders, shadows and footer character.
- Original homepage hero composition, line breaks where appropriate, guest photograph and rotating six-stage service-loop illustrations, grouped product/solution mega menus, original visual assets and layout hierarchy.
- Signature **Follow one order** section: preserve the existing bidirectional scroll-driven animation (including reverse scroll), curved path, animated gold travelling marker, numbered stages, guest phone, kitchen screen, owner report cards and corresponding active states. Keep the original behavior, not an approximation, static screenshot, autoplay replacement or newly designed timeline. It is a protected acceptance criterion.
- Preserve original hover/touch equivalent solution image transitions, interactive platform stories, guest demo, KDS, workspace demo, report switching and other working interactions. Preserve the typography and visual character of approved existing pages. Add new depth by extending the same design language.
- Existing photographs remain in their existing roles. New photos only to cover missing narratives on additional pages; use a matching warm, human, realistic hospitality editorial style, culturally appropriate where useful. Keep fictional stories clearly labelled; no claimed clients. Review licensing/usage rights with Central. No speculative replacement of approved brand assets or third-party logos.
- No generic blue/purple fintech gradients, stock-dashboard redesign, excessive animation, unnecessary navigation levels, badge clutter, decorative numbering without a semantic reason, huge copy repetitions, or unrelated hero rewrites. Use purposeful numbered stages where they convey actual sequence.

## 1. Checkpoint, inventory and evidence before changes

The founder shared the current preview at:
https://odernow-flagship--2h6mzx8w.preview.emergentagent.com/

Key updated routes:
- /pricing/
- /checkout/
- /quote/
- /approval/ — review only
- /legal/review-drafts/#subscription-terms

Central preserved the original candidate revision 7be88f0991c88caf03c3aa7ae5ec952b8c3c628f from canva2up/odernow-web. That old revision is **not** the updated checkout/policy revision. Before implementation, identify actual active source commit/build, preserve updated state with a reproducible snapshot, and capture baseline desktop and mobile images plus a short screen recording of scroll up/down on Follow one order. Do not overwrite the original approved design reference. Use private preservation for material that is not safe to publish.

The outside reviewer encountered a sleeping/static preview returning the homepage for multiple distinct paths. Do not infer that every current route is broken or claim that every current page has passed. You have source/project access: wake **your existing preview** for testing, inventory all routes and their actual content, enumerate links, actions, forms, media, interactions, internal-only records and legal versions. Build a route register listing URL, page purpose, current status, work done, final status and evidence. Include dynamic query parameters, anchors, mobile menus, direct/deep links and stale aliases. All routes below are targets to reconcile against actual source; do not create duplicates if equivalent existing pages are present. Test trailing slash and canonical behavior. A static server fallback that returns homepage for every route is not a pass.

## 2. Clear product story and honest capability vocabulary

OderNow is a connected digital commerce and operations platform for hospitality. Explain one coherent service loop: guest ordering → restaurant workspace/staff → kitchen → service → running bill → business visibility. A merchant's own branded storefront and guest ordering connect to restaurant operations and management. It is not only a QR menu, nor a marketplace of unrelated restaurant apps.

Use public-safe, release-approved capabilities only. Technical candidate evidence does not prove availability to customers. Reconcile page claims with Central's current verified inventory; preserve the actual release/scope restrictions:
- Branded menus/storefronts, categories/variants/modifiers, QR dine-in, pickup, configured delivery/room service, customer order tracking; restaurant order workflows and KDS; staff roles and outlet-scoped operations; tables/running bills, print-ready documents, customer records, reporting, merchant workspace and multi-outlet visibility when configured/entitled.
- No universal availability, no promise of every payment mode, automatic settlement, courier network, live POS/PMS channel integrations, inventory/accounting replacement, merchant credits/wallet or guest payment processing unless Central approves verified release. No all-in-one POS replacement promise.
- Document/browser print-ready bill/KOT path is different from physical automatic printing; hardware/connector compatibility, speed and transport/vendor claims remain held until separately verified. No automatic dispatch in demo. The merchant's guest bills and payments are distinct from the merchant's OderNow software subscription and optional service purchases.
- No invented restaurants, client statistics, testimonials, case studies, reviews, awards, contractual uptime, SLA, compliance certifications, breach-free guarantees or unsupported ROI. Fictional brand/demo numbers stay labelled within each relevant illustration, not just in the footer.
- Use a single structured capability record: public label, description, approved-for-public boolean, release status, plan/region/configuration constraints, evidence owner and reference. Verify that availability label logic rejects public claims unless both status and public approval permit them. Earlier source could return “Available” for approved status even with publicClaim=false; fix and test if still present. Never convert a private demo into a live promise in SEO/schema.
- Write natural, merchant-facing, benefits-led English (consistent hospitality terminology). Distinguish dine-in guest, restaurant staff, operator, merchant subscription, platform staff and payer. Reduce repetitive review disclaimers on promotional pages only by using one clear appropriate notice and local demo indicators; never remove truth or conceal blocked actions. Preview-only language must not leak into final public packaging or be silently removed before backend readiness.

## 3. Page-by-page refinement

### Homepage /
Protect first viewport, section order and recognisable overall design. Polish alignment, line wrapping, accessible contrast and CTA targets without changing the composition. The homepage already has a rich story: service-loop hero, hospitality sectors, ecosystem cards, Follow one order, guest demo, kitchen, merchant workspace, solutions selector, storefront gallery, start workflow, reports/multi-outlet, printing, trust, plans, FAQ and footer. Do not lengthen it by repeating the same product tours. Tighten each section's benefit and link to depth pages.

- Hero: preserve 6 stages and select-stage controls, pause/replay, synchronised copy, active underline and fictional UI card. Pause when offscreen/hidden, respect user intervention, keep layout stable while stages change; provide meaningful static first stage and explicit stage selection for reduced motion.
- Ecosystem: make Guests / Restaurant teams / Business operators readable without clicking; active role and output explanation should correspond; use real links to depth pages for features when destinations exist.
- Follow one order: retain bidirectional motion, verify scrub back to first state, restored scroll position and no jump/flicker on resize. A single consistent order (brand/table/item/note/amount) flows across stages; owner report meaning must be internally correct. On mobile keep all cards accessible in natural reading order with lightweight scroll-linked progress if supported; never trap user's scroll.
- Preserve interactive fictional guest menu/cart/tracking, KDS ticket journey, merchant panels and service context. Check safe empty/loading, increment/decrement, reset, status transition, table/note preservation, and meaningful keyboard controls. No forms or demo data going to real services. Use an optional standalone guided tour link, rather than cramming additional simulations into hero.
- Solutions image selector: each of seven links should have clear title, practical one-line description and correct detail destination. Touch selection and tap-through both practical, not hover-dependent, no unstable height.
- Showcase: preserve photo crops, labels, brand identities and fictional metadata. Link to digital storefront product and actual illustrative previews only. Use a visible “Illustrative” context.
- How to start: choose plan, registration/verification, payment/verification, setup/configuration/training where included, then activation. Avoid unconditional instant activation or promised training/turnaround before operations approval.
- Reporting/printing/trust teasers: link to real articles and products, explain configuration and print limits where needed. Final plan teaser reads from same review catalog as pricing; FAQ links relevant answers and support. Keep footer as existing dark editorial close.

### Products hub and existing product depth pages
Use the existing grouping: Guest experience / Hospitality operations / Business management. Every depth page should have a unique practical lead, appropriate image or genuine illustrated workflow, 3–6 verified capabilities, sample task/flow, prerequisites/configuration, who benefits, links to related pages, 3–5 page-specific FAQs and context-aware CTA. Make the distinction between **a capability**, **an included entitlement** and **a planned/configurable integration** explicit. Don't repeat the entire homepage hero or comparison grid on every page.

| Existing route | Content and interaction to complete |
|---|---|
| /products/ | Navigation for all product families; show how information flows between roles, link each feature to correct canonical page or section. |
| /products/guest-ordering/ | Show how guests discover merchant storefront, scan table QR or choose pickup/configured delivery/room service, select modifiers, add notes and see status. Clarify app requirements, supported ordering context, prices from merchant menu, merchant-controlled fulfilment. Deep link QR and direct ordering sections. Retain working fictional menu demo. |
| /products/digital-storefronts/ | Merchant name, branding, menu/category layout, brand-specific storefront illustrations, QR/link share, domain availability and configuration. Do not imply arbitrary custom websites or custom domains for every plan. Show a sample mobile storefront and explain what merchant can update. |
| /products/service-operations/ | One order arrives, staff sees context, kitchen ticket, preparation/ready, service, running table bill. Show actual role/outlet scopes; separate staff-assisted/table workflow and kitchen display anchors; demonstrate realistic status rather than invent integration. |
| /products/merchant-operations/ | Show merchant workspace for menu, QR/table management, staff, outlets/config, customer records and applicable settings. Illustrate owner vs staff access. Explain onboarding and changes; link reporting and multi-outlet. No unrelated accounting/ERP/wallet claims. |
| /products/billing/ | Guest running/final bill, verified grouping/split preview only where supported, print-ready bills/KOT, responsibilities for collection/tax. Distinguish subscription checkout; no automatic settlement/invoice promises. |
| /products/printing-hardware/ | Show document preview and verified browser print modes, clearly distinguish actual software from held physical connectors. Explain what to check with hardware/provider and where support is available. No unsupported device list, automatic jobs or fictitious certification. |
| /products/insights/ | Owner operational visibility, date/outlet filters, sample charts and data definitions; plan-specific advanced reports/exports only after verification. Explain values reflect order/bill lifecycle; not guaranteed accounting revenue/forecast. |
| /products/multi-outlet/ | Explain separately scoped outlet operations, users/access, shared oversight, configurable/quoted additional outlets and limits. Provide realistic two-outlet illustration; no universal data-sharing or unlimited claims. |

Where menu entries share a page (QR ordering, direct ordering, table and staff, kitchen display, customer relationships, order tracking), link a stable descriptive anchor. If standalone search/customer education value genuinely exists, add only distinct depth pages (see §4). Preserve originals and map old/alternate routes with Central.

### Solutions hub and 7 industry pages
Lead with each customer's actual workflow and relevant constraints rather than changing just hero photos. Use the existing warm photography, one distinct operational narrative, sample service day, relevant product combinations, what to prepare, tailored FAQs and primary registration/pricing CTA plus sales option for complex needs. Any sample business is fictional.

| Route | Distinct story |
|---|---|
| /solutions/ | Choose business type; explain how capabilities fit service model; link seven actual pages. |
| /solutions/restaurants/ | Table QR plus staff-assisted flow, kitchen coordination, running bill and service; setup checklist (menu, tables, roles). |
| /solutions/cafes-bakeries/ | Branded menu, takeaway/pre-order where supported, configurable modifiers, queue/pickup ready status; peak counter workload. |
| /solutions/quick-service/ | Fast counter/table orders, kitchen queue and ready signals, clear roles and throughput workflow; no unsupported throughput stats. |
| /solutions/cloud-kitchens/ | Owned direct orders, menu consistency, pickup/configured delivery and fulfilment, guest status; distinguish marketplace aggregator integrations from owned channel. |
| /solutions/hotels/ | Property/room-linked configured service, guest menu/room order and staff workflow, multi-outlet context if applicable; no PMS/room-charge integration absent verification. |
| /solutions/multi-outlet/ | Operational consistency across locations, separate scoping, owner oversight, staff movement/access rules, quote/configuration and phased rollout. |
| /solutions/takeaway-delivery/ | Ordering ahead, pickup readiness and merchant-managed/configured delivery; zones/times/fees as merchant-configured where confirmed, no promise of courier fleet or live driver tracking. |

### Acquisition, resources and company pages
| Route | Specific improvements |
|---|---|
| /pricing/ | Detailed live-in-preview commercial presentation, term switch, plan matrix, optional services, honest availability and renewal, scoped competitor comparison, FAQ and exact checkout destination (§5). |
| /getting-started/ | Clear direct self-service journey (primary); sales-assisted alternative for complex cases. Business readiness checklist, account/setup and what happens after payment. No claim signup/activation available in preview. |
| /checkout/ | Preserve 8-step structure; improve clarity, offer safety, accessibility, payment/activation states and responsive quote (§5). |
| /quote/ | Recipient-aware sales-assisted journey using the same quote semantics, initial mock only; approve/review, expiry/revision, online or verified manual route, same policy versions. |
| /resources/ | Curated practical learning hub with categories and real article content, no fake news cards or external tracking. |
| /faq/ | Categories: getting started, ordering, staff/kitchen, plan & renewal, payment & activation, security & data, hardware & support; useful search/filter and deep links, answers consistent with source. |
| /support/ | Choose existing merchant, staff access, ordering guest (refer to merchant for order/food issues), billing or sales. Approved monitored channels, actual operating terms only; no fake chat or support SLA. |
| /contact/ | Prospect / merchant support / partner paths, accessible field validation, clear purpose/privacy, minimal requested info, no required marketing opt-in. Preview locally simulated and honest, not real submissions. |
| /company/ | Brand, mission, approach to hospitality, link About/Trust/Contact. Accurate current operator identity; no invented corporate registration, offices, traction, investors or staffing. |
| /about/ | A credible founder/company narrative, product purpose, built in India context, current scope; distinguish mission/ambition from actual achievements. No placeholder address or fake team page. |
| /trust/ | Explain data roles, tenant/access scope, verifiable safety practices, clear guest/merchant responsibilities, privacy and grievance route. Link authoritative policies, no security architecture secrets or certification/uptime claims. |
| 404, invalid plans/terms, inactive offer or quote | Helpful return destinations, no silent fallback to homepage, no disclosure of confidential quote/merchant data, no fake success. |

## 4. Useful additional depth pages, not a page-count target

Create useful, nonduplicative pages using existing components if credits allow after P0 work. Prefer content and routes that explain jobs customers actually search for:
1. Guided product tour (/how-it-works/ if not already equivalent) — cohesive fictional guest, kitchen, owner order story; reuse actual demos, accessible narrative chapters, no duplicated homepage.
2. QR ordering; kitchen display; table/staff operations; customer relationships — create child product routes only if enough unique verified substance and real destination need; otherwise complete named sections and anchor links in canonical pages.
3. Practical resource articles (6 editorial pages using a shared reading template, real concise content, table of contents where useful): Getting your first QR table ready; creating a merchant menu; coordinating a kitchen ticket; preparing a café pickup workflow; running bills vs subscriptions; onboarding an additional outlet and staff. Explain prerequisites, accurate steps, examples, limits and links. Use “guide” not an undocumented implementation manual; no fabricated screenshots.
4. Comparison page linked from pricing if evidence supports it, and public Offers page only for approved active offers; not raw private sales catalogue.
5. Legal hub /legal/ with six current reference documents, then appropriate approved versioned commercial documents when ready. Separate internal policy review pages from actual public policy navigation. Do not publish blank policy documents or fake help centre sections.
6. Future Careers, Partner directory, Customer stories, Newsroom, API/developer docs, Security disclosure page, system status or localized sites only when real source material/owners/services exist. No placeholder “big company” pages, fabricated uptime/status feeds or job openings. Keep any roadmap internal.

Every new page must have a useful answer, distinct title/H1/description, correct canonical, relevant adjacent links, and responsive visual hierarchy. Reconcile route count based on actual source rather than target numbers. Do not add 50 thin pages merely for scale.

## 5. Commercial conversion — improve the existing implementation

### 5.1 One consistent review catalogue
Founder wants self-service registration and salesperson-assisted sale, online payment and verified manual collection. These are business directions, not authorization to charge or onboard through this preview.
Use the **already-built proposed** pricing, before applicable tax, for synthetic preview only:
| Term | Standard term incentive | Starter total / monthly equivalent | Growth total / monthly equivalent | Status |
|---|---:|---:|---:|---|
| 12 months | 0% | ₹23,988 / ₹1,999 | ₹41,988 / ₹3,499 | Proposal |
| 24 months | 8% | ₹44,138 / approx. ₹1,839 | ₹77,258 / approx. ₹3,219 | Proposal |
| 36 months | 12% | ₹63,328 / approx. ₹1,759 | ₹1,10,848 / approx. ₹3,079 | Proposal, separate approval |
| 48 months | 15% | ₹81,559 / approx. ₹1,699 | ₹1,42,759 / approx. ₹2,974 | Held |
| 60 months | 18% | ₹98,351 / approx. ₹1,639 | ₹1,72,151 / approx. ₹2,869 | Held |

Enterprise tailored quotation. No UAE sale, other currencies, tax figure, renewal rate or actual commercial price until approved. Annual-first upfront service, monthly **equivalent**, not monthly billing. Show amount due before tax as estimated subtotal until correct tax/total is calculated. Central owns integer-minor-unit calculations and rounding. Derive displayed terms, plan links, checkout, quote, approval and plan summaries from one review catalogue; tests for every amount and rounding boundary. Do not expose held 48/60 options as purchasable. In actual public mode exclude held offers/terms instead of presenting a confusing disabled price menu.

Pricing card improvements from the founder's screenshots: separate price from the “for 12 months, paid upfront” caption (no jammed ₹23,988for…), price prominent; aligned CTA/plan summaries, consistent height and clear one-outlet basis. Keep existing burgundy/dark-green/gold look. Responsive term switch accessible, scrollable/compact if needed; compare term totals and show why savings apply. Keep the two-kinds-of-billing interactive section, but clearly separate guest bills and software subscription; never make a simulation appear to settle money.

Plan matrix: central verified catalog is final source. Recorded private baseline had one outlet per plan, owner included in active staff limits 3/10/50, storage 256 MiB/1 GiB/4 GiB; domain capability restricted in Starter baseline and eligible Growth/Enterprise, plan-bound coupons/reporting/exports vary. Do not assert these are real published entitlements before reconciliation. Group matrix by guest experience, operations, business features, customization, limits and support. “Included”, “Configured/quoted separately”, “Not included” only where validated. Otherwise “To be confirmed”. Include details/help, a responsive matrix (stacked rows or accessible horizontally contained table, persistent plan/capability context) and no unsupported “unlimited”.

Optional one-off services separate from software: additional outlets, digitization, onboarding/setup, training, photography, storefront configuration, domain services, QR/printed materials and hardware assistance. Describe actual scope/quantity, lead time, recurrence and cost only with approval; unpriced additions are quote requests, not silent zero charges. Never preselect paid addons. State service term, renewal quote timing and availability before acceptance.

### 5.2 Responsible competitor comparison
A trusted company compares like with like. A previously reviewed snapshot (18 Dec 2026) includes public official marketing descriptions at Petpooja (annual/monthly options), DotPe (tailored sales), UrbanPiper (scope based), Gofrugal (user-based headline, not comparable outlet bundle), Restroworks (enterprise/demo), and Orderlina (different digital menu scope/currency). Recheck these original official sources on review date:
https://www.petpooja.com/poss/pricing
https://business.dotpe.in/
https://www.urbanpiper.com/
https://www.gofrugal.com/restaurant/restaurant-pos-software/
https://www.restroworks.com/large-chain-restaurant-software/
https://orderlina.com/en/pricing

Build a concise neutral comparison of *documented* scope, price unit/term, region, quotation vs listed rate, and date/source. If not established, say not established or leave out; not a cross for missing claims. Never invent figures, copy a competitor UI, use their logos without rights, promise savings/lowest price/best status, or misrepresent their actual feature availability. Keep public publication conditional on factual validation and approved OderNow scope.

### 5.3 Offers and promo application
The screenshot shows first 10, next 40 and next 50 independently actionable at the same time. Correct public journey: only current eligible cohort/offer available for real redemption, or genuine other eligible offer with explicit terms, not a buyer-selectable set of mutually sequential allocation bands. Proposed 12-month founding cohorts 20%/15%/10% (maximum ₹6,000/₹4,500/₹3,000 respectively). A single mutually exclusive subscription benefit initially (duration incentive or approved promotion, never both unless a future explicit policy allows). Show why an offer is ineligible and the updated total before commit; compare better eligible savings when applicable. Counts and eligibility must be server-enforced in real integration, never client state as authority. No fake countdown or scarcity. 
- Preview with harmless synthetic offer data, clearly marked. Demonstrate apply/remove, invalid, expired, exhausted, ineligible, conflicting, changed plan/term, changed quote, rounding, loading/service error. Keep demo code list and simulation controls in isolated demo/testing route or preview-only build, never customer public payload.
- Sales-exclusive codes or custom quote benefits from authenticated Central controls: only intended recipient/quote, plan/term, expiry, authorized role, usage cap and version. Do not embed real private code values, discount floors, employee rules, financial limits or approval counts in public JS/HTML/static files/source maps. No separate sales backend or source of truth in this project.
- Marketing opt-in optional and distinct from service acceptance.

### 5.4 Checkout (8 steps, preserve design)
Keep the existing palette, step pills, form fields and dark quote summary; reduce cognitive load, not a new checkout design. Use semantic progress with accessible current/completed states and natural mobile wrapping/compact progress. A user can review completed steps, correct answers, resume appropriately, see clear errors. Do not turn future/pending stages into clickable payment shortcuts.
1. **Plan:** preserve preselected plan/term from validated URL, reject held/invalid terms gracefully. Show upfront term and approximate monthly equivalent, savings and outlet basis.
2. **Account:** direct self-service intent, existing merchant sign-in link; preview synthetic only. Real auth, account verification, resend/recovery, duplicate handling and safe return route through Central. Never ask for passwords, OTPs or real personal details in Emergent.
3. **Business:** collect only required business setup fields when approved. Friendly name/type/location/outlets/contacts; tax details only if required by approved configuration; no invented validation or identity details in URLs.
4. **Services:** optional and individually selectable, quantities, scope, quote-only where unknown; no prechecked upgrades.
5. **Offer:** as §5.3. Changing plan/term or service must recalculate and invalidate consent/quote if material.
6. **Review:** quote version, actual validity and service term/activation conditions, software/add-ons/discounts/net subtotal, applicable tax (pending until approved), final amount due only when authoritative, renewal method, payment mode, links to full legal text. Preserve clear guest bill distinction. Agreement checkboxes unselected; acceptance references exact approved versions, privacy notice acknowledged and distinct optional marketing consent. No customer acceptance of placeholder draft legal cards. In preview state show simulated confirmation only; demonstrate review and safe back navigation. On a legal page return without losing nonsensitive preview selections.
7. **Payment:** preview-only selection and success/pending/failure/cancel/mock-verification states with fictional figures. In real Central-owned implementation online verified payment and verified manual payment use identical approved quote. Manual proof/reference is not evidence of cleared funds; authorised reconciliation and audit required. No real bank details, payment credentials, UPI collection/QR or payment links in preview; no client-reported “paid”. Central must verify provider callback/webhook, idempotency, replay, retries/payment discrepancies, manual reconciliation and tax document/receipt types. Avoid confusing a payment receipt with a tax invoice.
8. **Activation:** distinguish account setup pending, quote expired, payment awaiting verification, verification confirmed, configuration pending, service active, support required. Only server confirmed activation creates actual service period/tenant entitlement. No automatic promises. Real approved login/onboarding routes from Central; no invented active subscription.

“Pay now” with a before-tax preview amount is ambiguous. Use “Estimated subtotal before applicable tax” or “Preview total before tax” while tax/checkout authority is pending; real final confirmation must show total due, taxes where applicable and their basis. For 12-month Starter 20%-off demo, ₹23,988 – ₹4,798 = ₹19,190 (whole rupee illustration); monthly equivalent ≈₹1,599. Do not present this as final tax-inclusive debt. Quote should remain visible as sticky desktop card only when no obstruction; on phone compact summary expandable, accessible without scroll trap. Use input autocomplete/purpose, logical mobile keyboards, clear error/help and no horizontal overflow.

### 5.5 Sales-assisted quote and sign-in
/quote/ must use same plan rules, pricing, version and terms as self-service. Preview fictional example: prepared by representative, buyer eligibility, issue/expiry, line items, changes require new quote, accept/decline/request change, payment and activation handoff. Real quote from Central as opaque scoped token/server record; no personal data/discount policy in URL, no accepting arbitrary query prices, no leaked record via guessed ID. Use expiring access and authorization; no unauthenticated edit/approval. Do not build public sales administration.

Existing “Who is signing in?” modal: preserve visual style and three paths (owner/manager, staff member, access help); make each path navigable to **approved** actual destination when Central supplies routing. Role choice does not confer privileges; auth context controls access. Correct focus trap, Escape, overlay, return focus and scroll lock; concise explanations. No collecting credentials in corporate preview. “Get Started” leads to new merchant registration plan journey as primary; “Talk to sales” secondary, not forced contact gate.

## 6. Legal centre and founder review isolation

Current six published informational documents on **odernow.io** remain authoritative until formally replaced:
- /privacy.html — Website Privacy Notice
- /terms.html — website terms
- /cookies.html — Cookie and Tracking Notice
- /contact.html — operator and grievance contact
- /cancellations-refunds.html — current cancellation/refund notice
- /delivery.html — delivery/fulfilment notice

Use exact existing approved source text for reference and maintain original URLs; the current preview has /legal/* reference copies and side navigation. Reconcile every alias/redirect with Central; distinguish /contact/ marketing from /contact.html legal. Improve typography, readable width, contents/headings, version/effective date area, accessible anchors, breadcrumbs, next policy links and print/download of **approved** version if available. On phones policy navigator collapses into an accessible compact list, no giant desktop margin; no sticky overlap at anchors. No unnecessary motion on legal pages.

Five commercial draft topics currently displayed as placeholders: Merchant Service Agreement; Subscription, Renewal and Cancellation Terms; Guest Ordering Privacy and Terms (split into clear privacy and ordering terms); Data Processing Addendum; Acceptable Use. Provide **separate coherent versioned templates** with contents, revision/effective date fields, full article reading view, cross-links and approval status. Use actual substantive text only from Central's legal-review process, not AI-generated claims of approved terms. Prepare staging/private copy support. Preserve placeholder status clearly until approved; do not enable purchase acceptance of draft placeholders. Legal text versions accepted in real Central system must be reproducible and retained, material terms reacknowledged as required.

Founder currently targets operating as sole proprietor and may incorporate as Private Limited later; current approved operator record must be confirmed with Central and founder. Display the existing verified identity/contact only; do not claim incorporation, GSTIN/CIN/trademark registration, future entity, office, regulator approval, certification or support SLA without evidence. Do not confuse legal identity with aspirational goals. Reconcile actual data handling, providers, retention, rights, security practices, refunds, digital delivery/service activation, notifications and payment/tax terms before launch. No generic privacy declaration contradicted by real registration or analytics.

**/approval/ is NOT a public corporate page.** The source may currently be hidden from menus and set noindex. Noindex is crawler guidance, not access control. Keep the founder worksheet, drafts, review-only commercial decisions and sensitive sales rules in a separate private/review build with real access control or exclude them from distributed public artifacts altogether (including route output, data, bundles, maps, assets, feeds and sitemap). Do not store or transmit real approvals in preview/browser-only state as if official. Use synthetic decisions only and local print/export marked “review only” if it aids review. Central records actual authorised, versioned approvals. Preserve a private comparison/decision experience without mixing it into the customer site. No confidential content in a public GitHub repository.

## 7. Motion, visual polish, mobile and accessibility

Enhance motion by purpose, not quantity:
- Keep hero service loop and protected Follow one order exactly recognisable. Test smooth forward/reverse scrolling, refresh, Back, resizing and reduced motion. No forced scroll direction, hijacked scroll/wheel, long pinned blank areas, or animations that hide essential information.
- Product pages: gently reveal stages as user reads, illustrate order propagation and status transitions with the existing visual grammar; stable image transitions. Solution stories: contextual image reveal/selection, restrained hover/focus feedback. Resources: crisp reading and contents links. Plans/checkout/legal: use short state changes and feedback only, no distracting entrance effects or parallax.
- Prefer transform/opacity, lazy load offscreen demonstrations, pause offscreen loops and honor prefers-reduced-motion. For mobile, simplified natural scroll and tap alternatives where motion/hover is not appropriate. All text, actions and meaning work without animation; use accessible names/status announcements only as needed.
- Test 320×568, 360/390×844, 430 mobile, 768×1024, 844×390 landscape, 1024×768, 1280, 1440×900, 1920×1080. Width tests between breakpoints. No document horizontal overflow, clipped nav/button, overflowing charts or sticky obstruction, safe-area padding and visible keyboard focus; 44px practical touch targets. Align to WCAG 2.2 AA, keyboard and focus/contrast, accessible headings/landmarks, useful alt, 200% zoom and reduced motion. Automated tests plus manual check, not claim of certification. Mobile drawer/menu closes when navigation, Escape/backdrop, restores focus and scroll. Desktop grouped navigation keyboard/focus accessible, menu closes appropriately. 
- Readable type scale, white space without excessive empty top padding, consistent line lengths, align buttons and labels, check real long terms and INR strings, maintain original fonts and tokens. Use responsive image sources, reserve dimensions, optimise existing photos before requesting alternatives, retain visual quality, avoid network-heavy effect packages and extra tracking fonts.
- Target good Core Web Vitals (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 measured at p75 field conditions); lab measures are proxies, report environment and limitations. No unsupported “100/100” claim. Test slow connection/core interactions and missing image/JS graceful paths.
- No new analytics/pixels/cookies or external sharing; propose measurements to Central only. Verify routes, metadata, semantic H1, canonical, unique descriptions and Open Graph, social images with rights, valid structured data only for factual public claims. Preview noindex; real public approved sitemap only on publication, no review-only or quote/checkout personal paths. Robots is not security.

## 8. Execution order, integration contract, acceptance

**P0 — commercial credibility and launch blockers:** source checkpoint; route/content audit; preserve all existing design; pricing/checkout arithmetic & offer state, legal navigation and actual reference copies, private review exclusion, correct CTA destinations and failure states, responsive and a11y fixes, claims reconciliation. Keep payment, signup, publication held; report exact Central handoff dependencies. 
**P1 — depth and experience:** complete all existing product/solution/company/resource pages, unique education guides and product tour where useful, purposeful existing-style motion and visual evidence, resource/FAQ findability. 
**P2 — only if time remains:** opt-in additional photos for uncovered stories, factual comparison, performance polishing, extra useful content; defer nice-to-have features with clear notes. No expensive redesign or speculative feature work delaying launch. Prefer completing each current route over many new draft pages. Stop and report any missing inputs requiring founder; continue safe unaffected tasks.

Required handoff to Central (no production changes here):
- Latest exact revision and sanitized private/source export, original snapshot reference, changed files and new routes with legacy mapping, route/claims register, component/asset/font source and licence list, preview vs production build separation and tests.
- Integration inventory per CTA/form/route: action, destination, required server contract (do not invent endpoint), data purpose, response/error states, owner; current mock vs proven real. Map to Central actual signup/auth, assisted quote, catalogue, applied promo, payment verification, activation, support/enquiries, approved document versions.
- Legal placeholders list and draft/copy status, 6 authoritative source mappings, outstanding owner/professional review. No placeholder text live. Price/offer approval log and unresolved decision references kept private.
- No credentials, secrets, real test data, private discount values or founder decision records in the export/public bundle. Verify no external writes or messages, no real charges/activation, no physical printer jobs. No backend replacement. No public publication.

### Deliver actual evidence, not a blanket claim
1. Build/route/link check through **every** route and explicit URL variants. Record real status/content identity; internal/external links, anchors, redirects, no broken/dead controls; click and direct reload each. Test all menu/footer entries, keyboard/touch. Separate sleeping preview from broken route.
2. Screenshot before/after all existing sections changed, each actual public route desktop and representative mobile; record scroll both directions, mobile menu, pricing term changes, checkout & quote. Review at real widths; no “visual passed” without inspection.
3. Tests for arithmetic, invalid/held term/quasi-conflicting offer, eligible cohort and unavailable, checkout back/refresh policy link, quote expired/revised, accessibility consent, preview failure/success states, no sensitive storage, no live API/payment. Test sandbox only; label mock status.
4. Accessibility automated scan and manual focus, semantics, reduced motion, zoom, keyboard, mobile touch emulation; distinct real-device QA handoff. Performance lab evidence (no claim of production field metrics). Responsive no overflow; no console/page errors where verified.
5. Package public-safe build with no private founder/approval/draft/sales content and separate review export; inspect static/JS manifests and sitemap. Verify actual source commit/hash, dependencies, reproduction instructions, receipts and screenshot/video links. Do not publish or initiate payment. Return pass/fail/held with blockers and next exact tasks. If credits/time insufficient, state incomplete pages separately rather than presenting a universal pass.

**Final success:** a consistent, substantially richer version of the exact site the founder likes, not a replacement. Every existing page has depth and a purpose, the signature motion remains, commercial/legal review is honest, preview stays safe, and Central can integrate the real launch without redoing this design.
