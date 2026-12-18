// Practical guides for merchants. Plain guidance, not an implementation manual: exact screens and
// options are confirmed during onboarding. Examples use fictional businesses.
export interface GuideSection { h: string; p?: string[]; steps?: string[]; tip?: string }
export interface Guide {
  slug: string;
  title: string;
  summary: string;
  topic: "Ordering" | "Menu" | "Kitchen" | "Billing" | "Outlets";
  minutes: number;
  before: string[];
  sections: GuideSection[];
  limits: string[];
  related: { label: string; href: string }[];
}

export const guides: Guide[] = [
  {
    slug: "first-qr-table",
    title: "Getting your first QR table ready",
    summary: "Link a table to its QR code, test an order from a guest's phone and make sure the kitchen sees the right table.",
    topic: "Ordering",
    minutes: 6,
    before: ["Your menu is published in the merchant workspace", "You know your table names or numbers as staff use them", "A phone with a camera for testing"],
    sections: [
      { h: "Name tables the way your team talks", p: ["Use the names your floor staff already say out loud: \"T7\", \"Patio 2\", \"Bar 1\". The same name appears on the kitchen ticket and the running bill, so a mismatch costs time during service."] },
      { h: "Create the table and its QR code", steps: ["Open the tables area of the merchant workspace for the outlet.", "Add the table with its service name and, if you use them, its section.", "Generate the table's QR code. Each code is linked to one table at one outlet.", "Download the code in the print-ready format and check it shows the right table name."] },
      { h: "Place the code where guests look", p: ["Put the code on the table, where a seated guest can scan it without leaning over. Avoid glossy laminate under direct light, which makes codes hard to scan. Keep a spare printed set for replacements."] },
      { h: "Run a test order end to end", steps: ["Scan the code with a phone that isn't logged in to the workspace.", "Add an item with a modifier and a note, such as \"no onion\".", "Place the order and check it arrives for the right table with the note intact.", "Move it through to ready, and check the guest view updates.", "Close the test bill so it doesn't sit open on the table."], tip: "Do the test with the kitchen screen on, at the station that will really use it." },
      { h: "Brief your team", p: ["Tell staff what guests will see, what to do if a guest prefers to order with a person, and who to call if a code stops working. Staff-assisted ordering still works alongside QR ordering at the same table."] },
    ],
    limits: ["A QR code only opens your storefront; how the order is handled depends on your outlet's configured modes.", "Guest online payment isn't advertised as available. Settle bills the way your business does today."],
    related: [{ label: "Guest ordering", href: "/products/guest-ordering/#qr-ordering" }, { label: "Coordinating a kitchen ticket", href: "/resources/guides/kitchen-ticket/" }, { label: "Restaurants", href: "/solutions/restaurants/" }],
  },
  {
    slug: "merchant-menu",
    title: "Creating a merchant menu guests can order from",
    summary: "Structure categories, variants and modifiers so guests choose clearly and the kitchen receives exactly what was ordered.",
    topic: "Menu",
    minutes: 8,
    before: ["Your current menu with prices", "A list of sizes, add-ons and common requests", "Photos of key dishes, if you have them"],
    sections: [
      { h: "Start with categories guests recognise", p: ["Group items the way guests decide: starters, mains, drinks, desserts; or, for a café, coffee, bakes, breakfast. Keep each category short enough to scan on a phone, and order categories by how often they are used."] },
      { h: "Variants or modifiers?", p: ["Use a variant when the guest must pick exactly one option that changes the item, such as a size: regular or large. Use modifiers for optional additions or preferences, such as extra shot or oat milk, which may carry their own price."], tip: "If the kitchen prepares two choices differently, they shouldn't be one free-text note." },
      { h: "Write descriptions for a phone screen", steps: ["Lead with what makes the dish distinct, in one line.", "Mention allergens and spice levels consistently, in the same place each time.", "Avoid abbreviations only your team understands.", "Keep prices in the price field, not in the description."] },
      { h: "Photographs", p: ["Natural light, a clean surface and one dish per photo work better than busy scenes. A few strong photos on the most-ordered items are better than inconsistent photos on everything."] },
      { h: "Keep it current during service", p: ["Mark an item unavailable when it runs out instead of deleting it, so it returns with its options and history intact. Price and menu changes come from the merchant workspace, and staff roles decide who can make them."] },
    ],
    limits: ["Prices guests see come from your menu; check tax treatment of displayed prices with your adviser.", "Menu import help is an optional service, quoted separately."],
    related: [{ label: "Digital storefronts", href: "/products/digital-storefronts/" }, { label: "Merchant operations", href: "/products/merchant-operations/#menu-management" }, { label: "Cafés and bakeries", href: "/solutions/cafes-bakeries/" }],
  },
  {
    slug: "kitchen-ticket",
    title: "Coordinating a kitchen ticket from order to service",
    summary: "How a ticket moves through the kitchen display, who changes its status, and how the floor knows it's ready.",
    topic: "Kitchen",
    minutes: 6,
    before: ["A browser-capable screen at each station that will use the display", "Agreement on who marks tickets as preparing and ready", "A list of stations, if items are prepared in different places"],
    sections: [
      { h: "One ticket, one source of truth", p: ["Each order arrives as a ticket with its table or pickup name, items, modifiers and notes. Everyone works from the same ticket, so nobody re-keys an order or reads a handwritten slip."] },
      { h: "Agree the status steps", steps: ["New: the ticket has arrived and nobody has started it.", "Preparing: a cook has accepted it. This stops two people starting the same dish.", "Ready: the pass marks it ready for service or collection.", "Served or collected: the floor or counter closes it."], tip: "Fewer status taps is better. Agree who taps what before the first service." },
      { h: "Stations and courses", p: ["If grill and cold-section prepare different items, decide which items appear at which station during setup. For full-service restaurants, group by course so mains aren't fired with starters."] },
      { h: "When a guest changes their mind", p: ["Changes should be made on the order, not shouted across the pass, so the ticket, the guest's status view and the bill stay consistent. Decide which roles may change an order once preparation has started."] },
      { h: "Printed KOTs", p: ["If your kitchen prefers paper, print-ready kitchen tickets are available from the browser. Automatic printing to physical kitchen printers isn't offered yet, and printer compatibility depends on the model and connection."] },
    ],
    limits: ["No automatic kitchen printing or printer dispatch is offered yet.", "Preparation times aren't predicted; timing on tickets reflects actual status changes."],
    related: [{ label: "Service operations", href: "/products/service-operations/#kitchen-display" }, { label: "Printing and hardware", href: "/products/printing-hardware/" }, { label: "Quick service", href: "/solutions/quick-service/" }],
  },
  {
    slug: "cafe-pickup",
    title: "Preparing a café pickup workflow",
    summary: "Set up order-ahead pickup so guests arrive when their order is ready and the counter isn't swamped at peak.",
    topic: "Ordering",
    minutes: 5,
    before: ["Pickup enabled for your outlet during configuration", "A clear pickup point guests can find", "Your realistic preparation time at peak"],
    sections: [
      { h: "Decide where pickup happens", p: ["Choose one pickup point and sign it. A shelf or end of the counter, away from the queue to order, keeps collectors and walk-in guests from blocking each other."] },
      { h: "Set expectations honestly", p: ["Tell guests your typical preparation time and stick to it. A realistic time builds more trust than an optimistic one that leaves people waiting at the counter."] },
      { h: "Use names, not numbers alone", steps: ["The pickup name from the order appears on the ticket.", "Label the cup or bag with that name when the order is marked ready.", "The guest's status view shows ready, so they come to the counter at the right moment.", "Hand over and mark collected, so the shelf view stays accurate."] },
      { h: "Plan for the morning peak", p: ["Look at which items slow you down: complicated drinks, items that need the oven. Consider marking the slowest items unavailable for pickup at peak, or simplifying their modifiers, rather than letting the queue grow."] },
    ],
    limits: ["Pickup slots, queuing rules and preparation-time estimates depend on configuration; confirm them during onboarding.", "Guest online payment isn't advertised as available."],
    related: [{ label: "Guest ordering", href: "/products/guest-ordering/#pickup" }, { label: "Cafés and bakeries", href: "/solutions/cafes-bakeries/" }, { label: "Takeaway and delivery", href: "/solutions/takeaway-delivery/" }],
  },
  {
    slug: "running-bills-vs-subscriptions",
    title: "Running bills vs your OderNow subscription",
    summary: "Two different kinds of billing: what your guests pay your business, and what your business pays OderNow.",
    topic: "Billing",
    minutes: 4,
    before: ["Nothing to set up. This is background reading for owners and managers"],
    sections: [
      { h: "Guest bills belong to your business", p: ["When guests order at a table, their items collect on a running bill for that table. At the end of service the running bill becomes a final bill, and your business settles it with the guest the way you already do. That money is your revenue; OderNow doesn't collect it."] },
      { h: "What a running bill shows", steps: ["Each item ordered for the table, with modifiers.", "Changes made by staff with the right role.", "A print-ready final bill when the table is ready to settle."], tip: "Check your tax invoices and statutory records with your accountant. Print-ready bills from the platform aren't a substitute for them." },
      { h: "Your subscription is separate", p: ["Your business pays OderNow for software, as an upfront payment for a term: 12, 24 or 36 months in the proposed plans. Optional services, such as menu digitisation, are quoted as separate lines. None of this is mixed into guest bills."] },
      { h: "Why it matters", p: ["Keeping the two apart keeps your records clean: guest bills show what your guests owe you, and your subscription receipts show what you paid for the platform. If you're unsure which is which, ask us and we'll walk you through both."] },
    ],
    limits: ["Split payments and day-close summaries are shown as illustrations only.", "Proposed subscription prices are under review and not yet active."],
    related: [{ label: "Billing", href: "/products/billing/" }, { label: "Pricing", href: "/pricing/" }, { label: "Getting started", href: "/getting-started/" }],
  },
  {
    slug: "additional-outlet",
    title: "Onboarding an additional outlet and its staff",
    summary: "Add a second location without mixing up its menu, tables or staff access, and keep one view for the owner.",
    topic: "Outlets",
    minutes: 7,
    before: ["An additional outlet agreed in your plan or quote", "The outlet's menu differences, tables and ordering modes", "A list of staff who will work there, and their roles"],
    sections: [
      { h: "Treat each outlet as its own place", p: ["Each outlet keeps its own tables, QR codes, configured ordering modes and, where needed, menu differences. Orders stay with the outlet where they're placed, so a ticket never arrives in the wrong kitchen."] },
      { h: "Set up the outlet", steps: ["Confirm the additional outlet in your plan or quote. Extra outlets are configured and quoted separately.", "Configure the outlet's name, ordering modes and opening details.", "Copy or adapt the menu; adjust prices or items that differ.", "Create tables and their QR codes for that outlet only.", "Run a test order as you did for your first outlet."] },
      { h: "Give staff the right access", p: ["Assign each person a role at the outlet where they work. Someone who covers both locations can be given access to both; someone who works at one sees only that one. Roles decide what a person can do, and the outlet scope decides where."], tip: "Review access when staff move between locations, and remove it when they leave." },
      { h: "Keep one view as the owner", p: ["Owners and managers with the right access can compare outlets side by side in reporting, while each outlet's team works only in its own space."] },
    ],
    limits: ["Additional outlets aren't included in Starter or Growth by default; they're configured and quoted.", "Data isn't shared between outlets beyond what owner reporting shows."],
    related: [{ label: "Multi-outlet management", href: "/products/multi-outlet/" }, { label: "Multi-outlet businesses", href: "/solutions/multi-outlet/" }, { label: "Reports and insights", href: "/products/insights/" }],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
