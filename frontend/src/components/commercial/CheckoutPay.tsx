"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatINR, type Quote } from "@/lib/commerce/engine";
import type { CheckoutData } from "./checkoutData";

type Set = (fn: (d: CheckoutData) => CheckoutData) => void;
const later = (fn: () => void, ms: number) => { setTimeout(fn, ms); };

export function ReviewStep({ d, set, q, errors, expired, onExpire, onRequote, version }: { d: CheckoutData; set: Set; q: Quote; errors: Record<string, string>; expired: boolean; onExpire: () => void; onRequote: () => void; version: number }) {
  const tick = (k: keyof CheckoutData["agree"]) => (e: React.ChangeEvent<HTMLInputElement>) => set((x) => ({ ...x, agree: { ...x.agree, [k]: e.target.checked } }));
  return (
    <div className="co-stack">
      {expired ? (
        <div className="notice co-warn" role="alert" data-testid="co-quote-expired">This quote has expired. Prices and offers are rechecked before you can pay. <button type="button" className="btn btn-outline" onClick={onRequote} data-testid="co-requote">Refresh quote</button></div>
      ) : (
        <p className="muted">Quote version {version} · valid for 7 days (simulated). {process.env.NEXT_PUBLIC_SITE_MODE !== "public" && <button type="button" className="link-btn" onClick={onExpire} data-testid="co-sim-expire">Simulate expiry</button>}</p>
      )}
      <dl className="co-terms">
        <div><dt>Service period</dt><dd>{d.months} months, starting when your subscription is activated after verified payment</dd></div>
        <div><dt>Estimated subtotal</dt><dd>{formatINR(q.payable)} before applicable tax. At launch, the final amount due, including any tax and its basis, is shown before you pay</dd></div>
        <div><dt>Renewal</dt><dd>Quoted before your term ends. No automatic renewal in this preview</dd></div>
        <div><dt>Guest bills</dt><dd>Your guests&apos; bills belong to your business and are separate from this subscription</dd></div>
      </dl>
      <fieldset className="co-agree" data-invalid={!!errors.agree}>
        <legend>{process.env.NEXT_PUBLIC_SITE_MODE === "public" ? "Agreements" : "Agreements (preview test: these are unapproved templates, not terms you can accept)"}</legend>
        {process.env.NEXT_PUBLIC_SITE_MODE === "public" ? (
          <p className="muted" data-testid="co-terms-pending">The Merchant Service Agreement and the subscription, renewal and cancellation terms are being finalised. You&apos;ll be able to read and accept them here once they&apos;re published.</p>
        ) : (<>
        <label className="co-check"><input type="checkbox" checked={d.agree.msa} onChange={tick("msa")} data-testid="co-agree-msa" /> I accept the <Link className="link-btn" href="/legal/review-drafts/merchant-service-agreement/">Merchant Service Agreement</Link> (template, version pending)</label>
        <label className="co-check"><input type="checkbox" checked={d.agree.sub} onChange={tick("sub")} data-testid="co-agree-sub" /> I accept the <Link className="link-btn" href="/legal/review-drafts/subscription-terms/">subscription, renewal and cancellation terms</Link> (template, version pending)</label>
        </>)}
        <label className="co-check"><input type="checkbox" checked={d.agree.privacy} onChange={tick("privacy")} data-testid="co-agree-privacy" /> I have read the <Link className="link-btn" href="/legal/privacy/">privacy notice</Link></label>
        <label className="co-check"><input type="checkbox" checked={d.agree.marketing} onChange={tick("marketing")} data-testid="co-agree-marketing" /> Optional: send me product news. Not required to buy</label>
        {errors.agree && <p className="field-error" role="alert">{errors.agree}</p>}
      </fieldset>
    </div>
  );
}

