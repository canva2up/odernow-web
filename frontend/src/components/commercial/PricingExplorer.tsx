"use client";
import { useState } from "react";
import Link from "next/link";
import { Reveal } from "../Reveal";
import { planFamilies } from "../Blocks";
import { formatINR, termPrice, visibleTerms as terms, type Term } from "@/lib/commerce/engine";

export function PricingExplorer() {
  const [months, setMonths] = useState<Term>(12);
  return (
    <div data-testid="pricing-explorer">
      <div className="term-bar">
        <div className="seg" role="radiogroup" aria-label="Service term">
          {terms.map((t) => {
            const disabled = t.status === "preview-only";
            return (
              <button key={t.months} type="button" role="radio" aria-checked={months === t.months} aria-disabled={disabled} disabled={disabled} onClick={() => setMonths(t.months)} data-testid={`term-${t.months}`} title={t.label}>
                {t.months} months{t.incentive > 0 && <span className="term-save"> · save {Math.round(t.incentive * 100)}%</span>}
              </button>
            );
          })}
        </div>
        <p className="fine term-note">{process.env.NEXT_PUBLIC_SITE_MODE === "public" ? "" : "48 and 60 month terms are shown for review only, pending Finance approval. "}Prices before applicable tax, paid upfront for the term.</p>
      </div>

      <div className="plans">
        {planFamilies.map((p, i) => {
          const tp = termPrice(p.id, months);
          return (
            <Reveal key={p.id} delay={i * 0.08} className="plan">
              <p className="plan-for">{p.for}</p>
              <h3 className="plan-name">{p.name}</h3>
              <p className="plan-text">{p.text}</p>
              {tp ? (
                <div className="plan-price" data-testid={`plan-price-${p.id}`}>
                  <span className="plan-amount">{formatINR(tp.total)}</span>
                  <span className="plan-per">for {months} months, paid upfront · 1 outlet</span>
                  <span className="plan-eq">≈ {formatINR(tp.monthlyEquivalent)}/month equivalent</span>
                  {tp.termSaving > 0 && <span className="plan-eq">Saves {formatINR(tp.termSaving)} against {formatINR(tp.baseline)} at the 12-month rate</span>}
                </div>
              ) : (
                <div className="plan-price" data-testid={`plan-price-${p.id}`}><span className="plan-amount">Tailored</span><span className="plan-per">quotation for your outlets and scope</span></div>
              )}
              {tp ? (
                <Link className={`btn ${i === 1 ? "btn-brass" : "btn-primary"}`} href={`/checkout/?plan=${p.id}&term=${months}`} data-testid={`select-${p.id}`}>Select {p.name}</Link>
              ) : (
                <Link className="btn btn-outline" href="/contact/" data-testid="select-enterprise">Request a quote</Link>
              )}
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
