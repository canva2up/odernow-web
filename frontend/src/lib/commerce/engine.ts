// REVIEW DATA — proposed India price book (18 Dec 2026). Not approved, not a live entitlement.
// Amounts are INR minor units (paise). Central's server catalog is authoritative at integration.
// This module is pure (no imports) so it can be unit-tested with `node --test`.

export type PlanId = "starter" | "growth" | "enterprise";
export type Term = 12 | 24 | 36 | 48 | 60;
export type TermStatus = "launch" | "launch-review" | "optional" | "preview-only";

export const PRICE_BOOK_VERSION = "review-2026-12-18";
export const CURRENCY = "INR";

export const plans: { id: PlanId; name: string; base12: number | null }[] = [
  { id: "starter", name: "Starter", base12: 2398800 },
  { id: "growth", name: "Growth", base12: 4198800 },
  { id: "enterprise", name: "Enterprise", base12: null },
];

export const terms: { months: Term; incentive: number; status: TermStatus; label: string }[] = [
  { months: 12, incentive: 0, status: "launch", label: "Launch candidate" },
  { months: 24, incentive: 0.08, status: "launch-review", label: "Launch candidate, subject to economics" },
  { months: 36, incentive: 0.12, status: "optional", label: "Optional after approval" },
  { months: 48, incentive: 0.15, status: "preview-only", label: "Preview only, pending Finance review" },
  { months: 60, incentive: 0.18, status: "preview-only", label: "Preview only, pending Finance review" },
];

export const selectableTerm = (t: Term) => terms.find((x) => x.months === t)?.status !== "preview-only";
// The public build leaves held terms out instead of showing a disabled price menu.
export const visibleTerms = process.env.NEXT_PUBLIC_SITE_MODE === "public" ? terms.filter((t) => t.status !== "preview-only") : terms;

const toRupeeMinor = (minor: number) => Math.round(minor / 100) * 100;

export interface TermPrice {
  baseline: number; // same-term baseline (12-month price × term/12)
  termSaving: number;
  total: number; // upfront software total for the term, before any promotion
  monthlyEquivalent: number; // display only; upfront total governs
}

export function termPrice(plan: PlanId, months: Term): TermPrice | null {
  const p = plans.find((x) => x.id === plan);
  const t = terms.find((x) => x.months === months);
  if (!p || !t || p.base12 === null) return null;
  const baseline = (p.base12 * months) / 12;
  const total = toRupeeMinor(baseline * (1 - t.incentive));
  return { baseline, termSaving: baseline - total, total, monthlyEquivalent: toRupeeMinor(total / months) };
}

// ---------- Offers (synthetic, preview only) ----------
export type OfferResult =
  | { ok: true; offer: Offer; discount: number }
  | { ok: false; reason: "invalid" | "expired" | "redeemed" | "ineligible-term" | "ineligible-plan" | "quote-bound" | "not-open"; message: string };

export interface Offer {
  id: string;
  code: string; // fictional demo code
  title: string;
  percent: number;
  capMinor: number;
  terms: Term[];
  plans: PlanId[];
  state: "proposed" | "expired" | "redeemed";
  audience: "public" | "quote";
  quoteId?: string;
  fixedMinor?: number;
  // Founding cohorts are sequential: only the open cohort can be redeemed. In a real integration Central's
  // server decides which cohort is open from enforced counts; this client value is synthetic.
  cohort?: "open" | "later";
}

export const publicOffers: Offer[] = [
  { id: "founding-10", code: "FOUNDING10-DEMO", title: "Founding merchants · first 10", percent: 0.2, capMinor: 600000, terms: [12], plans: ["starter", "growth"], state: "proposed", audience: "public", cohort: "open" },
  { id: "founding-40", code: "FOUNDING40-DEMO", title: "Founding merchants · next 40", percent: 0.15, capMinor: 450000, terms: [12], plans: ["starter", "growth"], state: "proposed", audience: "public", cohort: "later" },
  { id: "founding-50", code: "FOUNDING50-DEMO", title: "Founding merchants · next 50", percent: 0.1, capMinor: 300000, terms: [12], plans: ["starter", "growth"], state: "proposed", audience: "public", cohort: "later" },
];

// Preview tools (demo failure codes, simulation switches) are left out of the public build. The check is
// written inline at each use, so the minifier can drop preview-only branches from the public bundle.
export const openCohort = publicOffers.find((o) => o.cohort === "open");

