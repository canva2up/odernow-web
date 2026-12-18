"use client";
import { useState } from "react";

const brands = [
  { id: "saffron", name: "Saffron & Salt", kind: "Coastal restaurant", bg: "#1E2A2A", fg: "#F3E9D2", accent: "#D9822B", font: "600", banner: "Monsoon menu is here", items: [["Ghee roast prawns", 480], ["Neer dosa", 160], ["Kori rotti", 390]] },
  { id: "crumb", name: "Morning Crumb", kind: "Bakery café", bg: "#F7E8D6", fg: "#3B2A1E", accent: "#B5532A", font: "500", banner: "Fresh out at 7:30", items: [["Almond croissant", 190], ["Sourdough loaf", 320], ["Filter coffee", 120]] },
  { id: "tandoor", name: "Tandoor Lane", kind: "Cloud kitchen", bg: "#2B1616", fg: "#FBE7C6", accent: "#F2B33D", font: "800", banner: "Charcoal grill combos", items: [["Chicken tikka box", 340], ["Dal makhani bowl", 260], ["Garlic naan", 70]] },
  { id: "aranya", name: "Hotel Aranya", kind: "Resort in-room dining", bg: "#EEF1EA", fg: "#24352B", accent: "#5E7D5A", font: "500", banner: "In-room breakfast till 11", items: [["Garden breakfast", 650], ["Fresh lime soda", 150], ["Kerala stew & appam", 520]] },
];

export function BrandSwitcher() {
  const [i, setI] = useState(0);
  const b = brands[i];
  return (
    <div className="brands" data-testid="brand-switcher">
      <div className="brands-list" role="radiogroup" aria-label="Fictional storefront examples">
        {brands.map((x, xi) => (
          <button key={x.id} role="radio" aria-checked={xi === i} onClick={() => setI(xi)} className="brand-pick" data-testid={`brand-${x.id}`}>
            <span className="swatch" style={{ background: x.bg, borderColor: x.accent }} aria-hidden="true" />
            <span><b>{x.name}</b><small>{x.kind} · fictional</small></span>
          </button>
        ))}
      </div>
      <div className="brand-stage">
        <div className="store" style={{ ["--s-bg" as string]: b.bg, ["--s-fg" as string]: b.fg, ["--s-ac" as string]: b.accent, ["--s-w" as string]: b.font }} aria-live="polite">
          <div className="store-head"><b>{b.name}</b><span>Menu</span></div>
          <div className="store-banner">{b.banner}</div>
          <ul>
            {b.items.map(([n, p]) => <li key={n as string}><span>{n}</span><b>₹{p}</b></li>)}
          </ul>
          <div className="store-cta">Order now</div>
        </div>
        <p className="brand-caption">Same connected foundation. A different identity. <span className="tag-illustrative">Illustrative</span></p>
      </div>
    </div>
  );
}
