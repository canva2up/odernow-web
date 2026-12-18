"use client";
import { useState } from "react";

const outlets = [
  { id: "indiranagar", name: "Indiranagar", modes: ["Dine-in QR", "Pickup", "Staff ordering"], menu: "Full dinner menu", staff: [["Kiran M.", "Manager"], ["Joseph D.", "Kitchen"], ["Arjun P.", "Waiter"]], live: [["T7", "Preparing"], ["T2", "Ready"], ["P-214", "New"]], orders: 48 },
  { id: "koramangala", name: "Koramangala", modes: ["Dine-in QR", "Staff ordering"], menu: "Lunch thali menu", staff: [["Meera S.", "Cashier"], ["Ravi K.", "Kitchen"]], live: [["T12", "New"], ["T4", "Served"]], orders: 31 },
  { id: "whitefield", name: "Whitefield", modes: ["Pickup", "Delivery (configured)"], menu: "Express menu", staff: [["Farah N.", "Manager"]], live: [["P-088", "Ready"]], orders: 17 },
];

export function OutletSwitcher() {
  const [i, setI] = useState(0);
  const o = outlets[i];
  return (
    <div className="outlets" data-testid="outlet-switcher">
      <div className="outlets-bar">
        <p className="outlets-brand">Saffron &amp; Salt Group <span className="tag-illustrative">Illustrative · fictional</span></p>
        <div className="outlets-tabs" role="tablist" aria-label="Choose outlet">
          {outlets.map((x, xi) => (
            <button key={x.id} role="tab" aria-selected={xi === i} onClick={() => setI(xi)} data-testid={`outlet-switcher-${x.id}`}>{x.name}</button>
          ))}
        </div>
      </div>
      <div className="outlets-body" role="tabpanel" aria-live="polite">
        <div className="ob-card ob-wide">
          <p className="ob-label">Ordering modes</p>
          <ul className="ob-chips">{o.modes.map((m) => <li key={m}>{m}</li>)}</ul>
          <p className="ob-label">Menu</p>
          <p className="ob-value">{o.menu}</p>
        </div>
        <div className="ob-card">
          <p className="ob-label">Staff with access</p>
          <ul className="ob-list">{o.staff.map(([n, r]) => <li key={n}><b>{n}</b><span>{r}</span></li>)}</ul>
        </div>
        <div className="ob-card">
          <p className="ob-label">Live now</p>
          <ul className="ob-list">{o.live.map(([n, s]) => <li key={n}><b>{n}</b><span data-s={s.toLowerCase()}>{s}</span></li>)}</ul>
        </div>
        <div className="ob-card ob-ink">
          <p className="ob-label">Orders today · sample</p>
          <p className="ob-big">{o.orders}</p>
          <p className="ob-small">Owner view combines all three outlets.</p>
        </div>
      </div>
    </div>
  );
}
