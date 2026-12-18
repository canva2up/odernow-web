"use client";
import { useState } from "react";
import Link from "next/link";
import { addOns } from "@/content/commercial";
import { evaluateOffer, formatINR, openCohort, publicOffers, selectableTerm, termPrice, visibleTerms as terms, type PlanId, type Term } from "@/lib/commerce/engine";
import { syntheticAccount, syntheticBusiness, type AssistedQuote, type CheckoutData } from "./checkoutData";

type Set = (fn: (d: CheckoutData) => CheckoutData) => void;
// Plan or term changed: recheck an applied offer against the new selection instead of dropping it.
const recheck = (x: CheckoutData, plan: PlanId, months: Term, quoteId?: string): CheckoutData => {
  if (x.offer.status !== "applied") return { ...x, plan, months };
  const r = evaluateOffer(x.offer.code, plan, months, quoteId);
  return { ...x, plan, months, offer: r.ok ? { ...x.offer, discount: r.discount, title: r.offer.title, message: "Offer rechecked for your new selection." } : { ...x.offer, status: "idle", discount: 0, message: `Offer removed: ${r.message}` } };
};

interface StepProps { d: CheckoutData; set: Set; errors: Record<string, string>; quote: AssistedQuote | null }

const Field = ({ id, label, value, onChange, error, type = "text", hint, autoComplete }: { id: string; label: string; value: string; onChange: (v: string) => void; error?: string; type?: string; hint?: string; autoComplete?: string }) => (
  <div className="field" data-invalid={!!error}>
    <label htmlFor={id}>{label}</label>
    <input id={id} type={type} value={value} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined} data-testid={`co-${id}`} />
    {hint && !error && <span id={`${id}-hint`} className="fine" style={{ marginTop: 0 }}>{hint}</span>}
    {error && <span id={`${id}-err`} className="field-error">{error}</span>}
  </div>
);

export function PlanStep({ d, set, quote }: StepProps) {
  const locked = !!quote && !quote.expired;
  return (
    <div className="co-stack">
      {locked && <p className="notice">Plan and term are set by your quote {quote.id} (version {quote.version}).</p>}
      <fieldset className="co-options" disabled={locked}>
        <legend>Plan</legend>
        {(["starter", "growth"] as PlanId[]).map((p) => (
          <label key={p} className="co-option" data-checked={d.plan === p}>
            <input type="radio" name="plan" checked={d.plan === p} onChange={() => set((x) => recheck(x, p, x.months, quote?.id))} data-testid={`co-plan-${p}`} />
            <span><b>{p === "starter" ? "Starter" : "Growth"}</b><small>{formatINR(termPrice(p, d.months)!.total)} for {d.months} months</small></span>
          </label>
        ))}
        <p className="fine">Enterprise is quoted individually. <Link className="link-btn" href="/contact/">Talk to sales</Link></p>
      </fieldset>
      <fieldset className="co-options" disabled={locked}>
        <legend>Service term</legend>
        {terms.map((t) => {
          const ok = selectableTerm(t.months);
          const tp = termPrice(d.plan, t.months)!;
          return (
            <label key={t.months} className="co-option" data-checked={d.months === t.months} data-disabled={!ok}>
              <input type="radio" name="term" disabled={!ok} checked={d.months === t.months} onChange={() => set((x) => recheck(x, x.plan, t.months as Term, quote?.id))} data-testid={`co-term-${t.months}`} />
              <span><b>{t.months} months</b><small>{ok ? `${formatINR(tp.total)} upfront · ≈ ${formatINR(tp.monthlyEquivalent)}/month${t.incentive ? ` · ${Math.round(t.incentive * 100)}% term saving` : ""}` : "Preview only, pending Finance review"}</small></span>
            </label>
          );
        })}
      </fieldset>
      <p className="fine">Every plan includes one outlet. Additional outlets are optional services, quoted separately.</p>
    </div>
  );
}

