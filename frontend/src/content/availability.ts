// Private capability status registry. Engineering updates this before publication.
// publicClaim defaults to false: the site never states live availability unless approved.
export type CapabilityStatus =
  | "illustrative"
  | "local-verified"
  | "approved"
  | "restricted"
  | "planned"
  | "unknown";

export interface Capability {
  status: CapabilityStatus;
  publicClaim: boolean;
  note?: string;
}

export const availability: Record<string, Capability> = {
  storefront: { status: "local-verified", publicClaim: false },
  digitalMenu: { status: "local-verified", publicClaim: false },
  qrOrdering: { status: "local-verified", publicClaim: false },
  dineIn: { status: "local-verified", publicClaim: false },
  pickup: { status: "local-verified", publicClaim: false },
  delivery: { status: "restricted", publicClaim: false, note: "Where configured. No courier integration is offered." },
  roomService: { status: "restricted", publicClaim: false, note: "Where configured. Not a hotel PMS." },
  orderTracking: { status: "local-verified", publicClaim: false },
  liveOrders: { status: "local-verified", publicClaim: false },
  kds: { status: "local-verified", publicClaim: false },
  staffOrdering: { status: "local-verified", publicClaim: false },
  tables: { status: "local-verified", publicClaim: false },
  runningBills: { status: "local-verified", publicClaim: false },
  splitPayments: { status: "illustrative", publicClaim: false },
  dayClose: { status: "illustrative", publicClaim: false, note: "Previews are not posted or statutory records." },
  workspace: { status: "local-verified", publicClaim: false },
  menuManagement: { status: "local-verified", publicClaim: false },
  crm: { status: "local-verified", publicClaim: false },
  roles: { status: "local-verified", publicClaim: false },
  outlets: { status: "local-verified", publicClaim: false },
  coupons: { status: "illustrative", publicClaim: false },
  qrManagement: { status: "local-verified", publicClaim: false },
  reports: { status: "local-verified", publicClaim: false },
  subscriptions: { status: "restricted", publicClaim: false, note: "Live payment activation is not approved." },
  paymentGateway: { status: "restricted", publicClaim: false, note: "No active gateway is advertised." },
  browserPrinting: { status: "local-verified", publicClaim: false, note: "Software and PDF verification only." },
  thermalFormats: { status: "local-verified", publicClaim: false, note: "Not physical printer acceptance." },
  autoKitchenPrinting: { status: "planned", publicClaim: false },
  hardwareAdapters: { status: "planned", publicClaim: false },
  cloudToLocalPrinting: { status: "planned", publicClaim: false },
  publicSignup: { status: "restricted", publicClaim: false, note: "Self-service checkout exists only as a private, simulated preview." },
  forecasting: { status: "unknown", publicClaim: false },
  internationalMarkets: { status: "planned", publicClaim: false, note: "India is the initial market." },
};

export type CapabilityKey = keyof typeof availability;

const publicLabel: Record<CapabilityStatus, string> = {
  "illustrative": "Illustrative",
  "local-verified": "Confirmed in consultation",
  "approved": "Available",
  "restricted": "Where configured",
  "planned": "Planned direction",
  "unknown": "Under review",
};

export function statusLabel(key: CapabilityKey): string {
  const c = availability[key];
  if (!c) return publicLabel.unknown;
  if (c.status === "approved") return c.publicClaim ? publicLabel.approved : publicLabel["local-verified"];
  return publicLabel[c.status] ?? publicLabel.unknown;
}

export function statusTone(key: CapabilityKey): "ok" | "warn" | "plan" | "muted" {
  const s = availability[key]?.status;
  if (availability[key]?.publicClaim && s === "approved") return "ok";
  if (s === "planned") return "plan";
  if (s === "restricted") return "warn";
  return "muted";
}
