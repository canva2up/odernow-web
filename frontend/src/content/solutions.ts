import type { DemoKey } from "./products";

export interface Solution {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  layout: "overlay" | "split" | "stacked";
  demo: DemoKey;
  story: { time: string; title: string; text: string }[];
  benefits: { title: string; text: string }[];
  products: string[];
  example: { name: string; kind: string; line: string };
  note: string;
}

export const solutions: Solution[] = [
  {
    slug: "restaurants",
    name: "Restaurants",
    eyebrow: "For restaurants",
    title: "From the first order to the last table, service stays in step.",
    intro: "Table ordering, kitchen coordination, staff service and billing connected for full-service and casual restaurants.",
    image: "/assets/images/service.webp",
    imageAlt: "A waiter serving dishes at a candlelit table",
    layout: "overlay",
    demo: "kds",
    story: [
      { time: "19:02", title: "Table 7 orders by QR", text: "Two starters and a shared main, with a no-onion note." },
      { time: "19:03", title: "The kitchen receives", text: "The ticket appears on the kitchen display, grouped by course." },
      { time: "19:18", title: "Ready for service", text: "The pass marks it ready; the floor team serves." },
      { time: "20:40", title: "The bill closes", text: "The running bill becomes a final bill for settlement." },
    ],
    benefits: [
      { title: "Fewer trips to the table", text: "Guests order when they are ready, staff focus on hospitality." },
      { title: "A kitchen that sees everything", text: "Tickets arrive structured, with notes intact." },
      { title: "Bills that stay accurate", text: "Running bills follow the table through service." },
    ],
    products: ["guest-ordering", "service-operations", "billing"],
    example: { name: "Saffron & Salt", kind: "Fictional restaurant", line: "Coastal plates, open kitchen, 18 tables." },
    note: "OderNow is not presented as a complete POS replacement.",
  },
  {
    slug: "cafes-bakeries",
    name: "Cafés and bakeries",
    eyebrow: "For cafés and bakeries",
    title: "Your morning bake, beautifully on every phone.",
    intro: "Branded menus, quick pickup and a guest experience that feels like your counter.",
    image: "/assets/images/cafe.webp",
    imageAlt: "A barista handing over a takeaway coffee at a bakery counter",
    layout: "split",
    demo: "brands",
    story: [
      { time: "07:30", title: "Today's bake goes live", text: "Croissants and sourdough marked available on the menu." },
      { time: "08:05", title: "A regular orders ahead", text: "Oat flat white and a almond croissant, for pickup." },
      { time: "08:12", title: "Ready at the counter", text: "The order is marked ready for collection." },
      { time: "15:00", title: "Sold out, updated", text: "Items are marked unavailable as the day goes on." },
    ],
    benefits: [
      { title: "A menu that looks like you", text: "Your photography and colours lead." },
      { title: "Pickup without the queue", text: "Order ahead, collect when ready." },
      { title: "Availability that is current", text: "Mark items sold out in moments." },
    ],
    products: ["digital-storefronts", "guest-ordering", "merchant-operations"],
    example: { name: "Morning Crumb", kind: "Fictional bakery café", line: "Sourdough, laminated pastry and filter coffee." },
    note: "Storefront publication follows readiness review.",
  },
  {
    slug: "quick-service",
    name: "Quick-service restaurants",
    eyebrow: "For QSR and food courts",
    title: "Fast counters, clear ready states, steady lines.",
    intro: "QR and counter ordering, kitchen display and clear ready signals for high-volume service.",
    image: "/assets/images/qsr.webp",
    imageAlt: "A food court counter passing a tray to a guest",
    layout: "stacked",
    demo: "kds",
    story: [
      { time: "13:01", title: "Orders arrive together", text: "Counter and QR orders join one queue." },
      { time: "13:02", title: "Stations prepare", text: "Tickets split by station on the kitchen display." },
      { time: "13:06", title: "Ready is visible", text: "Guests and staff see the ready state." },
      { time: "13:07", title: "Next order", text: "The line keeps moving." },
    ],
    benefits: [
      { title: "One queue", text: "QR and counter orders together." },
      { title: "Station clarity", text: "Each station sees its part." },
      { title: "Ready signals", text: "Fewer people asking 'is it ready?'" },
    ],
    products: ["guest-ordering", "service-operations", "multi-outlet"],
    example: { name: "Tiffin Line", kind: "Fictional food court counter", line: "South Indian breakfast, all day." },
    note: "Hardware such as display screens is reviewed during onboarding.",
  },
  {
    slug: "cloud-kitchens",
    name: "Cloud kitchens",
    eyebrow: "For cloud kitchens",
    title: "Direct ordering for kitchens without a dining room.",
    intro: "Direct ordering, pickup or configured delivery coordination and fulfilment for delivery-first brands.",
    image: "/assets/images/cloudkitchen.webp",
    imageAlt: "A cook sealing kraft takeaway bags at a packing station",
    layout: "split",
    demo: "outlets",
    story: [
      { time: "20:10", title: "A direct order arrives", text: "From your own storefront, not a marketplace." },
      { time: "20:11", title: "Kitchen prepares", text: "The KDS shows the ticket for the right brand." },
      { time: "20:26", title: "Packed and ready", text: "Marked ready for pickup or your delivery team." },
      { time: "20:27", title: "Guest is informed", text: "Order tracking shows the change." },
    ],
    benefits: [
      { title: "Your own channel", text: "Build direct relationships with guests." },
      { title: "Several brands, one kitchen", text: "Separate storefronts, shared operations." },
      { title: "Fulfilment clarity", text: "Ready states for packing and handover." },
    ],
    products: ["digital-storefronts", "guest-ordering", "service-operations"],
    example: { name: "Tandoor Lane", kind: "Fictional cloud kitchen brand", line: "Charcoal grills and biryani, delivery-first." },
    note: "OderNow does not provide an active courier integration.",
  },
  {
    slug: "hotels",
    name: "Hotels and resorts",
    eyebrow: "For hotels and resorts",
    title: "Room service that feels as considered as the room.",
    intro: "Room-linked ordering and configured hospitality workflows for hotels and resorts, alongside your restaurant service.",
    image: "/assets/images/hotel.webp",
    imageAlt: "A room-service breakfast tray on a linen bed in morning light",
    layout: "overlay",
    demo: "phone",
    story: [
      { time: "07:45", title: "Room 304 scans the in-room QR", text: "The in-room menu opens on the guest's phone." },
      { time: "07:46", title: "The kitchen receives", text: "The order arrives labelled with the room." },
      { time: "08:10", title: "Delivered to the room", text: "Staff mark the order served." },
      { time: "11:00", title: "Kept against the room", text: "The bill follows the configured room workflow." },
    ],
    benefits: [
      { title: "No calls to the front desk", text: "Guests order from their phone." },
      { title: "Room context for the kitchen", text: "Every ticket knows where it is going." },
      { title: "One platform for outlets", text: "Restaurant and room service together." },
    ],
    products: ["guest-ordering", "service-operations", "printing-hardware"],
    example: { name: "Hotel Aranya", kind: "Fictional resort", line: "Forty rooms, one restaurant, a garden café." },
    note: "OderNow is not a hotel property management system (PMS).",
  },
  {
    slug: "multi-outlet",
    name: "Multi-outlet businesses",
    eyebrow: "For multi-outlet operators",
    title: "Scale without losing sight of a single outlet.",
    intro: "Scoped outlet operations, staff access and centralised visibility for growing groups.",
    image: "/assets/images/owner.webp",
    imageAlt: "An owner reviewing her business on a laptop",
    layout: "stacked",
    demo: "outlets",
    story: [
      { time: "09:00", title: "Each outlet opens", text: "Staff sign in and see only their outlet." },
      { time: "12:30", title: "Menus differ by location", text: "A lunch special runs in one outlet only." },
      { time: "18:00", title: "The owner checks in", text: "Each outlet's service at a glance." },
      { time: "23:30", title: "The day closes", text: "Outlet-level reports for review." },
    ],
    benefits: [
      { title: "Scoped access", text: "The right people, the right outlets." },
      { title: "Local flexibility", text: "Outlet-specific menus and setups." },
      { title: "Central visibility", text: "One view across the business." },
    ],
    products: ["multi-outlet", "merchant-operations", "insights"],
    example: { name: "Saffron & Salt Group", kind: "Fictional group", line: "Three outlets across one city." },
    note: "Outlet requirements are confirmed during consultation.",
  },
  {
    slug: "takeaway-delivery",
    name: "Takeaway and delivery",
    eyebrow: "For takeaway-focused businesses",
    title: "Orders out the door, on time and as ordered.",
    intro: "Pickup, configured delivery and order fulfilment for businesses where most guests never sit down.",
    image: "/assets/images/cloudkitchen.webp",
    imageAlt: "A packing station with sealed takeaway bags",
    layout: "overlay",
    demo: "phone",
    story: [
      { time: "18:40", title: "Pickup order placed", text: "The guest chooses a pickup time." },
      { time: "18:41", title: "Prepared in sequence", text: "The kitchen sees what is due next." },
      { time: "18:58", title: "Ready for handover", text: "Marked ready for pickup or your own rider." },
      { time: "19:00", title: "Collected", text: "The order is completed." },
    ],
    benefits: [
      { title: "Pickup that works", text: "Clear ready states at the counter." },
      { title: "Your delivery, configured", text: "Use your own delivery operation." },
      { title: "Fulfilment focus", text: "Orders sequenced for handover." },
    ],
    products: ["guest-ordering", "service-operations", "digital-storefronts"],
    example: { name: "Wok & Roll Co.", kind: "Fictional takeaway", line: "Noodles to go, 11am to midnight." },
    note: "OderNow does not promise an active courier integration.",
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
