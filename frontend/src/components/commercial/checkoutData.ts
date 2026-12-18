// SYNTHETIC checkout fixtures and types. Preview only: nothing is sent, stored or charged.
import type { PlanId, Term } from "@/lib/commerce/engine";

export const STEPS = ["Plan", "Account", "Business", "Services", "Offer", "Review", "Payment", "Activation"] as const;

export interface AssistedQuote { id: string; version: number; plan: PlanId; months: Term; offerCode: string; addOns: string[]; preparedBy: string; validUntil: string; expired: boolean }

// Recipient-bound quotes a buyer would open from a secure link. Fictional.
export const demoQuotes: Record<string, AssistedQuote> = {
  "Q-DEMO-0001": { id: "Q-DEMO-0001", version: 2, plan: "growth", months: 12, offerCode: "QUOTE-DEMO", addOns: ["Menu digitisation"], preparedBy: "OderNow sales team (fictional)", validUntil: "25 Dec 2026", expired: false },
  "Q-DEMO-EXPIRED": { id: "Q-DEMO-EXPIRED", version: 1, plan: "starter", months: 24, offerCode: "", addOns: [], preparedBy: "OderNow sales team (fictional)", validUntil: "10 Dec 2026", expired: true },
};

export type OnlineState = "idle" | "creating" | "awaiting" | "verifying" | "verified" | "cancelled" | "failed" | "ambiguous";
export type ManualState = "idle" | "reported" | "review" | "verified" | "declined" | "mismatch" | "partial";

export interface CheckoutData {
  plan: PlanId; months: Term;
  account: { name: string; email: string; phone: string; codeSent: boolean; code: string; verified: boolean };
  business: { name: string; type: string; city: string; state: string; billingName: string; gstin: string };
  addOns: string[];
  offer: { code: string; status: "idle" | "loading" | "applied" | "error"; message: string; discount: number; title: string };
  offerDraft: string; // what the buyer has typed in the offer code field, kept with saved progress
  agree: { msa: boolean; sub: boolean; privacy: boolean; marketing: boolean };
  method: "online" | "manual";
  online: OnlineState; manual: ManualState; reference: string;
  orderRef: string; // fictional order reference, created when the buyer reaches payment
}

export const initialData = (plan: PlanId, months: Term): CheckoutData => ({
  plan, months,
  account: { name: "", email: "", phone: "", codeSent: false, code: "", verified: false },
  business: { name: "", type: "", city: "", state: "", billingName: "", gstin: "" },
  addOns: [],
  offer: { code: "", status: "idle", message: "", discount: 0, title: "" },
  offerDraft: "",
  agree: { msa: false, sub: false, privacy: false, marketing: false },
  method: "online", online: "idle", manual: "idle", reference: "", orderRef: "",
});

// Fictional order reference, e.g. ODN-DEMO-7K3Q. Unambiguous characters only.
export const newOrderRef = () => {
  const a = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  return "ODN-DEMO-" + Array.from({ length: 4 }, () => a[Math.floor(Math.random() * a.length)]).join("");
};

// Progress is kept in this browser tab only (sessionStorage), so a buyer can open an agreement and come back.
// It is never sent anywhere and is cleared when the tab closes or the buyer starts over.
export const SAVE_KEY = "odn-checkout-preview-v1";
export interface SavedCheckout { search: string; d: CheckoutData; step: number; done: number; version: number; expired: boolean }

// In-flight simulated states can't resume after a page change; settle them into a safe, honest state.
export const settle = (d: CheckoutData): CheckoutData => ({
  ...d,
  offer: d.offer.status === "loading" ? { ...d.offer, status: "idle", message: "" } : d.offer,
  online: d.online === "creating" ? "idle" : d.online === "verifying" || d.online === "awaiting" ? "ambiguous" : d.online,
});

export function readSaved(search: string): SavedCheckout | null {
  try {
    const s = JSON.parse(sessionStorage.getItem(SAVE_KEY) ?? "null") as SavedCheckout | null;
    return s && s.search === search && s.d?.account ? { ...s, d: settle({ ...initialData(s.d.plan, s.d.months), ...s.d }) } : null;
  } catch {
    return null;
  }
}

export const syntheticAccount = { name: "Asha Rao", email: "asha@example.test", phone: "9000000000", codeSent: true, code: "000000", verified: true };
export const syntheticBusiness = { name: "Saffron & Salt (fictional)", type: "Restaurant", city: "Pune", state: "Maharashtra", billingName: "Saffron & Salt Hospitality (fictional)", gstin: "" };
