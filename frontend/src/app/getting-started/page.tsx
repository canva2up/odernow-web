import type { Metadata } from "next";
import Link from "next/link";
import { gate } from "@/lib/seo";
import { PageHero, SectionHead } from "@/components/Sections";
import { OnboardingSteps } from "@/components/Blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = gate({ title: "Get Started", description: "Choose a plan and check out online, or talk to our team for an assisted quote. Setup and readiness are confirmed before you serve.", alternates: { canonical: "/getting-started/" } });

export default function GettingStarted() {
  return (
    <>
      <PageHero variant="split" image="/assets/images/owner.webp" imageAlt="A restaurant owner planning at a quiet table before service" eyebrow="Get Started" title="Two ways to begin: online, or with our team." lede="Choose a plan and check out yourself, or talk to sales for an assisted quote. Either way, we help you set up and confirm readiness before your first guest.">
        <Link className="btn btn-primary btn-lg" href="/pricing/#plans" data-testid="gs-buy-online">Choose a plan</Link>
        <a className="btn btn-outline btn-lg" href="#enquiry" data-testid="gs-to-form">Talk to sales</a>
      </PageHero>

      <section className="section section-paper2" aria-labelledby="paths-h">
        <div className="container">
          <h2 id="paths-h" className="sr-only">Choose how to buy</h2>
          <div className="isnot" data-testid="gs-paths">
            <div>
              <p className="eyebrow">Self-service</p>
              <h3 className="h3">Buy online</h3>
              <ul><li>Pick Starter or Growth and a 12, 24 or 36-month term</li><li>Create your account and add business details</li><li>Apply one eligible offer and review your quote</li><li>Pay online or by verified bank transfer</li></ul>
              <Link className="btn btn-primary" href="/checkout/" style={{ marginTop: "var(--s6)" }} data-testid="gs-checkout">Preview checkout</Link>
            </div>
            <div>
              <p className="eyebrow eyebrow-brass">Sales-assisted</p>
              <h3 className="h3">Buy with our team</h3>
              <ul><li>We prepare a quote from the same price list</li><li>You receive a secure link meant only for you</li><li>You sign in and pay yourself; we never ask for passwords or card details</li><li>Enterprise and multi-outlet plans are quoted this way</li></ul>
              <Link className="btn btn-brass" href="/quote/" style={{ marginTop: "var(--s6)" }} data-testid="gs-quote">See a sample quote</Link>
            </div>
          </div>
          <p className="fine">Both paths are simulated previews. Nothing creates an account or takes a payment yet.</p>
        </div>
      </section>

      <section className="section section-wine" aria-labelledby="gs-steps">
        <div className="container">
          <SectionHead light align="split" eyebrow="From purchase to service" title={<span id="gs-steps">Five steps to service.</span>} lede="Your subscription activates only after payment is verified, and you serve guests once readiness is confirmed." />
          <OnboardingSteps />
        </div>
      </section>

      <section className="section" aria-labelledby="ready-h">
        <div className="container split-faq">
          <SectionHead eyebrow="Readiness checklist" title={<span id="ready-h">Have these ready before setup.</span>} lede="None of this is needed to choose a plan. It makes configuration quicker once your subscription is active." />
          <ul className="ready-list" data-testid="readiness-checklist">
            {[
              { t: "Your menu", d: "Categories, prices, sizes and add-ons, and photos of key dishes.", href: "/resources/guides/merchant-menu/" },
              { t: "Tables and ordering modes", d: "Table names your team uses, and whether you offer pickup, delivery or room service.", href: "/resources/guides/first-qr-table/" },
              { t: "People and roles", d: "Who is an owner, a manager or staff, and at which outlet.", href: "/products/merchant-operations/" },
              { t: "Devices and printers", d: "A browser-capable screen for the kitchen, and each printer's model and connection.", href: "/products/printing-hardware/" },
              { t: "Business details", d: "Your registered business name and billing contact. Tax details only where the approved checkout asks for them.", href: "/faq/#how-will-i-pay-for-my-subscription" },
            ].map((x) => (
              <li key={x.t}><Link href={x.href} className="ready-item"><b>{x.t}</b><span>{x.d}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>


      <section id="enquiry" className="section" aria-labelledby="enq-h">
        <div className="container contact-grid">
          <div>
            <SectionHead eyebrow="Talk to sales" title={<span id="enq-h">Tell us about your business.</span>} lede="This is a design demonstration of the future enquiry form. It validates your input but sends nothing." />
            <Reveal className="notice">The approved enquiry destination, consent wording and delivery confirmation will be connected during integration.</Reveal>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
