"use client";
import { useEffect, useRef, useState } from "react";
import { buildQuote, evaluateOffer, formatINR, selectableTerm, type PlanId, type Term } from "@/lib/commerce/engine";
import { SAVE_KEY, STEPS, demoQuotes, initialData, newOrderRef, readSaved, type AssistedQuote, type CheckoutData, type SavedCheckout } from "./checkoutData";
import { AccountStep, BusinessStep, OfferStep, PlanStep, ServicesStep } from "./CheckoutSteps";
import { ActivationStep, PaymentStep, ReviewStep } from "./CheckoutPay";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function validate(step: number, d: CheckoutData, expired: boolean): Record<string, string> {
  const e: Record<string, string> = {};
  if (step === 1) {
    if (d.account.name.trim().length < 2) e["acc-name"] = "Enter your name.";
    if (!emailOk(d.account.email)) e["acc-email"] = "Enter a valid email address.";
    if (!/^\d{10}$/.test(d.account.phone.replace(/\s/g, ""))) e["acc-phone"] = "Enter a 10-digit mobile number.";
    if (d.account.codeSent && d.account.code && d.account.code !== "000000") e["acc-code"] = "That code doesn't match. Use 000000 in this preview.";
    if (!d.account.verified) e["acc-verify"] = "Verify your email to continue.";
  }
  if (step === 2) {
    const b = d.business;
    if (b.name.trim().length < 2) e["biz-name"] = "Enter your business name.";
    if (!b.type) e["biz-type"] = "Choose a business type.";
    if (!b.city.trim()) e["biz-city"] = "Enter a city.";
    if (!b.state.trim()) e["biz-state"] = "Enter a state.";
    if (!b.billingName.trim()) e["biz-billing"] = "Enter the billing name.";
    if (b.gstin && !/^[0-9A-Z]{15}$/.test(b.gstin.toUpperCase())) e["biz-gstin"] = "A GSTIN has 15 letters and numbers.";
  }
  if (step === 5) {
    if (expired) e.agree = "Refresh the expired quote first.";
    else if (!d.agree.msa || !d.agree.sub || !d.agree.privacy) e.agree = "Accept the required agreements to continue. Product news is optional.";
  }
  return e;
}