export function AccountStep({ d, set, errors }: StepProps) {
  const a = d.account;
  const up = (k: keyof CheckoutData["account"]) => (v: string) => set((x) => ({ ...x, account: { ...x.account, [k]: v } }));
  return (
    <div className="co-stack">
      <p className="notice">Simulated. At launch this step hands off to the existing OderNow account sign-up and verification. Nothing is created or sent here, and you set your own password there, never on this page.</p>
      <div className="form-grid">
        <Field id="acc-name" label="Your name" value={a.name} onChange={up("name")} error={errors["acc-name"]} autoComplete="name" />
        <Field id="acc-email" label="Work email" type="email" value={a.email} onChange={up("email")} error={errors["acc-email"]} autoComplete="email" />
        <Field id="acc-phone" label="Mobile number" type="tel" value={a.phone} onChange={up("phone")} error={errors["acc-phone"]} hint="10 digits" autoComplete="tel" />
      </div>
      {!a.verified ? (
        <div className="co-row">
          <button type="button" className="btn btn-outline" onClick={() => set((x) => ({ ...x, account: { ...x.account, codeSent: true } }))} data-testid="co-send-code">{a.codeSent ? "Resend demo code" : "Send verification code (simulated)"}</button>
          {a.codeSent && (
            <>
              <Field id="acc-code" label="Demo code (use 000000)" value={a.code} onChange={up("code")} error={errors["acc-code"]} />
              <button type="button" className="btn btn-primary" onClick={() => set((x) => ({ ...x, account: { ...x.account, verified: x.account.code === "000000" } }))} data-testid="co-verify">Verify</button>
            </>
          )}
        </div>
      ) : (
        <p className="co-ok" role="status" data-testid="co-verified">Email verified (simulated).</p>
      )}
      {errors["acc-verify"] && <p className="field-error" role="alert">{errors["acc-verify"]}</p>}
      <button type="button" className="link-btn" onClick={() => set((x) => ({ ...x, account: { ...syntheticAccount } }))} data-testid="co-fill-account">Fill with fictional details</button>
    </div>
  );
}

export function BusinessStep({ d, set, errors }: StepProps) {
  const b = d.business;
  const up = (k: keyof CheckoutData["business"]) => (v: string) => set((x) => ({ ...x, business: { ...x.business, [k]: v } }));
  return (
    <div className="co-stack">
      <div className="form-grid">
        <Field id="biz-name" label="Business name" value={b.name} onChange={up("name")} error={errors["biz-name"]} autoComplete="organization" />
        <div className="field" data-invalid={!!errors["biz-type"]}>
          <label htmlFor="biz-type">Business type</label>
          <select id="biz-type" value={b.type} onChange={(e) => up("type")(e.target.value)} aria-invalid={!!errors["biz-type"]} data-testid="co-biz-type">
            <option value="">Choose one</option>
            {["Restaurant", "Café or bakery", "Quick service", "Cloud kitchen", "Hotel or resort", "Other"].map((o) => <option key={o}>{o}</option>)}
          </select>
          {errors["biz-type"] && <span className="field-error">{errors["biz-type"]}</span>}
        </div>
        <Field id="biz-city" label="City" value={b.city} onChange={up("city")} error={errors["biz-city"]} autoComplete="address-level2" />
        <Field id="biz-state" label="State" value={b.state} onChange={up("state")} error={errors["biz-state"]} autoComplete="address-level1" />
        <Field id="biz-billing" label="Billing name" value={b.billingName} onChange={up("billingName")} error={errors["biz-billing"]} />
        <Field id="biz-gstin" label="GSTIN (optional)" value={b.gstin} onChange={up("gstin")} error={errors["biz-gstin"]} hint="15 characters. Tax treatment is confirmed before launch." />
      </div>
      <button type="button" className="link-btn" onClick={() => set((x) => ({ ...x, business: { ...syntheticBusiness } }))} data-testid="co-fill-business">Fill with fictional details</button>
    </div>
  );
}