export function PaymentStep({ d, set, q, onDone }: { d: CheckoutData; set: Set; q: Quote; onDone: () => void }) {
  const on = (s: CheckoutData["online"]) => set((x) => ({ ...x, online: s }));
  const man = (s: CheckoutData["manual"]) => set((x) => ({ ...x, manual: s }));
  const busy = d.online === "creating" || d.online === "verifying";
  const paid = d.online === "verified" || d.manual === "verified";
  const ref = d.orderRef;
  return (
    <div className="co-stack">
      <p className="co-ref co-ref-inline" data-testid="co-pay-ref"><span>Order reference</span><code>{ref}</code></p>
      <p className="notice">Simulated payment. No provider is contacted, no money moves and no bank details are real. At launch, only a payment our server verifies can activate a subscription.</p>
      <fieldset className="co-options" disabled={paid || busy || d.online === "awaiting" || d.manual === "review"}>
        <legend>Payment method</legend>
        <label className="co-option" data-checked={d.method === "online"}><input type="radio" name="method" checked={d.method === "online"} onChange={() => set((x) => ({ ...x, method: "online" }))} data-testid="co-method-online" /><span><b>Pay online</b><small>Cards, UPI or netbanking through Razorpay (preview only)</small></span></label>
        <label className="co-option" data-checked={d.method === "manual"}><input type="radio" name="method" checked={d.method === "manual"} onChange={() => set((x) => ({ ...x, method: "manual" }))} data-testid="co-method-manual" /><span><b>Bank transfer</b><small>Verified by our finance team before activation</small></span></label>
      </fieldset>

      <div aria-live="polite" data-testid="co-pay-status">
        {d.method === "online" && (
          <div className="co-pay">
            {d.online === "idle" && <button type="button" className="btn btn-primary btn-lg" onClick={() => { on("creating"); later(() => on("awaiting"), 700); }} data-testid="co-pay-online">Simulate payment · {formatINR(q.payable)} before tax</button>}
            {d.online === "creating" && <p>Creating your payment order…</p>}
            {d.online === "awaiting" && (
              <div className="co-provider" data-testid="co-provider">
                <p><b>Simulated payment window</b> · choose what happens</p>
                <div className="co-row">
                  <button type="button" className="btn btn-primary" onClick={() => { on("verifying"); later(() => on("verified"), 900); }} data-testid="co-sim-success">Complete payment</button>
                  <button type="button" className="btn btn-outline" onClick={() => on("cancelled")} data-testid="co-sim-cancel">Cancel</button>
                  <button type="button" className="btn btn-outline" onClick={() => on("failed")} data-testid="co-sim-fail">Payment fails</button>
                  <button type="button" className="btn btn-outline" onClick={() => on("ambiguous")} data-testid="co-sim-ambiguous">Close without a result</button>
                </div>
              </div>
            )}
            {d.online === "verifying" && <p>Payment returned. Waiting for our server to verify it…</p>}
            {(d.online === "cancelled" || d.online === "failed") && <p className="field-error" role="alert">{d.online === "cancelled" ? "You cancelled the payment. Nothing was charged." : "The payment didn't go through. Nothing was charged."} <button type="button" className="btn btn-outline" onClick={() => on("idle")} data-testid="co-pay-retry">Try again</button></p>}
            {d.online === "ambiguous" && <p className="notice co-warn">We haven&apos;t received a result yet. Don&apos;t pay again. <button type="button" className="btn btn-outline" onClick={() => { on("verifying"); later(() => on("verified"), 900); }} data-testid="co-pay-check">Check payment status</button></p>}
          </div>
        )}
        {d.method === "manual" && (
          <div className="co-pay">
            <dl className="co-terms co-bank" data-testid="co-bank">
              <div><dt>Payee</dt><dd>OderNow Demo Collections (fictional)</dd></div>
              <div><dt>Account</dt><dd>XXXX XXXX 0000 · IFSC DEMO0000000</dd></div>
              <div><dt>Exact amount</dt><dd>{formatINR(q.payable)}</dd></div>
              <div><dt>Reference</dt><dd><code>{ref}</code> (use your order reference)</dd></div>
            </dl>
            {d.manual === "idle" && (
              <form className="co-row" onSubmit={(e) => { e.preventDefault(); if (d.reference.trim().length >= 6) man("reported"); }}>
                <div className="field"><label htmlFor="utr">Transfer reference (UTR), fictional</label><input id="utr" value={d.reference} onChange={(e) => set((x) => ({ ...x, reference: e.target.value }))} data-testid="co-utr" /></div>
                <button type="submit" className="btn btn-primary" disabled={d.reference.trim().length < 6} data-testid="co-report-transfer">I&apos;ve made the transfer</button>
              </form>
            )}
            {d.manual === "reported" && <p className="notice">Report received. A report is not a payment: finance checks it against bank records first. <button type="button" className="btn btn-outline" onClick={() => man("review")} data-testid="co-finance-review">Simulate finance review</button></p>}
            {d.manual === "review" && (
              <div className="co-provider"><p><b>Simulated finance review</b> · choose the outcome</p>
                <div className="co-row">
                  <button type="button" className="btn btn-primary" onClick={() => man("verified")} data-testid="co-man-verified">Verified</button>
                  <button type="button" className="btn btn-outline" onClick={() => man("mismatch")} data-testid="co-man-mismatch">Amount mismatch</button>
                  <button type="button" className="btn btn-outline" onClick={() => man("partial")} data-testid="co-man-partial">Partial payment</button>
                  <button type="button" className="btn btn-outline" onClick={() => man("declined")} data-testid="co-man-declined">Not found</button>
                </div>
              </div>
            )}
            {(d.manual === "mismatch" || d.manual === "partial" || d.manual === "declined") && (
              <p className="field-error" role="alert">
                {d.manual === "mismatch" && `The amount received doesn't match ${formatINR(q.payable)}. Our team will contact you to resolve the difference. Your subscription isn't active yet.`}
                {d.manual === "partial" && "We received less than the full amount. Pay the balance with the same reference, or contact support. Your subscription isn't active yet."}
                {d.manual === "declined" && "We couldn't find this transfer. Check the reference, or contact support."} <button type="button" className="btn btn-outline" onClick={() => man("idle")} data-testid="co-man-retry">Update report</button>
              </p>
            )}
          </div>
        )}
        {paid && <p className="co-ok" data-testid="co-paid">Payment verified (simulated). <button type="button" className="btn btn-primary" onClick={onDone} data-testid="co-to-activation">Continue to activation</button></p>}
      </div>
    </div>
  );
}

