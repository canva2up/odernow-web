import type { Metadata } from "next";
import Link from "next/link";
import { gate } from "@/lib/seo";
import { buildQuote, evaluateOffer, formatINR } from "@/lib/commerce/engine";
import { demoQuotes } from "@/components/commercial/checkoutData";

export const metadata: Metadata = gate({ title: "Your quote (preview)", description: "Simulated recipient-bound OderNow quote.", alternates: { canonical: "/quote/" } });

// Assisted path: a buyer opens a secure, recipient-bound link from our sales team. Fictional quote.
export default function QuotePage() {
  const qq = demoQuotes["Q-DEMO-0001"];
  const r = evaluateOffer(qq.offerCode, qq.plan, qq.months, qq.id);
  const q = buildQuote(qq.plan, qq.months, r.ok ? { discount: r.discount, title: r.offer.title } : null, ["Menu digitisation"])!;
  return (
    <section className="section co-page">
      <div className="container co-quote">
        <div>
          <p className="eyebrow">Assisted purchase · private preview</p>
          <h1 className="page-title co-title">Your quote is ready.</h1>
          <p className="lede">Prepared for Saffron &amp; Salt (fictional) by {qq.preparedBy}. Review it, then sign in or create your own account and pay through the same secure checkout.</p>
          <p className="notice">Our team never asks for your password, verification code or card details. You complete those steps yourself.</p>
          <div className="co-row" style={{ marginTop: "var(--s6)" }}>
            <Link className="btn btn-primary btn-lg" href={`/checkout/?quote=${qq.id}`} data-testid="quote-continue">Review and continue</Link>
            <Link className="btn btn-outline btn-lg" href="/checkout/?quote=Q-DEMO-EXPIRED" data-testid="quote-expired-demo">Open an expired quote (demo)</Link>
          </div>
        </div>
        <aside className="co-summary co-summary-static" aria-label="Quote summary" data-testid="quote-summary">
          <div className="co-summary-body">
            <p className="eyebrow">Quote {qq.id} · version {qq.version}</p>
            <ul className="co-lines">{q.lines.map((l) => <li key={l.label}><span>{l.label}</span><span>{l.amount === null ? l.note : formatINR(l.amount)}</span></li>)}</ul>
            <p className="co-total"><span>Pay now</span><b>{formatINR(q.payable)}</b></p>
            <p className="fine">12 months of service from activation. Before applicable tax. Valid until {qq.validUntil}.</p>
            <span className="tag-illustrative">Fictional quote · review prices</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
