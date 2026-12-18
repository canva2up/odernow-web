import type { Metadata } from "next";
import Link from "next/link";
import { gate } from "@/lib/seo";
import { PageHero, SectionHead, CtaBand } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { GuestPhone } from "@/components/demos/GuestPhone";
import { OpsBoard } from "@/components/demos/OpsBoard";
import { BillingDemo, InsightsDemo } from "@/components/demos/BillingInsights";
import { Workspace } from "@/components/demos/Workspace";

export const metadata: Metadata = gate({ title: "How it works", description: "A guided tour of one fictional order: the guest orders, the kitchen prepares, the table's bill runs, and the owner sees the day.", alternates: { canonical: "/how-it-works/" } });

const chapters = [
  { id: "guest", n: "1", role: "The guest", title: "A guest orders from their phone.", text: "A guest scans the table's QR code, opens the business's own storefront, chooses items with their options and adds a note, such as no onion. No app, no account. Try it in the fictional café below.", links: [{ label: "Guest ordering", href: "/products/guest-ordering/" }, { label: "QR table guide", href: "/resources/guides/first-qr-table/" }], demo: <GuestPhone />, dark: false },
  { id: "kitchen", n: "2", role: "The kitchen", title: "The same order becomes a ticket.", text: "The order arrives on the kitchen display as a ticket, with the table and note intact. A cook marks it preparing so nobody starts it twice, and the pass marks it ready for the floor.", links: [{ label: "Service operations", href: "/products/service-operations/#kitchen-display" }, { label: "Kitchen ticket guide", href: "/resources/guides/kitchen-ticket/" }], demo: <OpsBoard />, dark: true },
  { id: "bill", n: "3", role: "The table's bill", title: "The running bill follows the table.", text: "Everything the table orders collects on a running bill. When the guests are ready to leave, it becomes a print-ready final bill, which the business settles with them in its usual way.", links: [{ label: "Billing", href: "/products/billing/" }, { label: "Bills vs subscriptions", href: "/resources/guides/running-bills-vs-subscriptions/" }], demo: <BillingDemo />, dark: false },
  { id: "owner", n: "4", role: "The owner", title: "The order counts in today's view.", text: "Once served and billed, the order appears in the owner's operational report for the day and the outlet. Reports reflect the order and bill lifecycle; they aren't accounting records.", links: [{ label: "Reports and insights", href: "/products/insights/" }], demo: <InsightsDemo />, dark: false },
  { id: "workspace", n: "5", role: "Behind it all", title: "The workspace keeps it running.", text: "The owner or manager updates the menu, tables and QR codes, staff roles and outlets from the merchant workspace. Changes apply to the next order.", links: [{ label: "Merchant operations", href: "/products/merchant-operations/" }, { label: "Menu guide", href: "/resources/guides/merchant-menu/" }], demo: <Workspace />, dark: false },
];

export default function HowItWorks() {
  return (
    <>
      <PageHero variant="type" eyebrow="How it works" title="Follow one order, end to end." lede="A guided tour in five short chapters, from the guest's phone to the owner's report. Every screen here is an illustrative interface with fictional businesses and data, not a screenshot of the live product." />

      <nav className="section tour-nav-wrap" aria-label="Tour chapters">
        <div className="container">
          <ol className="tour-nav" data-testid="tour-nav">
            {chapters.map((c) => <li key={c.id}><a href={`#${c.id}`}><span>{c.n}</span>{c.role}</a></li>)}
          </ol>
        </div>
      </nav>

      {chapters.map((c, i) => (
        <section key={c.id} id={c.id} className={`section tour-chapter ${c.dark ? "section-ink" : i % 2 ? "section-paper2" : ""}`} aria-labelledby={`${c.id}-h`} data-testid={`tour-${c.id}`}>
          <div className="container">
            <SectionHead light={c.dark} align="split" eyebrow={`Chapter ${c.n} · ${c.role}`} title={<span id={`${c.id}-h`}>{c.title}</span>} lede={c.text} />
            <Reveal>{c.demo}</Reveal>
            <p className="tour-links">{c.links.map((l) => <Link key={l.href} className="link-btn" href={l.href}>{l.label} →</Link>)}</p>
          </div>
        </section>
      ))}

      <CtaBand title="Ready to see it with your own menu?" text="Choose a plan and check out online, or talk to us and we'll walk through your workflow." secondary={{ label: "See pricing", href: "/pricing/" }} />
    </>
  );
}
