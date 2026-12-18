// REVIEW DATA for the pricing page. Rows come from the recorded private catalog baseline and the
// 18 Dec 2026 proposal. Central must verify every row against the live server catalog before publication.

export type Cell = string;
export const matrix: { group: string; rows: { label: string; cells: [Cell, Cell, Cell]; note?: string }[] }[] = [
  { group: "Guest experience", rows: [
    { label: "Merchant-branded menu and storefront", cells: ["Core", "Core", "Core"] },
    { label: "QR dine-in ordering", cells: ["Core", "Core", "Core"] },
    { label: "Pickup ordering", cells: ["Core", "Core", "Core"] },
    { label: "Delivery and room-service ordering", cells: ["Where configured", "Where configured", "Where configured"], note: "No courier integration" },
    { label: "Guest order tracking", cells: ["Verification pending", "Verification pending", "Verification pending"] },
  ] },
  { group: "Operations", rows: [
    { label: "Live orders and kitchen display", cells: ["Verification pending", "Verification pending", "Verification pending"] },
    { label: "Staff-assisted ordering and running bills", cells: ["Verification pending", "Verification pending", "Verification pending"] },
    { label: "Print-ready bills and tickets (browser / PDF)", cells: ["Core", "Core", "Core"], note: "Direct printer connections are planned" },
  ] },
  { group: "Management", rows: [
    { label: "Active staff, including the owner", cells: ["3", "10", "50"] },
    { label: "Customer records", cells: ["Core", "Core", "Core"] },
    { label: "Reports", cells: ["Basic operational visibility", "Advanced reports and plan-bound exports", "Advanced reports and plan-bound exports"] },
    { label: "Merchant coupons for guest orders", cells: ["Not included", "Eligible", "Eligible"] },
  ] },
  { group: "Brand", rows: [
    { label: "Custom domain capability", cells: ["Not included", "Included", "Included"], note: "Domain registration and renewal are separate" },
    { label: "Media storage", cells: ["256 MiB", "1 GiB", "4 GiB"] },
  ] },
  { group: "Outlets", rows: [
    { label: "Included outlets", cells: ["1", "1", "1"] },
    { label: "Additional outlets", cells: ["Quoted", "Quoted", "Quoted"] },
  ] },
  { group: "Support", rows: [
    { label: "Support", cells: ["Normal support", "Standard support", "Priority support"], note: "Staffed hours and response terms are not yet confirmed" },
  ] },
];

export const addOns = [
  { id: "outlet", title: "Additional outlet", text: "Another location or brand unit with its own menu and orders." },
  { id: "menu", title: "Menu digitisation", text: "We enter your menu, variants and add-ons for you." },
  { id: "setup", title: "Premium onboarding and setup", text: "Hands-on configuration of storefront, roles, tables and QR codes." },
  { id: "training", title: "Staff training", text: "Guided sessions for front-of-house, kitchen and managers." },
  { id: "photo", title: "Professional photography", text: "Dish and venue photography for your storefront." },
  { id: "storefront", title: "Storefront configuration", text: "Branding, featured categories and banners set up for you." },
  { id: "domain", title: "Domain registration and connection", text: "Register or connect your own domain. Renewal is billed separately." },
  { id: "qr", title: "QR display kits and hardware setup", text: "Printed table QR kits and device setup, subject to vendor verification." },
];

export const competitors = [
  { name: "OderNow (proposed)", position: "Branded guest ordering, service operations, kitchen display, billing documents and owner reporting.", basis: "Listed (proposed) · per outlet, paid upfront for 12–36 months · INR, before tax", pricing: "Starter ₹23,988 and Growth ₹41,988 for 12 months, under review and not yet active. Enterprise quoted.", url: "" },
  { name: "Petpooja", position: "Cloud billing, inventory, CRM and reports, with add-ons including digital ordering and KDS.", basis: "Listed · annual or monthly options", pricing: "Official pricing page offers annual and monthly options across Basic, Core and Growth Scale, with a localised-pricing caveat. No reliable INR figure extracted.", url: "https://www.petpooja.com/poss/pricing" },
  { name: "Dotpe", position: "Restaurant ordering, billing, inventory and CRM.", basis: "Quoted", pricing: "Price based on requirements; the site directs merchants to contact the vendor.", url: "https://business.dotpe.in/" },
  { name: "UrbanPiper", position: "Delivery-channel and POS integration-focused suite.", basis: "Quoted · by products, regions and scope", pricing: "Tailored pricing by products, regions and scope.", url: "https://www.urbanpiper.com/" },
  { name: "Gofrugal", position: "Restaurant POS, recipe and inventory, and reports.", basis: "Listed · per user per month · INR", pricing: "Official restaurant FAQ says it starts at ₹500 per user per month. A per-user rate is not directly comparable with a per-outlet plan.", url: "https://www.gofrugal.com/restaurant/restaurant-pos-software/" },
  { name: "Restroworks", position: "Enterprise and multi-location restaurant suite, demo-led.", basis: "Quoted · demo-led", pricing: "No comparable INR rate verified.", url: "https://www.restroworks.com/large-chain-restaurant-software/" },
  { name: "Orderlina", position: "International digital-menu, table QR and online-ordering product.", basis: "Listed · per month · USD", pricing: "Free and USD 19/month Pro plans, billed monthly. India-specific scope not verified.", url: "https://orderlina.com/en/pricing" },
];

export const pricingFaqs = [
  { topic: "p", q: "Are these prices final?", a: "No. They are proposed prices shown for review. Nothing can be bought until the price book, tax treatment and payment setup are approved." },
  { topic: "p", q: "Is this billed monthly?", a: "No. Plans are paid upfront for the term you choose. The monthly figure is an approximate equivalent for comparison only; the upfront total is what you pay." },
  { topic: "p", q: "What does a subscription cover?", a: "Access to the OderNow software for your plan and service term. It doesn't include your guests' bills, which belong to your business, or optional services unless they're in your quote." },
  { topic: "p", q: "What counts as a separate outlet?", a: "A distinct location or brand unit with its own menu and orders. Every plan includes one outlet; additional outlets are quoted." },
  { topic: "p", q: "Can I combine an offer with a longer-term saving?", a: "No. One saving applies per order: either the standard term saving for 24 or 36 months, or one eligible 12-month offer. Checkout shows which one applies." },
  { topic: "p", q: "How can I pay?", a: "The proposed options are online payment through our payment provider, or a bank transfer that our finance team verifies. Your subscription activates only after payment is verified." },
  { topic: "p", q: "What happens at renewal?", a: "Renewal terms are confirmed in your agreement, and renewals are quoted before your term ends. We don't promise renewal prices or automatic renewal in this preview." },
  { topic: "p", q: "What about tax and refunds?", a: "Prices are before applicable tax. Tax treatment, receipts and cancellation and refund rules will be shown once approved. The current published cancellations notice covers the informational website only." },
];
