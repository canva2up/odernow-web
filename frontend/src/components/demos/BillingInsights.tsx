"use client";
import { useState } from "react";

export function BillingDemo() {
  const [side, setSide] = useState<"restaurant" | "subscription">("restaurant");
  const [split, setSplit] = useState(1);
  const total = 2480;
  return (
    <div className="billing" data-testid="billing-demo">
      <div className="billing-switch" role="tablist" aria-label="Billing type">
        <button role="tab" aria-selected={side === "restaurant"} onClick={() => setSide("restaurant")} data-testid="billing-tab-restaurant">Your guests' bills</button>
        <button role="tab" aria-selected={side === "subscription"} onClick={() => setSide("subscription")} data-testid="billing-tab-subscription">Your OderNow plan</button>
      </div>
      {side === "restaurant" ? (
        <div className="billing-panel" role="tabpanel">
          <div className="bill-card">
            <p className="bill-head"><b>Table 12 · Running bill</b><span className="tag-illustrative">Illustrative</span></p>
            {[["Kori rotti", 390], ["Neer dosa × 4", 640], ["Fish curry meal × 2", 980], ["Fresh lime × 3", 470]].map(([n, p]) => (
              <p key={n as string} className="bill-line"><span>{n}</span><span>₹{p}</span></p>
            ))}
            <p className="bill-line bill-total"><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></p>
          </div>
          <div className="split">
            <p className="ob-label">Split preview</p>
            <div className="split-ctl">
              <button onClick={() => setSplit((s) => Math.max(1, s - 1))} aria-label="Fewer guests" data-testid="split-minus">−</button>
              <b aria-live="polite">{split} {split === 1 ? "guest" : "guests"}</b>
              <button onClick={() => setSplit((s) => Math.min(6, s + 1))} aria-label="More guests" data-testid="split-plus">+</button>
            </div>
            <p className="split-each">₹{Math.round(total / split).toLocaleString("en-IN")} <small>each, approx.</small></p>
            <p className="muted small">Workflow preview only. Online payment and automatic settlement are not advertised as live.</p>
          </div>
        </div>
      ) : (
        <div className="billing-panel" role="tabpanel">
          <div className="bill-card plan-card">
            <p className="bill-head"><b>Subscription · Saffron &amp; Salt</b><span className="tag-illustrative">Illustrative</span></p>
            <p className="bill-line"><span>Plan family</span><span>Growth</span></p>
            <p className="bill-line"><span>Outlets</span><span>3</span></p>
            <p className="bill-line"><span>Renewal</span><span>Shown in workspace</span></p>
            <p className="bill-line"><span>Price</span><span>On request</span></p>
          </div>
          <div className="split">
            <p className="ob-label">Kept separate</p>
            <p>Your OderNow subscription is between your business and OderNow. It never mixes with what your guests pay you.</p>
            <p className="muted small">Subscription payment receipts are not tax invoices. Live payment activation is not approved in this preview.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export function InsightsDemo() {
  const [period, setPeriod] = useState<"day" | "week">("day");
  const data = period === "day"
    ? { bars: [12, 18, 9, 22, 34, 41, 28], labels: ["9", "11", "13", "15", "17", "19", "21"], items: [["Ghee roast prawns", 14], ["Appam & stew", 11], ["Filter coffee", 9]] }
    : { bars: [44, 52, 38, 61, 70, 88, 76], labels: ["M", "T", "W", "T", "F", "S", "S"], items: [["Filter coffee", 61], ["Appam & stew", 48], ["Ghee roast prawns", 42]] };
  const max = Math.max(...data.bars);
  return (
    <div className="insights" data-testid="insights-demo">
      <div className="ins-top">
        <p className="h4">Orders by {period === "day" ? "hour" : "day"}</p>
        <div className="seg" role="radiogroup" aria-label="Period">
          <button role="radio" aria-checked={period === "day"} onClick={() => setPeriod("day")} data-testid="insights-day">Today</button>
          <button role="radio" aria-checked={period === "week"} onClick={() => setPeriod("week")} data-testid="insights-week">This week</button>
        </div>
      </div>
      <div className="ins-chart" role="img" aria-label={`Bar chart of fictional orders: ${data.bars.join(", ")}`}>
        {data.bars.map((b, i) => (
          <span key={i} className="ins-bar"><i style={{ height: `${(b / max) * 100}%` }} /><small>{data.labels[i]}</small></span>
        ))}
      </div>
      <div className="ins-items">
        <p className="ob-label">Most ordered</p>
        {data.items.map(([n, c]) => <p key={n as string} className="bill-line"><span>{n}</span><span>{c}</span></p>)}
      </div>
      <p className="muted small">Fictional sample data. <span className="tag-illustrative">Illustrative</span></p>
    </div>
  );
}
