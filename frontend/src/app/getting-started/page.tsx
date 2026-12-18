import type { Metadata } from "next";
import { PageHero, SectionHead } from "@/components/Sections";
import { OnboardingSteps } from "@/components/Blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Get Started", description: "Start with a conversation. OderNow onboarding is assisted: we help you configure, prepare and confirm readiness.", alternates: { canonical: "/getting-started/" } };

export default function GettingStarted() {
  return (
    <>
      <PageHero variant="split" image="/assets/images/owner.webp" imageAlt="A restaurant owner planning at a quiet table before service" eyebrow="Get Started" title="Start with a conversation, not a sign-up form." lede="Public sign-up is closed while we onboard businesses personally. Tell us about yours, and we'll guide you from requirements to your first guest.">
        <a className="btn btn-primary btn-lg" href="#enquiry" data-testid="gs-to-form">Discuss your requirements</a>
      </PageHero>

      <section className="section section-wine" aria-labelledby="gs-steps">
        <div className="container">
          <SectionHead light align="split" eyebrow="Assisted onboarding" title={<span id="gs-steps">Five steps to service.</span>} lede="No instant activation. You begin serving guests only after readiness is confirmed." />
          <OnboardingSteps />
        </div>
      </section>

      <section id="enquiry" className="section" aria-labelledby="enq-h">
        <div className="container contact-grid">
          <div>
            <SectionHead eyebrow="Demo enquiry" title={<span id="enq-h">Tell us about your business.</span>} lede="This is a design demonstration of the future enquiry form. It validates your input but sends nothing." />
            <Reveal className="notice">The approved enquiry destination, consent wording and delivery confirmation will be connected during integration.</Reveal>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
