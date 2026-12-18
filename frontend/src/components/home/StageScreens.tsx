export const stages = [
  { id: "guest", label: "Guest ordering", surface: "Guest storefront", title: "A guest orders from the table.", text: "Table 7 scans the QR code, browses a merchant-branded menu and places an order with a note for the kitchen." },
  { id: "workspace", label: "Restaurant workspace", surface: "Live orders", title: "The restaurant sees it instantly.", text: "The order lands in live orders with its table, items and notes, alongside dine-in, pickup and staff-assisted orders." },
  { id: "kitchen", label: "Kitchen preparation", surface: "Kitchen display", title: "The kitchen prepares.", text: "The ticket appears on the kitchen display and moves from new to preparing to ready." },
  { id: "service", label: "Service", surface: "Floor view", title: "Staff serve the table.", text: "Ready orders are flagged on the floor view so the team knows exactly what to take where." },
  { id: "billing", label: "Billing", surface: "Running bill", title: "The bill follows the table.", text: "Items accumulate on a running bill that becomes the final bill when the guests are ready." },
  { id: "visibility", label: "Business visibility", surface: "Merchant workspace", title: "The business stays connected.", text: "Owners see the day take shape in operational reports, outlet by outlet." },
] as const;

export type StageId = (typeof stages)[number]["id"];

const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function StageScreen({ id }: { id: StageId }) {
  switch (id) {
    case "guest":
      return (
        <div className="scr scr-guest">
          <p className="scr-brand">Saffron &amp; Salt <span>Table 7</span></p>
          <p className="scr-cat">Small plates</p>
          {[
            ["Ghee roast prawns", "Mangalorean spice, curry leaf", 480, true],
            ["Charred corn chaat", "Lime, chilli, sev", 260, false],
            ["Kokum spritz", "Kokum, soda, mint", 180, false],
          ].map(([n, d, p, added]) => (
            <div key={n as string} className="scr-item" data-added={added}>
              <span><b>{n as string}</b><small>{d as string}</small></span>
              <span className="scr-price">{rupee(p as number)}<i>{added ? "Added" : "+"}</i></span>
            </div>
          ))}
          <div className="scr-cta">Place order · {rupee(480)}</div>
        </div>
      );
    case "workspace":
      return (
        <div className="scr scr-list">
          {[
            ["T7", "Dine-in · 1 item · note", "New", "new"],
            ["P-214", "Pickup · 3 items", "Preparing", "prep"],
            ["T3", "Staff order · 5 items", "Ready", "ready"],
            ["R12", "Pickup · 2 items", "Served", "done"],
          ].map(([a, b, c, k]) => (
            <div key={a} className="scr-row" data-k={k}><b>{a}</b><span>{b}</span><em>{c}</em></div>
          ))}
        </div>
      );
    case "kitchen":
      return (
        <div className="scr scr-kds">
          <div className="kds-mini">
            <p><b>T7</b><span>04:12</span></p>
            <ul><li>1 × Ghee roast prawns</li><li className="note">No onion</li></ul>
            <em>Preparing</em>
          </div>
          <div className="kds-mini" data-k="ready">
            <p><b>T3</b><span>11:40</span></p>
            <ul><li>2 × Appam</li><li>1 × Stew</li></ul>
            <em>Ready</em>
          </div>
        </div>
      );
    case "service":
      return (
        <div className="scr scr-floor">
          {Array.from({ length: 9 }, (_, i) => i + 1).map((t) => (
            <span key={t} className="tbl" data-k={t === 7 ? "ready" : t === 3 || t === 5 ? "seated" : "free"}>T{t}{t === 7 && <small>Serve</small>}</span>
          ))}
        </div>
      );
    case "billing":
      return (
        <div className="scr scr-bill">
          <p className="scr-bill-head"><b>Table 7</b><span>Running bill</span></p>
          <p><span>Ghee roast prawns</span><span>{rupee(480)}</span></p>
          <p><span>Kokum spritz × 2</span><span>{rupee(360)}</span></p>
          <p><span>Appam & stew</span><span>{rupee(420)}</span></p>
          <p className="scr-bill-total"><span>Running total</span><span>{rupee(1260)}</span></p>
          <p className="scr-foot">Becomes the final bill when the table is ready</p>
        </div>
      );
    case "visibility":
      return (
        <div className="scr scr-vis">
          <div className="vis-kpis">
            <p><small>Orders today</small><b>48</b></p>
            <p><small>Open tables</small><b>6</b></p>
          </div>
          <div className="vis-bars" aria-hidden="true">
            {[30, 46, 38, 64, 82, 70, 54].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
          </div>
          <p className="scr-foot">Fictional sample · Outlet: Indiranagar</p>
        </div>
      );
  }
}
