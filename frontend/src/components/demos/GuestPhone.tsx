"use client";
import { useState } from "react";

const menu = [
  { id: "m1", name: "Filter coffee", desc: "Chicory blend, jaggery optional", price: 120, cat: "Coffee" },
  { id: "m2", name: "Masala omelette pav", desc: "Two eggs, green chilli, butter pav", price: 220, cat: "All day" },
  { id: "m3", name: "Almond croissant", desc: "Baked this morning", price: 190, cat: "Bakery" },
  { id: "m4", name: "Cold brew tonic", desc: "Orange peel, rosemary", price: 210, cat: "Coffee" },
];
const statuses = ["Received", "Preparing", "Ready", "Served"];

export function GuestPhone() {
  const [tab, setTab] = useState<"menu" | "cart" | "track">("menu");
  const [cart, setCart] = useState<Record<string, number>>({ m1: 1 });
  const [status, setStatus] = useState(-1);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = menu.reduce((s, m) => s + (cart[m.id] ?? 0) * m.price, 0);
  const add = (id: string, d: number) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + d) }));

  return (
    <div className="phone" data-testid="guest-phone-demo">
      <div className="phone-notch" aria-hidden="true" />
      <div className="phone-screen">
        <div className="phone-head">
          <p><b>Morning Crumb</b><small>Table 4 · Dine-in</small></p>
          <span className="tag-illustrative">Illustrative</span>
        </div>
        <div className="phone-tabs" role="tablist" aria-label="Guest ordering screens">
          {(["menu", "cart", "track"] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} data-testid={`phone-tab-${t}`}>
              {t === "menu" ? "Menu" : t === "cart" ? `Cart (${count})` : "Track"}
            </button>
          ))}
        </div>
        <div className="phone-body" role="tabpanel">
          {tab === "menu" && (
            <ul className="phone-menu">
              {menu.map((m) => (
                <li key={m.id}>
                  <span><small>{m.cat}</small><b>{m.name}</b><em>{m.desc}</em></span>
                  <span className="qty">
                    <b>₹{m.price}</b>
                    <button onClick={() => add(m.id, 1)} aria-label={`Add ${m.name}`} data-testid={`phone-add-${m.id}`}>+</button>
                  </span>
                </li>
              ))}
            </ul>
          )}
          {tab === "cart" && (
            <div className="phone-cart">
              {count === 0 && <p className="muted small">Your cart is empty.</p>}
              {menu.filter((m) => cart[m.id]).map((m) => (
                <p key={m.id} className="cart-line">
                  <span>{m.name}</span>
                  <span className="qty">
                    <button onClick={() => add(m.id, -1)} aria-label={`Remove one ${m.name}`}>−</button>
                    <b>{cart[m.id]}</b>
                    <button onClick={() => add(m.id, 1)} aria-label={`Add one ${m.name}`}>+</button>
                  </span>
                </p>
              ))}
              <p className="cart-total"><span>Total</span><b>₹{total}</b></p>
              <button className="phone-cta" disabled={count === 0} onClick={() => { setStatus(0); setTab("track"); }} data-testid="phone-place-order">Place order</button>
            </div>
          )}
          {tab === "track" && (
            <div className="phone-track" aria-live="polite">
              {status < 0 ? <p className="muted small">Place an order to follow it here.</p> : (
                <>
                  <ol>
                    {statuses.map((s, i) => <li key={s} data-done={i <= status}>{s}</li>)}
                  </ol>
                  <button className="phone-cta ghost" onClick={() => setStatus((v) => (v + 1) % statuses.length)} data-testid="phone-advance-status">Simulate next status</button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
