// Founder approval sheet. Every figure is derived from the review price engine, so the sheet
// always matches what /pricing/ and /checkout/ show. Public-facing items only: the internal
// salesperson offers, quotas and sales targets in the proposal are deliberately excluded.
import { formatINR, offerDiscount, plans, publicOffers, termPrice, terms } from "@/lib/commerce/engine";
import { addOns, matrix } from "@/content/commercial";

export interface Decision { id: string; item: string; proposal: string; note?: string }
export interface DecisionGroup { id: string; title: string; intro?: string; rows: Decision[] }

const cell = (label: string, i: number) => matrix.flatMap((g) => g.rows).find((r) => r.label === label)?.cells[i] ?? "";
const statusLabel: Record<string, string> = {
  launch: "Launch candidate",
  "launch-review": "Launch candidate, subject to economics",
  optional: "Optional after approval",
  "preview-only": "Keep disabled until viability review",
};
const cohort: Record<string, string> = { "founding-10": "Purchasers 1–10", "founding-40": "Purchasers 11–50", "founding-50": "Purchasers 51–100" };

const planRows: Decision[] = plans.map((p, i) => {
  const tp = termPrice(p.id, 12);
  const included = `${cell("Included outlets", i)} outlet · ${cell("Active staff, including the owner", i)} active staff · ${cell("Media storage", i)} media`;
  return tp
    ? { id: `plan-${p.id}`, item: `${p.name} price`, proposal: `${formatINR(tp.total)} for 12 months prepaid (≈ ${formatINR(tp.monthlyEquivalent)}/month equivalent)`, note: included }
    : { id: `plan-${p.id}`, item: `${p.name} price`, proposal: "Tailored quotation, no public price", note: `${included}; extra outlets quoted` };
});

const termRows: Decision[] = terms.map((t) => {
  const s = termPrice("starter", t.months)!;
  const g = termPrice("growth", t.months)!;
  return {
    id: `term-${t.months}`,
    item: `${t.months}-month term${t.incentive ? ` · ${Math.round(t.incentive * 100)}% saving` : ""}`,
    proposal: `Starter ${formatINR(s.total)} (≈ ${formatINR(s.monthlyEquivalent)}/mo) · Growth ${formatINR(g.total)} (≈ ${formatINR(g.monthlyEquivalent)}/mo)`,
    note: statusLabel[t.status],
  };
});

const offerRows: Decision[] = [
  ...publicOffers.map((o) => {
    const pay = (plan: "starter" | "growth") => {
      const disc = offerDiscount(o, plan, 12);
      return disc === null ? "n/a" : formatINR(termPrice(plan, 12)!.total - disc);
    };
    return {
      id: `offer-${o.id}`,
      item: `${o.title}`,
      proposal: `${Math.round(o.percent * 100)}% off 12-month software, max ${formatINR(o.capMinor)} · Starter pays ${pay("starter")}, Growth pays ${pay("growth")}`,
      note: `${cohort[o.id] ?? ""}; ${o.cohort === "open" ? "the open cohort in this preview" : "opens only after the previous cohort is full"}; needs a real, server-enforced cohort count`,
    };
  }),
  { id: "offer-festival", item: "Festival or season campaign", proposal: "5–10% off a new 12-month subscription, max ₹3,000, with genuine published dates and cap", note: "Future" },
  { id: "offer-setup", item: "Assisted setup benefit", proposal: "One defined onboarding session or stated menu-import support, instead of a price cut", note: "Subject to real team capacity" },
  { id: "offer-referral", item: "Referral buyer benefit", proposal: "5% off the first annual software term, max ₹2,000", note: "Hold until referral costs, eligibility and audit are reviewed" },
  { id: "offer-renewal", item: "Renewal or upgrade", proposal: "Separate eligible quote from verified subscription dates; no generic new-client code", note: "Hold for approved proration and renewal rules" },
];

const ruleRows: Decision[] = [
  { id: "rule-upfront", item: "Billing model", proposal: "Paid upfront for the whole term. The monthly figure is shown only as an equivalent; no monthly billing" },
  { id: "rule-tax", item: "Tax display", proposal: "All prices shown before applicable tax until tax treatment is approved" },
  { id: "rule-stacking", item: "Offer stacking", proposal: "One saving per order: either a 24/36-month term saving or one eligible 12-month offer, never both" },
  { id: "rule-addons", item: "Optional services", proposal: "Never preselected, never in the software total; shown as quoted lines in the same quote" },
  { id: "rule-activation", item: "Activation", proposal: "Subscription starts only after payment is verified (online or finance-checked bank transfer)" },
];

const addOnRows: Decision[] = addOns.map((a) => ({ id: `addon-${a.id}`, item: a.title, proposal: "Price after costs. No public rate proposed", note: a.text }));

const decisionRows: Decision[] = [
  ["tax-invoice", "Approved tax rates, invoice vs receipt and billing issuer"],
  ["collection", "Collection, activation, refund and dispute handling"],
  ["support", "Actual support capacity and staffed hours per plan"],
  ["services", "Service inclusions and delivery timeline"],
  ["outlets", "Additional outlet and optional service charges"],
  ["offer-budget", "Discount and offer cap budget"],
  ["legal-owner", "Owner for the legal and policy transition"],
  ["policies", "Merchant service agreement, subscription, renewal, cancellation and refund terms (professional review)"],
  ["provider", "Payment provider onboarding and controlled QA before public sale"],
].map(([id, item]) => ({ id: `decide-${id}`, item, proposal: "Founder / Finance decision needed before paid rollout" }));

export const groups: DecisionGroup[] = [
  { id: "plans", title: "Plans and 12-month prices", rows: planRows },
  { id: "terms", title: "Prepaid terms", intro: "Upfront totals and approximate monthly equivalents, from the review price book.", rows: termRows },
  { id: "offers", title: "Public offers", intro: "Proposals only. None is active; each needs explicit activation and real cohort counts.", rows: offerRows },
  { id: "rules", title: "Commercial rules", rows: ruleRows },
  { id: "addons", title: "Optional services", intro: "Shown as selectable extras; no rates until deliverables and costs are defined.", rows: addOnRows },
  { id: "decisions", title: "Decisions before paid rollout", rows: decisionRows },
];

export const allIds = groups.flatMap((g) => g.rows.map((r) => r.id));