// Demo-only codes that exercise failure states. Never real codes.
const demoCodes: Offer[] = process.env.NEXT_PUBLIC_SITE_MODE === "public" ? [] : [
  { id: "expired", code: "EXPIRED-DEMO", title: "Expired demo campaign", percent: 0.1, capMinor: 300000, terms: [12], plans: ["starter", "growth"], state: "expired", audience: "public" },
  { id: "redeemed", code: "USED-DEMO", title: "Already redeemed demo code", percent: 0.1, capMinor: 300000, terms: [12], plans: ["starter", "growth"], state: "redeemed", audience: "public" },
  { id: "growth-only", code: "GROWTH-DEMO", title: "Growth-only demo offer", percent: 0.1, capMinor: 300000, terms: [12], plans: ["growth"], state: "proposed", audience: "public" },
  { id: "quote-offer", code: "QUOTE-DEMO", title: "Quote-bound offer (fictional)", percent: 0, fixedMinor: 150000, capMinor: 150000, terms: [12], plans: ["growth"], state: "proposed", audience: "quote", quoteId: "Q-DEMO-0001" },
];

// Discount an offer would give on a plan and term, ignoring cohort and state. Used for review displays.
export function offerDiscount(offer: Offer, plan: PlanId, months: Term): number | null {
  const tp = termPrice(plan, months);
  if (!tp) return null;
  return offer.fixedMinor ?? Math.min(toRupeeMinor(tp.total * offer.percent), offer.capMinor);
}

export function evaluateOffer(code: string, plan: PlanId, months: Term, quoteId?: string): OfferResult {
  const offer = [...publicOffers, ...demoCodes].find((o) => o.code === code.trim().toUpperCase());
  if (!offer) return { ok: false, reason: "invalid", message: "This code isn't recognised. Check it and try again." };
  if (offer.state === "expired") return { ok: false, reason: "expired", message: "This offer has expired." };
  if (offer.state === "redeemed") return { ok: false, reason: "redeemed", message: "This code has already been redeemed." };
  if (offer.cohort === "later") return { ok: false, reason: "not-open", message: `This founding cohort isn't open yet. It opens only after the previous cohort is full${openCohort ? `; the current offer is ${openCohort.title}` : ""}.` };
  if (offer.audience === "quote" && offer.quoteId !== quoteId) return { ok: false, reason: "quote-bound", message: "This offer belongs to a specific quote and can't be used here." };
  if (!offer.plans.includes(plan)) return { ok: false, reason: "ineligible-plan", message: `This offer isn't available for the ${plan} plan.` };
  if (!offer.terms.includes(months)) return { ok: false, reason: "ineligible-term", message: `This offer applies to 12-month terms only. Your ${months}-month term already includes its standard term saving, and offers don't stack.` };
  const discount = offerDiscount(offer, plan, months);
  if (discount === null) return { ok: false, reason: "invalid", message: "This plan is quoted individually." };
  return { ok: true, offer, discount };
}

// ---------- Quote ----------
export interface QuoteLine { label: string; amount: number | null; note?: string }
export interface Quote {
  lines: QuoteLine[];
  softwareTotal: number;
  promoDiscount: number;
  payable: number;
  monthlyEquivalent: number;
  serviceMonths: Term;
}

export function buildQuote(plan: PlanId, months: Term, applied: { discount: number; title: string } | null, addOns: string[]): Quote | null {
  const tp = termPrice(plan, months);
  if (!tp) return null;
  const lines: QuoteLine[] = [{ label: `${plan === "starter" ? "Starter" : "Growth"} software · ${months} months`, amount: tp.baseline }];
  if (tp.termSaving > 0) lines.push({ label: `Standard ${months}-month term saving`, amount: -tp.termSaving });
  const promoDiscount = applied && months === 12 ? applied.discount : 0;
  if (applied && promoDiscount > 0) lines.push({ label: applied.title, amount: -promoDiscount });
  addOns.forEach((a) => lines.push({ label: a, amount: null, note: "Quoted separately" }));
  const payable = tp.total - promoDiscount;
  return { lines, softwareTotal: tp.total, promoDiscount, payable, monthlyEquivalent: toRupeeMinor(payable / months), serviceMonths: months };
}

export const formatINR = (minor: number) => {
  const neg = minor < 0;
  const v = Math.abs(Math.round(minor / 100)).toLocaleString("en-IN");
  return `${neg ? "−" : ""}₹${v}`;
};
