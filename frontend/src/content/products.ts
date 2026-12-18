import type { CapabilityKey } from "./availability";
import type { Faq } from "./faq";

export type DemoKey = "phone" | "kds" | "workspace" | "billing" | "brands" | "outlets" | "printing" | "insights";

export interface Product {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  demo: DemoKey;
  problem: { title: string; text: string };
  workflow: { label: string; text: string }[];
  capabilities: { title: string; text: string; key: CapabilityKey }[];
  useCases: { segment: string; text: string }[];
  limitations: string[];
  related: string[];
  faqs: Faq[];
}

export const products: Product[] = [
  {
    slug: "guest-ordering",
    name: "Guest ordering",
    eyebrow: "Guest experience",
    title: "Ordering that feels like your hospitality, not a form.",
    intro: "Merchant-branded menus, QR ordering at the table, pickup and configured delivery, with a clear view of every order once it is placed.",
    image: "/assets/images/hero-guest.webp",
    imageAlt: "A guest in a warm restaurant browsing a digital menu on her phone",
    demo: "phone",
    problem: { title: "Guests wait to order, then wait to know.", text: "Paper menus go out of date, staff are pulled between tables, and guests rarely know where their order is. Ordering should be simple for the guest and structured for the kitchen." },
    workflow: [
      { label: "Scan or open", text: "A guest scans the table QR code or opens your storefront link." },
      { label: "Browse", text: "Categories, variants and modifiers are presented with your photography." },
      { label: "Order", text: "The cart confirms choices, notes and the ordering mode." },
      { label: "Follow", text: "The guest sees the order move from received to ready." },
    ],
    capabilities: [
      { title: "Merchant-branded storefront", text: "Your name, colours and menu, not a marketplace listing.", key: "storefront" },
      { title: "Categories, variants and modifiers", text: "Sizes, add-ons and preferences structured for the kitchen.", key: "digitalMenu" },
      { title: "QR dine-in ordering", text: "Table-linked QR codes so orders arrive with context.", key: "qrOrdering" },
      { title: "Pickup and takeaway", text: "Order ahead and collect when it is ready.", key: "pickup" },
      { title: "Delivery where configured", text: "Your own delivery operation, set up per outlet.", key: "delivery" },
      { title: "Room-service ordering", text: "Room-linked ordering for configured hotel properties.", key: "roomService" },
      { title: "Order tracking", text: "Clear status from received to ready.", key: "orderTracking" },
    ],
    useCases: [
      { segment: "Restaurants", text: "Guests order starters while the table is still settling in." },
      { segment: "Cafés", text: "Regulars order ahead and pick up on the way to work." },
      { segment: "Hotels", text: "Guests order from the room menu without calling the front desk." },
    ],
    limitations: ["Delivery is your own operation; OderNow does not provide couriers.", "Online guest payment depends on approved payment activation and is not advertised as live."],
    related: ["digital-storefronts", "service-operations", "billing"],
    faqs: [
      { topic: "app", q: "Do guests need to download an app?", a: "No. Guest ordering is designed for the mobile browser." },
      { topic: "menu", q: "Can I change my menu during service?", a: "Menu changes are made from the merchant workspace, for example marking an item unavailable." },
    ],
  },
  {
    slug: "service-operations",
    name: "Service operations",
    eyebrow: "Hospitality operations",
    title: "Every order, every table, one calm view of service.",
    intro: "Live orders, staff-assisted ordering, kitchen display, table and room workflows, running bills and fulfilment, connected from the first ticket to the final bill.",
    image: "/assets/images/kitchen.webp",
    imageAlt: "A chef plating a dish at a busy kitchen pass",
    demo: "kds",
    problem: { title: "Service breaks down between people.", text: "Orders get shouted, tickets get lost and tables wait while staff check what has been sent. Operations need one shared source of truth from floor to kitchen to cashier." },
    workflow: [
      { label: "Guest or waiter orders", text: "Orders arrive from QR, storefront or a staff device." },
      { label: "Kitchen receives", text: "Tickets appear on the kitchen display, grouped by station." },
      { label: "Staff serves", text: "Ready orders are flagged so the floor team can serve." },
      { label: "Cashier settles", text: "The running bill becomes a final bill for settlement." },
    ],
    capabilities: [
      { title: "Live order management", text: "All incoming orders in one prioritised view.", key: "liveOrders" },
      { title: "Kitchen display (KDS)", text: "New, preparing and ready states for each ticket.", key: "kds" },
      { title: "Staff-assisted ordering", text: "Waiters take orders on a phone or tablet.", key: "staffOrdering" },
      { title: "Table and room workflows", text: "Know which tables are seated, ordering or waiting.", key: "tables" },
      { title: "Running and final bills", text: "Bills accumulate during service and close at the end.", key: "runningBills" },
      { title: "Split and partial payments", text: "Workflow previews for splitting a table's bill.", key: "splitPayments" },
      { title: "Day-close previews", text: "Operational summaries, distinct from posted records.", key: "dayClose" },
    ],
    useCases: [
      { segment: "Fine and casual dining", text: "Coordinated courses and table-side service." },
      { segment: "Food courts", text: "High-volume counters with clear ready states." },
      { segment: "Hotels", text: "Room-service orders alongside restaurant service." },
    ],
    limitations: ["OderNow is not presented as a complete POS replacement.", "Automatic kitchen printing is a planned capability, not live.", "Day-close previews are operational and not statutory documents."],
    related: ["printing-hardware", "billing", "merchant-operations"],
    faqs: [
      { topic: "kds", q: "What screen do I need for the kitchen display?", a: "A browser-capable tablet or screen. We review your setup during onboarding." },
      { topic: "pos", q: "Does this replace my POS?", a: "We do not position OderNow as a full POS replacement. We discuss how it fits alongside your existing tools." },
    ],
  },
  {
    slug: "merchant-operations",
    name: "Merchant operations",
    eyebrow: "Business management",
    title: "One workspace for the business behind the service.",
    intro: "Menus, storefronts, QR codes, staff roles, outlets, customers, coupons and reports, connected as one operating system for your hospitality business.",
    image: "/assets/images/owner.webp",
    imageAlt: "A restaurant owner reviewing her laptop in an empty dining room before service",
    demo: "workspace",
    problem: { title: "The business is spread across too many tools.", text: "Menus live in one place, staff lists in another and customer details nowhere. Owners need one workspace that reflects how the business actually runs." },
    workflow: [
      { label: "Set up", text: "Configure your business, outlets and storefront." },
      { label: "Organise", text: "Build menus, assign staff roles and generate QR codes." },
      { label: "Operate", text: "Follow live orders and service through the day." },
      { label: "Understand", text: "Review reports and customer relationships." },
    ],
    capabilities: [
      { title: "Menu management", text: "Categories, items, variants and availability.", key: "menuManagement" },
      { title: "Storefront management", text: "Branding and digital menu presentation.", key: "storefront" },
      { title: "Customer relationships", text: "Records of guests who order directly.", key: "crm" },
      { title: "Staff and roles", text: "Scoped access by role and outlet.", key: "roles" },
      { title: "Outlet management", text: "Locations with their own configuration.", key: "outlets" },
      { title: "QR code management", text: "Table and room codes, generated and organised.", key: "qrManagement" },
      { title: "Coupons and promotions", text: "Promotional management previews.", key: "coupons" },
      { title: "Subscription management", text: "Your OderNow plan and renewals.", key: "subscriptions" },
    ],
    useCases: [
      { segment: "Owner-operators", text: "Run menus and staff from one place without IT support." },
      { segment: "Managers", text: "Handle daily operations with only the access they need." },
      { segment: "Groups", text: "Keep each outlet's configuration distinct and organised." },
    ],
    limitations: ["Coupons and promotions are shown as illustrative.", "Subscription payments are not activated in this candidate."],
    related: ["multi-outlet", "insights", "digital-storefronts"],
    faqs: [
      { topic: "roles", q: "Can a manager see only one outlet?", a: "Roles can be scoped so staff see only their assigned outlets." },
    ],
  },
  {
    slug: "billing",
    name: "Billing and subscriptions",
    eyebrow: "Billing",
    title: "Two kinds of billing, kept clearly apart.",
    intro: "Restaurant billing for your guests, and subscription billing for your OderNow plan. Each has its own workflow, its own documents and its own visibility.",
    image: "/assets/images/service.webp",
    imageAlt: "A waiter serving plated dishes to guests at a candlelit table",
    demo: "billing",
    problem: { title: "Billing confusion costs trust.", text: "Guests want accurate bills; owners want to see what is open and what is settled. And your own software subscription should never be mixed up with your guests' payments." },
    workflow: [
      { label: "Running bill", text: "Items accumulate on the table or room during service." },
      { label: "Final bill", text: "The bill is closed and presented to the guest." },
      { label: "Settlement status", text: "Staff record how the bill was settled." },
      { label: "Reporting", text: "Bills feed operational reports and day-close previews." },
    ],
    capabilities: [
      { title: "Running and final bills", text: "Open bills during service, final bills at the end.", key: "runningBills" },
      { title: "Split and partial workflows", text: "Illustrative split-bill previews.", key: "splitPayments" },
      { title: "Payment-status visibility", text: "See what is open and what has been settled.", key: "liveOrders" },
      { title: "OderNow plan management", text: "Your subscription, plan and renewal visibility.", key: "subscriptions" },
      { title: "Payment gateway pathways", text: "Future integration pathways, not active.", key: "paymentGateway" },
    ],
    useCases: [
      { segment: "Restaurants", text: "Table bills that stay open until the guests are ready." },
      { segment: "Hotels", text: "Room-service orders kept against the room." },
      { segment: "Owners", text: "A clear picture of your own OderNow subscription." },
    ],
    limitations: ["No payment gateway, automatic settlement or refund capability is advertised as live.", "Subscription payment receipts are not tax invoices.", "Statutory invoicing is not claimed."],
    related: ["service-operations", "printing-hardware", "insights"],
    faqs: [
      { topic: "gateway", q: "Can guests pay online today?", a: "Online payment activation is not approved for public use. We will confirm options during consultation." },
    ],
  },
  {
    slug: "digital-storefronts",
    name: "Digital storefronts",
    eyebrow: "Your brand",
    title: "A storefront that looks like you, on a foundation built for service.",
    intro: "Branded merchant storefronts and digital menus with your photography, featured categories, promotional banners and mobile-first guest ordering.",
    image: "/assets/images/cafe.webp",
    imageAlt: "A barista handing a takeaway coffee to a customer at a bakery counter",
    demo: "brands",
    problem: { title: "Your guests should meet your brand.", text: "Marketplace listings make every business look the same. A direct storefront lets your identity lead while the ordering foundation stays reliable." },
    workflow: [
      { label: "Brand", text: "Add your name, colours, logo and photography." },
      { label: "Curate", text: "Choose featured categories and banners." },
      { label: "Publish", text: "Make the storefront available to guests once ready." },
      { label: "Serve", text: "Orders flow straight into your operations." },
    ],
    capabilities: [
      { title: "Branded storefronts", text: "Your identity, your direct channel.", key: "storefront" },
      { title: "Digital menus", text: "Photography, descriptions and dietary details.", key: "digitalMenu" },
      { title: "Featured categories and banners", text: "Highlight what matters this week.", key: "storefront" },
      { title: "Mobile-responsive ordering", text: "Designed first for the phone in a guest's hand.", key: "qrOrdering" },
    ],
    useCases: [
      { segment: "Cafés and bakeries", text: "Show off the morning bake with your own photography." },
      { segment: "Cloud kitchens", text: "Run several virtual brands, each with its own storefront." },
      { segment: "Restaurants", text: "Bring regulars to order directly with you." },
    ],
    limitations: ["OderNow does not claim a drag-and-drop website builder or theme marketplace.", "Storefront publication follows readiness review."],
    related: ["guest-ordering", "merchant-operations", "multi-outlet"],
    faqs: [
      { topic: "domain", q: "Can I use my own domain?", a: "Domain options are discussed during onboarding and depend on approved configuration." },
    ],
  },
  {
    slug: "multi-outlet",
    name: "Multi-outlet management",
    eyebrow: "Growing businesses",
    title: "Every outlet distinct. The business still one.",
    intro: "Outlet-specific menus and ordering setups, scoped staff access, outlet-level reporting and a consistent guest experience across your locations.",
    image: "/assets/images/qsr.webp",
    imageAlt: "Staff handing a tray of food across a busy food court counter",
    demo: "outlets",
    problem: { title: "Growth multiplies complexity.", text: "A second outlet doubles the menus, staff lists and reports. Without structure, owners lose visibility and guests get inconsistent experiences." },
    workflow: [
      { label: "Add outlets", text: "Each location gets its own configuration." },
      { label: "Scope access", text: "Staff see only the outlets they work in." },
      { label: "Keep the brand", text: "Shared identity across storefronts." },
      { label: "See the whole", text: "Owners view each outlet and the business together." },
    ],
    capabilities: [
      { title: "Outlet-specific menus", text: "Different menus and prices per location.", key: "outlets" },
      { title: "Scoped staff access", text: "Roles tied to outlets.", key: "roles" },
      { title: "Outlet-level reports", text: "Operational reporting by location.", key: "reports" },
      { title: "Consistent storefronts", text: "One brand across locations.", key: "storefront" },
    ],
    useCases: [
      { segment: "Restaurant groups", text: "Several concepts under one owner." },
      { segment: "Café chains", text: "The same menu with local variations." },
      { segment: "Food court operators", text: "Many counters in one place." },
    ],
    limitations: ["Outlet counts and requirements are confirmed during consultation."],
    related: ["merchant-operations", "insights", "digital-storefronts"],
    faqs: [
      { topic: "menus", q: "Can outlets share a menu?", a: "Menus can be kept consistent or varied per outlet depending on configuration." },
    ],
  },
  {
    slug: "printing-hardware",
    name: "Printing and hardware",
    eyebrow: "Printing",
    title: "Print-ready, without pretending every printer is the same.",
    intro: "Customer receipts, kitchen tickets, table and room bills and day-close reports in thermal and A4/PDF formats, with honest guidance on how your hardware connects.",
    image: "/assets/images/kitchen.webp",
    imageAlt: "A professional kitchen pass during service",
    demo: "printing",
    problem: { title: "Printers are where software meets reality.", text: "Models, drivers, operating systems and connection types all vary. OderNow follows a manufacturer-independent direction and is clear about what has been verified." },
    workflow: [
      { label: "Document", text: "The platform prepares a print-ready receipt, KOT or report." },
      { label: "Device", text: "A merchant browser or device receives the document." },
      { label: "Pathway", text: "USB, Bluetooth, Wi-Fi, Ethernet or browser printing." },
      { label: "Printer", text: "A thermal roll printer or an A4 printer outputs it." },
    ],
    capabilities: [
      { title: "Thermal roll formats", text: "58, 72 and 80 mm layouts.", key: "thermalFormats" },
      { title: "A4 and PDF", text: "Full-page documents and PDF output.", key: "browserPrinting" },
      { title: "Browser printing", text: "Print from the merchant browser.", key: "browserPrinting" },
      { title: "Automatic kitchen printing", text: "Tickets printed as orders arrive.", key: "autoKitchenPrinting" },
      { title: "Direct hardware adapters", text: "Manufacturer-specific connections.", key: "hardwareAdapters" },
      { title: "Cloud-to-local routing", text: "Sending documents from cloud to a local printer.", key: "cloudToLocalPrinting" },
    ],
    useCases: [
      { segment: "Kitchens", text: "KOTs with items and notes, without prices or guest details." },
      { segment: "Cashiers", text: "Bills on thermal rolls or A4." },
      { segment: "Hotels", text: "Room-service documents." },
    ],
    limitations: ["Printing software and PDF verification are not physical printer acceptance.", "OderNow does not guarantee compatibility with all printers.", "Running bills are not paid receipts.", "Automatic printing and unverified adapters are not available for live use."],
    related: ["service-operations", "billing", "merchant-operations"],
    faqs: [
      { topic: "printer", q: "Will my printer work?", a: "It depends on the model, operating system and connection. We review your hardware during onboarding and advise on supported pathways." },
    ],
  },
  {
    slug: "insights",
    name: "Reports and insights",
    eyebrow: "Business visibility",
    title: "Understand the day you just served.",
    intro: "Operational reports, customer relationships and outlet-level visibility that help you understand your business, without promising numbers you have not earned yet.",
    image: "/assets/images/owner.webp",
    imageAlt: "An owner reviewing reports at a quiet table",
    demo: "insights",
    problem: { title: "The day ends, and the picture is unclear.", text: "Which items moved, which outlet was busy, who came back. Answers are scattered or absent. Reports should come from the same system that ran the service." },
    workflow: [
      { label: "Operate", text: "Orders and bills are recorded as service happens." },
      { label: "Summarise", text: "Reports group orders by period, item and outlet." },
      { label: "Relate", text: "Customer records connect repeat guests." },
      { label: "Decide", text: "You decide what to change next." },
    ],
    capabilities: [
      { title: "Business reports", text: "Orders, items and periods.", key: "reports" },
      { title: "Outlet-level reports", text: "Compare locations.", key: "outlets" },
      { title: "Customer records", text: "Guests who ordered directly.", key: "crm" },
      { title: "Day-close previews", text: "Operational previews, not posted records.", key: "dayClose" },
      { title: "Forecasting and automation", text: "Not claimed.", key: "forecasting" },
    ],
    useCases: [
      { segment: "Owners", text: "A clear end-of-day view." },
      { segment: "Groups", text: "Outlet comparisons." },
      { segment: "Managers", text: "Item-level visibility." },
    ],
    limitations: ["No forecasting, AI or automated marketing is claimed.", "No guaranteed sales or profit improvements."],
    related: ["merchant-operations", "multi-outlet", "billing"],
    faqs: [
      { topic: "export", q: "Can I export reports?", a: "Report formats are confirmed during onboarding." },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