export function ActivationStep({ d }: { d: CheckoutData }) {
  const [start, setStart] = useState("");
  useEffect(() => { setStart(new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })); }, []);
  return (
    <div className="co-stack" data-testid="co-activation">
      <div className="co-ref-card" data-testid="co-activation-ref">
        <span>Order reference</span>
        <code>{d.orderRef}</code>
        <small>Fictional. Quote this reference if you contact support about this order.</small>
      </div>
      <p className="co-ok">This is where a verified purchase would continue. Nothing was created, charged or sent.</p>
      <ol className="guide co-checklist">
        <li><b>Payment verified</b> by our server ({d.method === "online" ? "online" : "bank transfer"}, simulated)</li>
        <li><b>Subscription period</b>: {d.months} months, starting on activation{start ? ` (for example ${start})` : ""}</li>
        <li><b>Receipt</b> issued from Central&apos;s payment records after verification. None is issued in this preview</li>
        <li><b>Set up your business</b>: menus, outlets, staff roles and QR codes</li>
        <li><b>Readiness check</b> before you serve your first guest</li>
      </ol>
      <div className="co-row"><Link className="btn btn-primary" href="/getting-started/">See onboarding steps</Link><Link className="btn btn-outline" href="/support/">Support</Link></div>
    </div>
  );
}
