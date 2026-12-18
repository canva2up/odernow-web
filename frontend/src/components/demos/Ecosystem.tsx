"use client";
import { useState } from "react";
import Link from "next/link";
import { Icon } from "../Icon";
import type { IconName } from "@/content/site";

type Role = "guests" | "teams" | "business";

const columns: { id: Role; title: string; lede: string; nodes: { label: string; icon: IconName; href: string }[] }[] = [
  { id: "guests", title: "Guests", lede: "Order, follow and enjoy.", nodes: [
    { label: "Branded storefront", icon: "storefront", href: "/products/digital-storefronts/" },
    { label: "QR table ordering", icon: "qr", href: "/products/guest-ordering/" },
    { label: "Pickup and delivery", icon: "bag", href: "/products/guest-ordering/" },
    { label: "Order tracking", icon: "track", href: "/products/guest-ordering/" },
  ] },
  { id: "teams", title: "Restaurant teams", lede: "Receive, prepare and serve.", nodes: [
    { label: "Live orders", icon: "ops", href: "/products/service-operations/" },
    { label: "Kitchen display", icon: "kds", href: "/products/service-operations/" },
    { label: "Tables and rooms", icon: "table", href: "/products/service-operations/" },
    { label: "Bills and printing", icon: "print", href: "/products/printing-hardware/" },
  ] },
  { id: "business", title: "Business operators", lede: "Configure, manage and understand.", nodes: [
    { label: "Merchant workspace", icon: "workspace", href: "/products/merchant-operations/" },
    { label: "Customer relationships", icon: "people", href: "/products/merchant-operations/" },
    { label: "Reports", icon: "chart", href: "/products/insights/" },
    { label: "Multi-outlet", icon: "outlets", href: "/products/multi-outlet/" },
  ] },
];

const flows: Record<Role, string> = {
  guests: "A guest's order carries its table, items and notes into the platform, so nobody has to re-enter it.",
  teams: "Staff, kitchen and cashier work from the same order as it moves from new to served to billed.",
  business: "Owners configure menus, staff and outlets once, and see the results of service in one workspace.",
};

export function Ecosystem() {
  const [role, setRole] = useState<Role>("guests");
  return (
    <div className="eco" data-role={role} data-testid="ecosystem-diagram">
      <div className="eco-tabs" role="group" aria-label="Focus the diagram on">
        {columns.map((c) => (
          <button key={c.id} className="eco-tab" aria-pressed={role === c.id} onClick={() => setRole(c.id)} data-testid={`eco-role-${c.id}`}>
            {c.title}
          </button>
        ))}
      </div>
      <div className="eco-grid">
        {columns.map((c, ci) => (
          <div key={c.id} className="eco-col" data-active={role === c.id}>
            <p className="eco-col-title"><span>0{ci + 1}</span>{c.title}</p>
            <p className="eco-col-lede">{c.lede}</p>
            <ul>
              {c.nodes.map((n) => (
                <li key={n.label}>
                  <Link href={n.href} className="eco-node"><Icon name={n.icon} size={18} />{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="eco-core" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="eco-lines">
            <path d="M0 50 H100" />
          </svg>
          <span className="eco-core-chip">One connected order</span>
        </div>
      </div>
      <p className="eco-flow" aria-live="polite" data-testid="eco-flow-text"><Icon name="spark" size={18} /> {flows[role]}</p>
    </div>
  );
}
