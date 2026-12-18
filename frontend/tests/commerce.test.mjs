import { test } from "node:test";
import assert from "node:assert/strict";
import { availability, statusLabel, statusTone } from "../src/content/availability.ts";
import { termPrice, evaluateOffer, buildQuote, selectableTerm } from "../src/lib/commerce/engine.ts";

const rupees = (minor) => minor / 100;

test("approved without publicClaim never reads as Available", () => {
  availability.__t1 = { status: "approved", publicClaim: false };
  assert.notEqual(statusLabel("__t1"), "Available");
  assert.equal(statusLabel("__t1"), "Confirmed in consultation");
  assert.equal(statusTone("__t1"), "muted");
  availability.__t2 = { status: "approved", publicClaim: true };
  assert.equal(statusLabel("__t2"), "Available");
  availability.__t3 = { status: "local-verified", publicClaim: true };
  assert.notEqual(statusLabel("__t3"), "Available");
  availability.__t4 = { status: "bogus", publicClaim: true };
  assert.equal(statusLabel("__t4"), "Under review");
  assert.equal(statusLabel("missing-key"), "Under review");
  for (const k of ["__t1", "__t2", "__t3", "__t4"]) delete availability[k];
});

test("no registered capability is publicly claimed by default", () => {
  for (const [k, c] of Object.entries(availability)) assert.equal(c.publicClaim, false, k);
});

test("term totals match the proposal table", () => {
  const expected = {
    starter: { 12: [23988, 1999], 24: [44138, 1839], 36: [63328, 1759], 48: [81559, 1699], 60: [98351, 1639] },
    growth: { 12: [41988, 3499], 24: [77258, 3219], 36: [110848, 3079], 48: [142759, 2974], 60: [172151, 2869] },
  };
  for (const [plan, rows] of Object.entries(expected))
    for (const [m, [total, monthly]] of Object.entries(rows)) {
      const tp = termPrice(plan, Number(m));
      assert.equal(rupees(tp.total), total, `${plan} ${m} total`);
      assert.equal(rupees(tp.monthlyEquivalent), monthly, `${plan} ${m} monthly`);
      assert.equal(tp.baseline - tp.termSaving, tp.total);
    }
  assert.equal(termPrice("enterprise", 12), null);
});

test("48/60 month terms are preview-only", () => {
  assert.equal(selectableTerm(12), true);
  assert.equal(selectableTerm(24), true);
  assert.equal(selectableTerm(48), false);
  assert.equal(selectableTerm(60), false);
});

test("founding offers honour percentage and cap", () => {
  const cases = [["FOUNDING10-DEMO", "starter", 19190], ["FOUNDING10-DEMO", "growth", 35988], ["FOUNDING40-DEMO", "starter", 20390], ["FOUNDING40-DEMO", "growth", 37488], ["FOUNDING50-DEMO", "starter", 21589], ["FOUNDING50-DEMO", "growth", 38988]];
  for (const [code, plan, payable] of cases) {
    const r = evaluateOffer(code, plan, 12);
    assert.equal(r.ok, true);
    const q = buildQuote(plan, 12, { discount: r.discount, title: r.offer.title }, []);
    assert.equal(rupees(q.payable), payable, `${code} ${plan}`);
  }
});

test("offer failure states and no stacking with term savings", () => {
  assert.equal(evaluateOffer("NOPE", "starter", 12).reason, "invalid");
  assert.equal(evaluateOffer("expired-demo", "starter", 12).reason, "expired");
  assert.equal(evaluateOffer("USED-DEMO", "growth", 12).reason, "redeemed");
  assert.equal(evaluateOffer("GROWTH-DEMO", "starter", 12).reason, "ineligible-plan");
  assert.equal(evaluateOffer("FOUNDING10-DEMO", "starter", 24).reason, "ineligible-term");
  assert.equal(evaluateOffer("QUOTE-DEMO", "growth", 12).reason, "quote-bound");
  assert.equal(evaluateOffer("QUOTE-DEMO", "growth", 12, "Q-DEMO-0001").ok, true);
  const q = buildQuote("starter", 24, { discount: 479800, title: "x" }, []);
  assert.equal(q.promoDiscount, 0);
  assert.equal(rupees(q.payable), 44138);
});

test("add-ons are never priced into the payable total", () => {
  const q = buildQuote("growth", 12, null, ["Menu digitisation"]);
  assert.equal(rupees(q.payable), 41988);
  assert.equal(q.lines.at(-1).amount, null);
});
