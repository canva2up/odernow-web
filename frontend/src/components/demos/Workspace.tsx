"use client";
import { useRef, useState } from "react";
import { Icon } from "../Icon";
import type { IconName } from "@/content/site";

const tabs: { id: string; label: string; icon: IconName; head: string[]; rows: string[][]; note: string }[] = [
  { id: "menu", label: "Menu", icon: "storefront", head: ["Item", "Category", "Variants", "Status"], rows: [["Ghee roast prawns", "Small plates", "Regular, Large", "Available"], ["Appam & stew", "Mains", "Veg, Chicken", "Available"], ["Kokum spritz", "Drinks", "—", "Sold out"], ["Tender coconut payasam", "Desserts", "—", "Available"]], note: "Mark items sold out during service." },
  { id: "orders", label: "Live orders", icon: "ops", head: ["Order", "Mode", "Items", "Status"], rows: [["T7", "Dine-in QR", "3", "Preparing"], ["P-214", "Pickup", "3", "Ready"], ["T3", "Staff", "5", "Served"], ["R304", "Room service", "2", "New"]], note: "All ordering modes in one view." },
  { id: "staff", label: "Staff and roles", icon: "people", head: ["Name", "Role", "Outlet access", "Status"], rows: [["Ananya R.", "Owner", "All outlets", "Active"], ["Kiran M.", "Manager", "Indiranagar", "Active"], ["Joseph D.", "Kitchen", "Indiranagar", "Active"], ["Meera S.", "Cashier", "Koramangala", "Invited"]], note: "Every role scoped to the outlets it needs." },
  { id: "outlets", label: "Outlets", icon: "outlets", head: ["Outlet", "Modes", "Menu", "Storefront"], rows: [["Indiranagar", "Dine-in, Pickup", "Full menu", "Published"], ["Koramangala", "Dine-in", "Lunch menu", "Published"], ["Whitefield", "Pickup", "Express menu", "In review"]], note: "Outlet-specific configuration." },
  { id: "customers", label: "Customers", icon: "people", head: ["Guest", "Last order", "Outlet", "Orders"], rows: [["Guest 0412", "Today", "Indiranagar", "6"], ["Guest 0388", "Yesterday", "Koramangala", "2"], ["Guest 0275", "12 Dec", "Indiranagar", "9"]], note: "Fictional, anonymised examples." },
  { id: "reports", label: "Reports", icon: "chart", head: ["Period", "Orders", "Top item", "Outlet"], rows: [["Today", "48", "Ghee roast prawns", "Indiranagar"], ["Yesterday", "61", "Appam & stew", "Indiranagar"], ["This week", "302", "Filter coffee", "All outlets"]], note: "Operational reports from the same system." },
];

export function Workspace() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = tabs[active];
  const go = (i: number) => { const n = (i + tabs.length) % tabs.length; setActive(n); refs.current[n]?.focus(); };

  return (
    <div className="ws" data-testid="workspace-demo">
      <div className="ws-side" role="tablist" aria-label="Merchant workspace areas" aria-orientation="vertical">
        <p className="ws-merchant"><b>Saffron &amp; Salt</b><small>Fictional merchant</small></p>
        {tabs.map((x, i) => (
          <button key={x.id} ref={(el) => { refs.current[i] = el; }} role="tab" id={`ws-tab-${x.id}`} aria-selected={i === active} aria-controls="ws-panel" tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go(i + 1); } if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); } }}
            data-testid={`ws-tab-${x.id}`}>
            <Icon name={x.icon} size={18} /> {x.label}
          </button>
        ))}
      </div>
      <div className="ws-main" id="ws-panel" role="tabpanel" aria-labelledby={`ws-tab-${t.id}`}>
        <div className="ws-top">
          <p className="h4">{t.label}</p>
          <span className="tag-illustrative">Illustrative · fictional data</span>
        </div>
        <div className="table-scroll" role="region" tabIndex={0} aria-label={`${t.label} table`}>
          <table className="ws-table">
            <thead><tr>{t.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {t.rows.map((r) => (
                <tr key={r[0]}>{r.map((c, ci) => <td key={ci} data-pill={ci === r.length - 1 ? c.toLowerCase().replace(/\s/g, "-") : undefined}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ws-note">{t.note}</p>
      </div>
    </div>
  );
}