export function ServicesStep({ d, set }: StepProps) {
  return (
    <div className="co-stack">
      <p className="muted">Optional, never preselected. Selected services are listed in your quote and priced separately from software. They aren&apos;t added to the amount you pay now.</p>
      <div className="co-addons">
        {addOns.map((a) => {
          const on = d.addOns.includes(a.title);
          return (
            <label key={a.id} className="co-option" data-checked={on}>
              <input type="checkbox" checked={on} onChange={() => set((x) => ({ ...x, addOns: on ? x.addOns.filter((t) => t !== a.title) : [...x.addOns, a.title] }))} data-testid={`co-addon-${a.id}`} />
              <span><b>{a.title}</b><small>{a.text}</small></span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export function OfferStep({ d, set, quote }: StepProps) {
  const [netFail, setNetFail] = useState(false);
  const o = d.offer;
  const apply = (code: string) => {
    if (o.status === "loading") return;
    set((x) => ({ ...x, offer: { ...x.offer, code, status: "loading", message: "" } }));
    setTimeout(() => {
      if (netFail) { set((x) => ({ ...x, offer: { ...x.offer, status: "error", message: "We couldn't check this code. Check your connection and try again." } })); return; }
      const r = evaluateOffer(code, d.plan, d.months, quote?.id);
      set((x) => ({ ...x, offer: r.ok ? { code, status: "applied", message: "", discount: r.discount, title: r.offer.title } : { code, status: "error", message: r.message, discount: 0, title: "" } }));
    }, 700);
  };
  const remove = () => set((x) => ({ ...x, offer: { code: "", status: "idle", message: "Offer removed.", discount: 0, title: "" } }));
  return (
    <div className="co-stack">
      {d.months !== 12 && <p className="notice">Your {d.months}-month term already includes its standard term saving. Launch offers apply to 12-month terms only, and savings never stack.</p>}
      {d.months !== 12 && openCohort && <BetterSaving plan={d.plan} months={d.months} />}
      {quote && !quote.expired ? (
        <p className="notice">Your quote includes one approved offer, applied for you. Other codes can&apos;t be combined with it.</p>
      ) : (
        <ul className="co-offer-list" aria-label="Public offers">
          {publicOffers.map((p) => {
            const r = evaluateOffer(p.code, d.plan, d.months);
            return (
              <li key={p.id}>
                <span><b>{p.title}</b><small>{r.ok ? `Saves ${formatINR(r.discount)} on this order` : r.message}</small></span>
                <button type="button" className="btn btn-outline" disabled={!r.ok || o.status === "loading" || o.code === p.code} onClick={() => apply(p.code)} data-testid={`co-offer-${p.id}`}>{o.code === p.code && o.status === "applied" ? "Applied" : "Apply"}</button>
              </li>
            );
          })}
        </ul>
      )}
      <form className="co-row" onSubmit={(e) => { e.preventDefault(); const v = (new FormData(e.currentTarget).get("code") as string) || ""; if (v.trim()) apply(v); }}>
        <div className="field">
          <label htmlFor="offer-code">Offer code</label>
          <input id="offer-code" name="code" value={quote && !quote.expired ? quote.offerCode : d.offerDraft} onChange={(e) => { const v = e.target.value; set((x) => ({ ...x, offerDraft: v })); }} autoComplete="off" disabled={!!quote && !quote.expired} data-testid="co-offer-code" />
        </div>
        <button type="submit" className="btn btn-primary" disabled={o.status === "loading" || (!!quote && !quote.expired)} data-testid="co-offer-apply">{o.status === "loading" ? "Checking…" : "Apply code"}</button>
      </form>
      <div aria-live="polite" data-testid="co-offer-status">
        {o.status === "applied" && <p className="co-ok">{o.title} applied: {formatINR(-o.discount)}. {!quote && <button type="button" className="link-btn" onClick={remove} data-testid="co-offer-remove">Remove</button>}</p>}
        {o.status === "error" && <p className="field-error" role="alert">{o.message} {o.message.includes("connection") && <button type="button" className="link-btn" onClick={() => { setNetFail(false); apply(o.code); }}>Retry</button>}</p>}
        {o.status === "idle" && o.message && <p className="muted">{o.message}</p>}
      </div>
      {process.env.NEXT_PUBLIC_SITE_MODE !== "public" && <details className="co-demo">
        <summary>Demo codes for testing states</summary>
        <p className="small">FOUNDING10-DEMO, FOUNDING40-DEMO, FOUNDING50-DEMO (valid on 12 months) · GROWTH-DEMO (Growth only) · EXPIRED-DEMO · USED-DEMO · QUOTE-DEMO (only inside its quote) · anything else is invalid.</p>
        <label className="co-check"><input type="checkbox" checked={netFail} onChange={(e) => setNetFail(e.target.checked)} data-testid="co-sim-network" /> Simulate a network failure on the next check</label>
      </details>}
    </div>
  );
}

// Compares the chosen longer term with 12 months plus the open founding offer, so the buyer can see which saves more.
function BetterSaving({ plan, months }: { plan: PlanId; months: Term }) {
  const long = termPrice(plan, months);
  const r = openCohort ? evaluateOffer(openCohort.code, plan, 12) : null;
  const short = termPrice(plan, 12);
  if (!long || !short || !r || !r.ok) return null;
  const shortPay = short.total - r.discount;
  return (
    <p className="fine" data-testid="co-better-saving">
      For comparison: 12 months with {r.offer.title} would be {formatINR(shortPay)} (≈ {formatINR(Math.round(shortPay / 1200) * 100)}/month). Your {months}-month term is {formatINR(long.total)} (≈ {formatINR(long.monthlyEquivalent)}/month) and covers {months - 12} more months of service.
    </p>
  );
}