export function Checkout() {
  const [d, setD] = useState<CheckoutData>(initialData("starter", 12));
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [quote, setQuote] = useState<AssistedQuote | null>(null);
  const [expired, setExpired] = useState(false);
  const [version, setVersion] = useState(1);
  const [sheet, setSheet] = useState(false);
  const [ready, setReady] = useState(false);
  const [urlNote, setUrlNote] = useState("");
  const [restored, setRestored] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const qid = p.get("quote");
    const qq = qid ? demoQuotes[qid] ?? null : null;
    if (qq) setQuote(qq);
    const saved = readSaved(window.location.search);
    setReady(true);
    if (saved) {
      setD(saved.d); setStep(saved.step); setDone(saved.done); setVersion(saved.version); setExpired(saved.expired);
      if (qq) setQuote({ ...qq, expired: saved.expired });
      setRestored(saved.step > 0 || saved.done > 0);
      return;
    }
    if (qq) {
      setExpired(qq.expired); setVersion(qq.version);
      const r = qq.offerCode ? evaluateOffer(qq.offerCode, qq.plan, qq.months, qq.id) : null;
      setD((x) => ({ ...initialData(qq.plan, qq.months), addOns: qq.addOns, offer: r && r.ok ? { code: qq.offerCode, status: "applied", message: "", discount: r.discount, title: r.offer.title } : x.offer }));
      return;
    }
    const plan = (p.get("plan") === "growth" ? "growth" : "starter") as PlanId;
    const rawTerm = p.get("term");
    const t = Number(rawTerm) as Term;
    const termOk = [12, 24, 36].includes(t) && selectableTerm(t);
    const rawPlan = p.get("plan");
    if (qid && !qq) setUrlNote("We couldn't open that quote. The link may be incomplete or the quote replaced; ask your OderNow contact for a new link. You can still continue with self-service below.");
    else if (rawPlan === "enterprise") setUrlNote("Enterprise is quoted for your outlets and scope, so it can't be bought here. Request a quote from our team, or continue with Starter below.");
    else if (rawPlan && rawPlan !== "starter" && rawPlan !== "growth") setUrlNote("We didn't recognise that plan, so we've selected Starter. You can change it below.");
    else if (rawTerm && !termOk) setUrlNote(`A ${rawTerm}-month term isn't available to buy, so we've selected 12 months. You can choose 24 or 36 months below.`);
    setD(initialData(plan, termOk ? t : 12));
  }, []);

  useEffect(() => {
    if (!ready) return;
    const s: SavedCheckout = { search: window.location.search, d, step, done, version, expired };
    try { sessionStorage.setItem(SAVE_KEY, JSON.stringify(s)); } catch { /* storage unavailable: progress simply isn't kept */ }
  }, [ready, d, step, done, version, expired]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    head.current?.focus();
  }, [step]);

  const startOver = () => {
    try { sessionStorage.removeItem(SAVE_KEY); } catch { /* nothing saved */ }
    window.location.reload();
  };

  const q = buildQuote(d.plan, d.months, d.offer.status === "applied" ? { discount: d.offer.discount, title: d.offer.title } : null, d.addOns)!;
  const set = (fn: (x: CheckoutData) => CheckoutData) => setD((x) => fn(x));
  const go = (n: number) => {
    setErrors({}); setStep(n); setSheet(false); setRestored(false);
    if (n >= 6) setD((x) => (x.orderRef ? x : { ...x, orderRef: newOrderRef() }));
  };
  const next = () => {
    const e = validate(step, d, expired);
    setErrors(e);
    if (Object.keys(e).length) return;
    setDone((x) => Math.max(x, step + 1));
    go(step + 1);
  };
  const requote = () => { setExpired(false); setVersion((v) => v + 1); setQuote((x) => (x ? { ...x, expired: false } : x)); };
  const paidLock = d.online === "verified" || d.manual === "verified";
  const props = { d, set, errors, quote };

  return (
    <div className="co" data-testid="checkout">
      {restored && (
        <p className="notice co-restored" role="status" data-testid="co-restored">
          We kept your progress from earlier in this tab. <button type="button" className="link-btn" onClick={startOver} data-testid="co-start-over">Start over</button>
        </p>
      )}
      {urlNote && <p className="notice co-warn" role="status" data-testid="co-url-note">{urlNote}</p>}
      <nav aria-label="Checkout steps" className="co-steps">
        <ol>
          {STEPS.map((s, i) => (
            <li key={s}>
              <button type="button" onClick={() => go(i)} disabled={i > done || (paidLock && i < 6) || (i === 7 && !paidLock) || (i === 6 && !paidLock && Object.keys(validate(5, d, expired)).length > 0)} aria-current={i === step ? "step" : undefined} data-state={i < done ? "done" : i === step ? "current" : "todo"} data-testid={`co-step-${i}`}>
                <span className="co-step-n">{i + 1}</span><span className="co-step-l">{s}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="co-grid">
        <section className="co-main" aria-labelledby="co-h">
          <p className="eyebrow">Step {step + 1} of {STEPS.length}{quote ? ` · Quote ${quote.id}` : " · Self-service"}</p>
          <h2 id="co-h" ref={head} tabIndex={-1} className="h3">{["Choose your plan and term", "Your OderNow account", "Business and billing details", "Optional services", "Offers", "Review your quote", "Payment", "What happens next"][step]}</h2>
          {step === 0 && <PlanStep {...props} />}
          {step === 1 && <AccountStep {...props} />}
          {step === 2 && <BusinessStep {...props} />}
          {step === 3 && <ServicesStep {...props} />}
          {step === 4 && <OfferStep {...props} />}
          {step === 5 && <ReviewStep d={d} set={set} q={q} errors={errors} expired={expired} onExpire={() => setExpired(true)} onRequote={requote} version={version} />}
          {process.env.NEXT_PUBLIC_SITE_MODE !== "public" && step === 6 && <PaymentStep d={d} set={set} q={q} onDone={() => { setDone(7); go(7); }} />}
          {process.env.NEXT_PUBLIC_SITE_MODE !== "public" && step === 7 && <ActivationStep d={d} />}
          {step < 6 && (
            <div className="co-nav">
              {step > 0 && <button type="button" className="btn btn-outline" onClick={() => go(step - 1)} data-testid="co-back">Back</button>}
              <button type="button" className="btn btn-primary btn-lg" onClick={next} disabled={process.env.NEXT_PUBLIC_SITE_MODE === "public" && step === 5} data-testid="co-continue">{step === 5 ? "Continue to payment" : "Continue"}</button>
            </div>
          )}
          {process.env.NEXT_PUBLIC_SITE_MODE === "public" && step === 5 && <p className="notice" data-testid="co-public-hold">Purchases open once our commercial terms are approved and published. Until then, <a className="link-btn" href="/contact/">talk to our team</a> and we&apos;ll prepare your quote.</p>}
          {Object.keys(errors).length > 0 && step !== 5 && <p className="field-error" role="alert" data-testid="co-errors">Please fix the highlighted fields.</p>}
        </section>

        <aside className="co-summary" data-open={sheet} aria-label="Order summary" data-testid="co-summary">
          <button type="button" className="co-sheet-toggle" onClick={() => setSheet((s) => !s)} aria-expanded={sheet} data-testid="co-summary-toggle">
            <span>Subtotal before tax <b>{formatINR(q.payable)}</b></span><span>{sheet ? "Hide summary" : "View summary"}</span>
          </button>
          <div className="co-summary-body">
            <p className="eyebrow">Your quote{quote ? ` · ${quote.id} v${version}` : ""}</p>
            {d.orderRef && <p className="co-ref" data-testid="co-summary-ref"><span>Order reference</span><code>{d.orderRef}</code></p>}
            <ul className="co-lines">
              {q.lines.map((l) => (
                <li key={l.label}><span>{l.label}</span><span>{l.amount === null ? l.note : formatINR(l.amount)}</span></li>
              ))}
            </ul>
            <p className="co-total"><span>Estimated subtotal before applicable tax</span><b data-testid="co-payable">{formatINR(q.payable)}</b></p>
            <p className="fine">For {d.months} months of service, ≈ {formatINR(q.monthlyEquivalent)}/month equivalent. Tax isn&apos;t calculated in this preview, so this isn&apos;t a final amount due. Renewal is quoted separately.</p>
            {quote && <p className="fine">Prepared by {quote.preparedBy}. Valid until {quote.validUntil}{expired ? " (expired)" : ""}.</p>}
            <span className="tag-illustrative">Simulated preview · review prices</span>
            {(step > 0 || done > 0) && !restored && <button type="button" className="link-btn co-reset" onClick={startOver} data-testid="co-summary-start-over">Start over</button>}
          </div>
        </aside>
      </div>
    </div>
  );
}
