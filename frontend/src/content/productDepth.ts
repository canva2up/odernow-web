import type { Faq } from "./faq";

// Extra depth for each product page: what a merchant prepares, and page-specific questions.
// Answers stay within the capability register; anything not verified is described as configured, quoted or planned.
export const productDepth: Record<string, { prepare: string[]; faqs: Faq[]; guide?: { label: string; href: string } }> = {
  "guest-ordering": {
    prepare: ["Your menu with categories, variants and modifiers", "Table names as your team uses them", "Which ordering modes each outlet offers: dine-in, pickup, configured delivery or room service"],
    faqs: [
      { topic: "modes", q: "Can guests order for pickup as well as at the table?", a: "Yes, where pickup is configured for the outlet. Delivery and room service are set up per outlet, and delivery is your own operation; OderNow doesn't provide couriers." },
      { topic: "pay", q: "Can guests pay online when they order?", a: "Guest online payment isn't advertised as available. Guests settle with your business the way you do today, and their bills stay separate from your OderNow subscription." },
    ],
    guide: { label: "Getting your first QR table ready", href: "/resources/guides/first-qr-table/" },
  },
  "digital-storefronts": {
    prepare: ["Your business name, logo and brand colours", "Menu photography for your most-ordered items", "Where you'll share the link: QR codes, social profiles or printed material"],
    faqs: [
      { topic: "domain", q: "Can I use my own domain name?", a: "Domain options depend on your plan and are confirmed before you buy. Starter doesn't include a custom domain in the recorded baseline; domain services are an optional, quoted service." },
      { topic: "update", q: "What can I change on the storefront myself?", a: "Menu items, prices, availability, categories and photographs are managed from the merchant workspace by people with the right role." },
    ],
    guide: { label: "Creating a merchant menu guests can order from", href: "/resources/guides/merchant-menu/" },
  },
  "service-operations": {
    prepare: ["A browser-capable screen for each kitchen station", "Who marks tickets as preparing and ready", "Staff roles for floor, counter and kitchen"],
    faqs: [
      { topic: "print", q: "Can tickets print automatically in the kitchen?", a: "Not yet. Print-ready kitchen tickets are available from the browser; automatic printing to physical printers is a planned direction." },
    ],
    guide: { label: "Coordinating a kitchen ticket from order to service", href: "/resources/guides/kitchen-ticket/" },
  },
  "merchant-operations": {
    prepare: ["Who should be an owner, a manager or staff", "Your outlets and what each one offers", "The customer information you actually need to keep"],
    faqs: [
      { topic: "roles", q: "Can staff see everything an owner sees?", a: "No. Roles decide what a person can do, and outlet scope decides where. Staff see only the areas and outlets they're given." },
      { topic: "erp", q: "Does the workspace replace my accounting or inventory software?", a: "No. The workspace covers menus, QR codes and tables, staff, outlets, customer records and settings. It isn't an accounting, inventory or ERP system." },
    ],
  },
  "billing": {
    prepare: ["How you settle bills with guests today", "Your bill and KOT paper sizes, if you print", "Advice from your accountant on tax invoices"],
    faqs: [
      { topic: "invoice", q: "Is the printed bill a tax invoice?", a: "Print-ready bills aren't a substitute for statutory tax invoices or records. Check your invoicing requirements with your accountant." },
      { topic: "sub", q: "Is my OderNow subscription charged through guest bills?", a: "No. Guest bills are between your business and your guests. Your subscription is a separate upfront payment from your business to OderNow." },
    ],
    guide: { label: "Running bills vs your OderNow subscription", href: "/resources/guides/running-bills-vs-subscriptions/" },
  },
  "printing-hardware": {
    prepare: ["Each printer's model, paper width and connection type", "The device and browser each printer is attached to", "Which documents you print: bills, KOTs or both"],
    faqs: [
      { topic: "list", q: "Is there a list of supported printers?", a: "Not yet. Physical acceptance testing per model hasn't been completed, so we review your hardware with you instead of publishing a compatibility list." },
      { topic: "help", q: "Who helps if a printer doesn't work?", a: "Hardware assistance is an optional, quoted service. Our support team can help you check the print path, but printer drivers and devices remain with their makers." },
    ],
  },
  "insights": {
    prepare: ["Which outlets and date ranges you review", "Who should see reports, by role", "The questions you want reports to answer"],
    faqs: [
      { topic: "accounting", q: "Do reports match my accounting revenue?", a: "Reports reflect the order and bill lifecycle in OderNow. They aren't accounting records, and they don't forecast." },
      { topic: "export", q: "Can I export reports?", a: "Exports and advanced reports vary by plan and are confirmed against the verified catalogue before you buy." },
    ],
  },
  "multi-outlet": {
    prepare: ["Your outlets and how their menus differ", "Staff who work across more than one outlet", "Who needs the combined owner view"],
    faqs: [
      { topic: "price", q: "Are additional outlets included in my plan?", a: "Each proposed plan is based on one outlet. Additional outlets are configured and quoted separately." },
      { topic: "share", q: "Do outlets share data with each other?", a: "Each outlet works in its own scope. Owners with the right access see outlets side by side in reporting; there's no general data sharing between outlets." },
    ],
    guide: { label: "Onboarding an additional outlet and its staff", href: "/resources/guides/additional-outlet/" },
  },
};

// Stable anchors so menu entries that share a page land on the right section.
export const capAnchor: Record<string, string> = {
  qrOrdering: "qr-ordering", pickup: "pickup", delivery: "direct-ordering", orderTracking: "order-tracking",
  kds: "kitchen-display", staffOrdering: "table-and-staff", tables: "tables", crm: "customer-relationships", menuManagement: "menu-management",
};
