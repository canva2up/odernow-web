import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead, CtaBand } from "@/components/Sections";
import { PlanFamilies } from "@/components/Blocks";
import { BillingDemo } from "@/components/demos/BillingInsights";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Pricing", description: "OderNow is subscription-based. Pricing on request, shaped around your outlets and requirements.", alternates: { canonical: "/pricing/" } };

const factors = [
  { t: "Your outlets", d: "How many locations you run, and how they differ." },
  { t: "Ordering modes", d: "Dine-in QR, pickup, staff ordering, configured delivery or room service." },
  { t: "Operations", d: "Kitchen display, tables, running bills and printing needs." },
  { t: "Onboarding", d: "Configuration, staff preparation and readiness support." },
];
const rows = [
  ["Guest ordering and storefront", "Discussed in consultation", "Discussed in consultation", "Discussed in consultation"],
  ["Kitchen display and live orders", "Discussed in consultation", "Discussed in consultation", "Discussed in consultation"],
  ["Staff roles", "Discussed in consultation", "Discussed in consultation", "Discussed in consultation"],
  ["Additional outlets", "—", "Discussed in consultation", "Discussed in consultation"],
  ["Subscription duration", "Confirmed in your agreement", "Confirmed in your agreement", "Confirmed in your agreement"],
];
const pfaq = [
  { topic: "p", q: "Why don't you publish prices?", a: "Our official price book has not yet been approved for publication. Rather than show numbers that may change, we share pricing directly once we understand your business." },
  { topic: "p", q: "Is it billed monthly or annually?", a: "Subscription durations are confirmed in your agreement. We won't imply monthly billing where a longer contract applies." },
  { topic: "p", q: "Can I pay online and start now?", a: "No. Checkout and self-service sign-up are not open. Onboarding is assisted." },
  { topic: "p", q: "Do plan names mean fixed features?", a: "Starter, Growth and Enterprise are plan families. What's included for your business is confirmed in consultation, not on this page." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero variant="type" eyebrow="Pricing" title="Pricing on request, shaped around your business." lede="OderNow is a subscription. We don't publish prices until our official price book is approved, so the first step is a conversation about your outlets and needs.">
        <Link className="btn btn-primary btn-lg" href="/getting-started/" data-testid="pricing-get-started">Request pricing</Link>
        <Link className="btn btn-outline btn-lg" href="/products/">Explore Products</Link>
      </PageHero>

      <section className="section section-paper2" aria-labelledby="fam-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Plan families" title={<span id="fam-h">Three starting points.</span>} lede="Plan families describe who a plan is generally for. Entitlements are confirmed for your business, not assumed from a name." />
          <PlanFamilies />
        </div>
      </section>

      <section className="section" aria-labelledby="fac-h">
        <div className="container">
          <SectionHead eyebrow="What shapes your plan" title={<span id="fac-h">Four things we'll ask about.</span>} />
          <div className="factors">{factors.map((f) => <Reveal key={f.t} className="factor"><b>{f.t}</b><p>{f.d}</p></Reveal>)}</div>
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="cmp2-h">
        <div className="container">
          <SectionHead eyebrow="Comparison" title={<span id="cmp2-h">Compared honestly.</span>} lede="This table is ready for approved commercial data. Until then, it shows exactly what we can say." />
          <Reveal className="compare-wrap">
            <div className="table-scroll" role="region" tabIndex={0} aria-label="Plan comparison">
              <table className="compare" data-testid="pricing-compare">
                <caption>All prices: on request. No discounts, offers or tax figures are published.</caption>
                <thead><tr><th scope="col">Capability</th><th scope="col">Starter</th><th scope="col">Growth</th><th scope="col">Enterprise</th></tr></thead>
                <tbody>{rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="two-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Two kinds of billing" title={<span id="two-h">Your plan, and your guests' bills, kept apart.</span>} lede="Your OderNow subscription is separate from the bills your guests pay you." />
          <Reveal><BillingDemo /></Reveal>
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="pf-h">
        <div className="container split-faq">
          <SectionHead eyebrow="Pricing questions" title={<span id="pf-h">Straight answers.</span>} />
          <FaqList items={pfaq} testid="pricing-faq" />
        </div>
      </section>

      <CtaBand title="Get pricing for your business." primary="Request pricing" />
    </>
  );
}
