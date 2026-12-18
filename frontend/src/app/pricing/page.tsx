import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import { PricingExplorer } from "@/components/commercial/PricingExplorer";
import { PlanMatrix, AddOnList, OfferCards, CompetitorNotes } from "@/components/commercial/PricingBlocks";
import { pricingFaqs } from "@/content/commercial";
import Link from "next/link";
import { PageHero, SectionHead, CtaBand } from "@/components/Sections";
import { BillingDemo } from "@/components/demos/BillingInsights";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = gate({ title: "Pricing", description: "Proposed OderNow plans: Starter and Growth paid upfront for 12, 24 or 36 months, and Enterprise by quotation. Review pricing, before applicable tax.", alternates: { canonical: "/pricing/" } });

const factors = [
  { t: "Your outlets", d: "How many locations or brand units you run. One is included in every plan." },
  { t: "Ordering modes", d: "Dine-in QR, pickup, staff ordering, configured delivery or room service." },
  { t: "Operations", d: "Kitchen display, tables, running bills and printing needs." },
  { t: "Onboarding", d: "Configuration, staff preparation and any optional services." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero variant="type" eyebrow="Pricing" title="Transparent plans, paid upfront for the term you choose." lede="Starter and Growth with clear term totals, Enterprise by quotation. These are proposed prices shown for review. Nothing can be bought yet.">
        <a className="btn btn-primary btn-lg" href="#plans" data-testid="pricing-see-plans">See plans</a>
        <Link className="btn btn-outline btn-lg" href="/contact/" data-testid="pricing-talk-sales">Talk to sales</Link>
      </PageHero>

      <section id="plans" className="section section-paper2" aria-labelledby="fam-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Plans" title={<span id="fam-h">Three starting points.</span>} lede="Choose a term to see the exact upfront total. The monthly figure is only an equivalent; you pay for the whole term upfront." />
          <p className="notice review-banner" data-testid="pricing-review-banner">Review data: proposed prices from 18 December 2026, before applicable tax. No price, offer or entitlement is active.</p>
          <PricingExplorer />
        </div>
      </section>

      <section id="compare" className="section" aria-labelledby="mx-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Compare plans" title={<span id="mx-h">What each plan includes.</span>} lede="Core ordering and operations are on every plan. Rows marked as pending are confirmed with you before you buy." />
          <PlanMatrix />
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="fac-h">
        <div className="container">
          <SectionHead eyebrow="Enterprise and custom quotes" title={<span id="fac-h">Four things we'll ask about.</span>} />
          <div className="factors">{factors.map((f) => <Reveal key={f.t} className="factor"><b>{f.t}</b><p>{f.d}</p></Reveal>)}</div>
        </div>
      </section>

      <section className="section" aria-labelledby="add-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Optional services" title={<span id="add-h">Add only what you need.</span>} lede="One-time services and extra outlets are always optional, never preselected, and priced in your quote, separate from software." />
          <AddOnList />
        </div>
      </section>

      <section id="offers" className="section section-paper2" aria-labelledby="off-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Offers" title={<span id="off-h">Launch offers, clearly bounded.</span>} lede="One saving per order. Proposed offers aren't active, and we show no countdowns or invented scarcity." />
          <OfferCards />
        </div>
      </section>

      <section className="section" aria-labelledby="two-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Two kinds of billing" title={<span id="two-h">Your plan, and your guests' bills, kept apart.</span>} lede="Your OderNow subscription is separate from the bills your guests pay you." />
          <Reveal><BillingDemo /></Reveal>
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="cmp3-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Alternatives" title={<span id="cmp3-h">How others describe their pricing.</span>} lede="A factual, sourced snapshot to help you compare like with like. Per-user and per-outlet prices aren't directly comparable." />
          <CompetitorNotes />
        </div>
      </section>

      <section className="section" aria-labelledby="pf-h">
        <div className="container split-faq">
          <SectionHead eyebrow="Pricing questions" title={<span id="pf-h">Straight answers.</span>} />
          <FaqList items={pricingFaqs} testid="pricing-faq" />
        </div>
      </section>

      <CtaBand title="Ready when you are." primary="Get Started" text="Pick a plan to preview checkout, or talk to our team for an assisted quote." secondary={{ label: "Talk to sales", href: "/contact/" }} />
    </>
  );
}
