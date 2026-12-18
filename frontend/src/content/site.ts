export const site = {
  name: "OderNow",
  domain: "odernow.io",
  tagline: "Hospitality, connected.",
  description:
    "A connected digital commerce and operations platform for hospitality businesses: guest ordering, restaurant operations and business management in one place.",
  // Preview builds stay out of search engines. Flip only with an approved publication config.
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://odernow.io",
};

// Integration data. null = owner approval pending; the UI shows a local demo instead of a link.
export const integrations = {
  merchantSignInUrl: null as string | null,
  staffSignInUrl: null as string | null,
  enquiryEndpoint: null as string | null,
  socialLinks: [] as { label: string; href: string }[],
};

export interface NavItem {
  label: string;
  href: string;
  desc: string;
  icon: IconName;
}

export type IconName =
  | "storefront" | "qr" | "bag" | "track" | "ops" | "table" | "kds" | "print"
  | "workspace" | "people" | "chart" | "outlets" | "cafe" | "bolt" | "cloud"
  | "hotel" | "fork" | "truck" | "shield" | "arrow" | "spark" | "card";

export const productGroups: { title: string; items: NavItem[] }[] = [
  {
    title: "Guest experience",
    items: [
      { label: "Digital storefront and menu", href: "/products/digital-storefronts/", desc: "Your brand, your menu, on every guest's phone.", icon: "storefront" },
      { label: "QR ordering", href: "/products/guest-ordering/#qr-ordering", desc: "Table-side ordering without an app download.", icon: "qr" },
      { label: "Direct ordering", href: "/products/guest-ordering/#pickup", desc: "Pickup and configured delivery from your own channel.", icon: "bag" },
      { label: "Order tracking", href: "/products/guest-ordering/#order-tracking", desc: "Guests see each order move from kitchen to table.", icon: "track" },
    ],
  },
  {
    title: "Hospitality operations",
    items: [
      { label: "Restaurant operations", href: "/products/service-operations/", desc: "Live orders across dine-in, pickup and rooms.", icon: "ops" },
      { label: "Table and staff workflows", href: "/products/service-operations/#table-and-staff", desc: "Staff-assisted ordering and running tables.", icon: "table" },
      { label: "Kitchen display", href: "/products/service-operations/#kitchen-display", desc: "Tickets that move with the kitchen.", icon: "kds" },
      { label: "Billing and printing", href: "/products/printing-hardware/", desc: "Bills, KOTs and print-ready documents.", icon: "print" },
    ],
  },
  {
    title: "Business management",
    items: [
      { label: "Merchant workspace", href: "/products/merchant-operations/", desc: "Menus, staff, QR codes and settings together.", icon: "workspace" },
      { label: "Customer relationships", href: "/products/merchant-operations/#customer-relationships", desc: "Know the guests who order with you directly.", icon: "people" },
      { label: "Reports and insights", href: "/products/insights/", desc: "Operational visibility, outlet by outlet.", icon: "chart" },
      { label: "Multi-outlet management", href: "/products/multi-outlet/", desc: "Scoped access and one view across locations.", icon: "outlets" },
    ],
  },
];

export const solutionLinks: NavItem[] = [
  { label: "Restaurants", href: "/solutions/restaurants/", desc: "Table ordering, kitchen coordination and billing.", icon: "fork" },
  { label: "Cafés and bakeries", href: "/solutions/cafes-bakeries/", desc: "Branded menus and quick pickup.", icon: "cafe" },
  { label: "Quick-service restaurants", href: "/solutions/quick-service/", desc: "Fast counters and food courts.", icon: "bolt" },
  { label: "Cloud kitchens", href: "/solutions/cloud-kitchens/", desc: "Direct ordering and fulfilment.", icon: "cloud" },
  { label: "Hotels and resorts", href: "/solutions/hotels/", desc: "Configured room-service ordering.", icon: "hotel" },
  { label: "Multi-outlet businesses", href: "/solutions/multi-outlet/", desc: "Scoped outlets, central visibility.", icon: "outlets" },
  { label: "Takeaway and delivery", href: "/solutions/takeaway-delivery/", desc: "Pickup and configured delivery.", icon: "truck" },
];

export const footerGroups: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Products",
    links: [
      { label: "Guest ordering", href: "/products/guest-ordering/" },
      { label: "Service operations", href: "/products/service-operations/" },
      { label: "Merchant operations", href: "/products/merchant-operations/" },
      { label: "Billing", href: "/products/billing/" },
      { label: "Reports and insights", href: "/products/insights/" },
      { label: "All products", href: "/products/" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Restaurants", href: "/solutions/restaurants/" },
      { label: "Cafés and bakeries", href: "/solutions/cafes-bakeries/" },
      { label: "Quick service", href: "/solutions/quick-service/" },
      { label: "Cloud kitchens", href: "/solutions/cloud-kitchens/" },
      { label: "Hotels and resorts", href: "/solutions/hotels/" },
      { label: "Multi-outlet", href: "/solutions/multi-outlet/" },
      { label: "Takeaway and delivery", href: "/solutions/takeaway-delivery/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Getting started", href: "/getting-started/" },
      { label: "How it works", href: "/how-it-works/" },
      { label: "Resources", href: "/resources/" },
      { label: "FAQ", href: "/faq/" },
      { label: "Support", href: "/support/" },
      { label: "Pricing", href: "/pricing/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Company", href: "/company/" },
      { label: "About", href: "/about/" },
      { label: "Trust", href: "/trust/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
];

// The six currently published policy documents (odernow.io/*.html remain authoritative).
// Preview routes show a reference copy for review only. "held" pages have no approved content.
export const legalPages: { slug: string; label: string; publicUrl: string | null; footer: boolean }[] = [
  { slug: "privacy", label: "Privacy notice", publicUrl: "https://odernow.io/privacy.html", footer: true },
  { slug: "terms", label: "Terms of use", publicUrl: "https://odernow.io/terms.html", footer: true },
  { slug: "cookies", label: "Cookies and tracking", publicUrl: "https://odernow.io/cookies.html", footer: true },
  { slug: "contact", label: "Operator and grievances", publicUrl: "https://odernow.io/contact.html", footer: true },
  { slug: "cancellations-refunds", label: "Cancellations and refunds", publicUrl: "https://odernow.io/cancellations-refunds.html", footer: true },
  { slug: "delivery", label: "Delivery and fulfilment", publicUrl: "https://odernow.io/delivery.html", footer: true },
];

export const marqueeWords = [
  "Restaurants", "Cafés", "Bakeries", "Quick service", "Cloud kitchens",
  "Food courts", "Hotels and resorts", "Restaurant groups", "Multi-outlet operators",
];
