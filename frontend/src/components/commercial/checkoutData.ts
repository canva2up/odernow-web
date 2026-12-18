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
  agree: { msa: boolean; sub: boolean; privacy: boolean; marketing: boolean };
  method: "online" | "manual";
  online: OnlineState; manual: ManualState; reference: string;
}

export const initialData = (plan: PlanId, months: Term): CheckoutData => ({
  plan, months,
  account: { name: "", email: "", phone: "", codeSent: false, code: "", verified: false },
  business: { name: "", type: "", city: "", state: "", billingName: "", gstin: "" },
  addOns: [],
  offer: { code: "", status: "idle", message: "", discount: 0, title: "" },
  agree: { msa: false, sub: false, privacy: false, marketing: false },
  method: "online", online: "idle", manual: "idle", reference: "",
});

export const syntheticAccount = { name: "Asha Rao", email: "asha@example.test", phone: "9000000000", codeSent: true, code: "000000", verified: true };
export const syntheticBusiness = { name: "Saffron & Salt (fictional)", type: "Restaurant", city: "Pune", state: "Maharashtra", billingName: "Saffron & Salt Hospitality (fictional)", gstin: "" };
