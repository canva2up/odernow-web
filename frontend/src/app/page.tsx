import Link from "next/link";
import type { Metadata } from "next";
import { gate } from "@/lib/seo";

export const metadata: Metadata = gate({ alternates: { canonical: "/" } });
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/Marquee";
import { Ecosystem } from "@/components/demos/Ecosystem";
import { GuestPhone } from "@/components/demos/GuestPhone";
import { OpsBoard } from "@/components/demos/OpsBoard";
import { Workspace } from "@/components/demos/Workspace";
import { BrandSwitcher } from "@/components/demos/BrandSwitcher";
import { OutletSwitcher } from "@/components/demos/OutletSwitcher";
import { PrintingEcosystem } from "@/components/demos/PrintingEcosystem";
import { InsightsDemo } from "@/components/demos/BillingInsights";
import { SolutionsShowcase } from "@/components/home/SolutionsShowcase";
import { OrderJourney } from "@/components/home/OrderJourney";
import { SectionHead, CtaBand } from "@/components/Sections";
import { OnboardingSteps, TrustList, PlanFamilies } from "@/components/Blocks";
import { FaqList } from "@/components/FaqList";
import { MaskReveal, Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { faqs } from "@/content/faq";
import { srcSet } from "@/lib/img";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />

      <section className="section" aria-labelledby="eco-h" data-testid="section-ecosystem">
        <div className="container">
          <SectionHead align="split" eyebrow="01 · A connected ecosystem" title={<span id="eco-h">One order. Every person who touches it.</span>} lede="Guests, restaurant teams and business operators usually work in separate tools. OderNow connects them around the same order, so information moves instead of being re-typed." />
          <Ecosystem />
          <OrderJourney />
          <p className="tour-cta"><Link className="link-btn" href="/how-it-works/" data-testid="home-tour-link">Take the guided tour of this order →</Link></p>
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="guest-h" data-testid="section-guest">
        <div className="container guest-grid">
          <div className="guest-copy">
            <SectionHead eyebrow="02 · Guest experience" title={<span id="guest-h">Your menu, in their hand, in your colours.</span>} />
            <Reveal>
              <p className="lede">Merchant-branded storefronts and menus, QR ordering at the table, pickup and configured delivery, with a cart that respects variants and notes and a status the guest can follow.</p>
              <ul className="tick-list">
                <li>No app to download; it opens in the browser</li>
                <li>Categories, variants and modifiers the kitchen understands</li>
                <li>Order tracking from received to ready</li>
              </ul>
              <Link className="link-arrow" href="/products/guest-ordering/" data-testid="home-guest-link">Explore guest ordering <Icon name="arrow" size={16} /></Link>
            </Reveal>
          </div>
          <div className="guest-stage">
            <MaskReveal className="guest-photo"><img src="/assets/images/cafe.webp" srcSet={srcSet("/assets/images/cafe.webp")} sizes="(min-width: 900px) 40vw, 100vw" alt="A barista handing a takeaway coffee to a guest at a bakery counter" width={1264} height={848} loading="lazy" /></MaskReveal>
            <Reveal className="guest-phone" delay={0.15}><GuestPhone /></Reveal>
          </div>
        </div>
      </section>

      <section className="section section-ink" aria-labelledby="ops-h" data-testid="section-operations">
        <div className="container">
          <div className="ops-intro">
            <SectionHead light eyebrow="03 · Hospitality operations" title={<span id="ops-h">Floor, kitchen and cashier, finally on the same page.</span>} lede="Staff ordering, kitchen workflows, live orders, tables and running bills share one flow. Try it: move a ticket and watch who acts next." />
            <MaskReveal className="ops-photo"><img src="/assets/images/kitchen.webp" srcSet={srcSet("/assets/images/kitchen.webp")} sizes="(min-width: 900px) 40vw, 100vw" alt="A chef plating at the pass in a busy professional kitchen" width={1264} height={848} loading="lazy" /></MaskReveal>
          </div>
          <Reveal><OpsBoard /></Reveal>
          <p className="fine on-dark">OderNow is not presented as a complete POS replacement. Automatic kitchen printing is a planned capability.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="ws-h" data-testid="section-workspace">
        <div className="container">
          <SectionHead align="split" eyebrow="04 · Merchant business management" title={<span id="ws-h">The business behind the service, in one workspace.</span>} lede="Menus, live orders, staff roles, outlets, customer records and reports. Explore the areas an owner uses every day." />
          <Reveal><Workspace /></Reveal>
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="sol-h" data-testid="section-solutions">
        <div className="container">
          <SectionHead eyebrow="05 · Solutions" title={<span id="sol-h">Every kind of hospitality has its own rhythm.</span>} lede="A café's morning is not a hotel's room-service night. Each business type gets its own operational story." />
          <SolutionsShowcase />
        </div>
      </section>

      <section className="section" aria-labelledby="brand-h" data-testid="section-brand">
        <div className="container">
          <SectionHead align="split" eyebrow="06 · Your business. Your brand." title={<span id="brand-h">Distinct storefronts. One connected foundation.</span>} lede="Guests meet your identity, not a marketplace listing, and build a direct relationship with you. The examples below are fictional brands created for illustration." />
          <Reveal><BrandSwitcher /></Reveal>
        </div>
      </section>

      <section className="section section-wine" aria-labelledby="steps-h" data-testid="section-onboarding">
        <div className="container">
          <SectionHead light align="split" eyebrow="07 · From setup to service" title={<span id="steps-h">From choosing a plan to your first guest.</span>} lede="Buy online or with our team. Either way, setup and readiness are confirmed before you serve." />
          <OnboardingSteps />
        </div>
      </section>

      <section className="section" aria-labelledby="ins-h" data-testid="section-growth">
        <div className="container split-2">
          <div>
            <SectionHead eyebrow="08 · Business visibility" title={<span id="ins-h">See the day you just served.</span>} />
            <Reveal>
              <p className="lede">Operational reports, customer relationships and outlet-level visibility come from the same system that ran the service, so the picture is clearer at the end of the day.</p>
              <p className="muted">We don't promise more sales or profit. We help you understand what happened, so you can decide what to change.</p>
              <Link className="link-arrow" href="/products/insights/">Explore reports and insights <Icon name="arrow" size={16} /></Link>
            </Reveal>
          </div>
          <Reveal delay={0.1}><InsightsDemo /></Reveal>
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="out-h" data-testid="section-multi-outlet">
        <div className="container">
          <SectionHead align="split" eyebrow="09 · Multi-outlet" title={<span id="out-h">Switch outlets. Keep the whole business in view.</span>} lede="Outlet-specific menus and modes, staff scoped to their locations, and an owner view across all of them." />
          <Reveal><OutletSwitcher /></Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="print-h" data-testid="section-printing">
        <div className="container">
          <SectionHead align="split" eyebrow="10 · Printing and integrations" title={<span id="print-h">Honest about the last metre: the printer.</span>} lede="Receipts, kitchen tickets and bills in 58, 72 and 80 mm and A4/PDF. How they reach a printer depends on your hardware, and we say what has been verified." />
          <Reveal><PrintingEcosystem /></Reveal>
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="trust-h" data-testid="section-trust">
        <div className="container split-trust">
          <SectionHead eyebrow="11 · Trust and responsible technology" title={<span id="trust-h">Principles before promises.</span>} lede="We'd rather tell you what is true than what sounds impressive. Specific security details are shared during consultation." />
          <TrustList />
        </div>
      </section>

      <section className="section" aria-labelledby="plans-h" data-testid="section-plans">
        <div className="container">
          <SectionHead align="split" eyebrow="12 · Plans" title={<span id="plans-h">A subscription shaped around your business.</span>} lede="Transparent subscription plans paid upfront for the service term. Proposed prices shown for review, before applicable tax." />
          <PlanFamilies />
          <Reveal className="plans-actions">
            <Link className="btn btn-primary btn-lg" href="/pricing/" data-testid="home-pricing-link">See plans and pricing</Link>
            <Link className="btn btn-outline btn-lg" href="/contact/">Talk to sales</Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="faq-h" data-testid="section-faq">
        <div className="container split-faq">
          <SectionHead eyebrow="13 · Questions" title={<span id="faq-h">What merchants ask us first.</span>} lede="Precise answers, without guarantees we can't make." />
          <FaqList items={faqs.slice(0, 9)} testid="home-faq" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
