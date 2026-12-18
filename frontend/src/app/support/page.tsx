import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import Link from "next/link";
import { PageHero, SectionHead, CtaBand } from "@/components/Sections";
import { PrinterGuide } from "@/components/Guides";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = gate({ title: "Support", description: "How OderNow merchant support works, plus access recovery and printer guidance.", alternates: { canonical: "/support/" } });

const sfaq = [
  { topic: "s", q: "A staff member can't sign in. What should I do?", a: "The business owner or manager can review the staff member's role and outlet access in the merchant workspace. If the owner can't sign in, contact OderNow merchant support through your onboarding channel." },
  { topic: "s", q: "My printer isn't printing. Where do I start?", a: "Check the paper format (58, 72, 80 mm or A4), the printer's connection and the device's print settings. Then contact support with the printer model and connection type." },
  { topic: "s", q: "Will OderNow ever ask for my password?", a: "No. Never share your password in an email, chat or form, including on this website." },
  { topic: "s", q: "What are your support hours?", a: "Support channels and hours are agreed during onboarding. We don't publish a response-time promise here." },
];

export default function Support() {
  return (
    <>
      <PageHero variant="type" eyebrow="Support" title="Help for merchants already serving with OderNow." lede="Support is assisted and personal. Here's how to get the right help quickly." >
        <Link className="btn btn-primary btn-lg" href="/contact/">Contact merchant support</Link>
      </PageHero>
      <section className="section section-paper2" aria-labelledby="sp-h">
        <div className="container">
          <SectionHead eyebrow="Before you contact us" title={<span id="sp-h">Three things that help.</span>} />
          <div className="guides">
            <Reveal className="guide"><h3>Your business and outlet</h3><p className="muted">Tell us the business name and which outlet is affected.</p></Reveal>
            <Reveal className="guide" delay={0.08}><h3>What you were doing</h3><p className="muted">Which screen, which order or table, and what you expected to happen.</p></Reveal>
            <Reveal className="guide" delay={0.16}><h3>Your device or printer</h3><p className="muted">Device type, browser, and for printing the model and connection.</p></Reveal>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="spg-h">
        <div className="container">
          <SectionHead eyebrow="Printing" title={<span id="spg-h">Printer guidance.</span>} />
          <PrinterGuide />
        </div>
      </section>
      <section className="section section-paper2" aria-labelledby="sfaq-h">
        <div className="container split-faq">
          <SectionHead eyebrow="Support FAQ" title={<span id="sfaq-h">Quick answers.</span>} />
          <FaqList items={sfaq} testid="support-faq" />
        </div>
      </section>
      <CtaBand title="Need help with your account?" primary="Get Started" text="New to OderNow? Start with a conversation. Existing merchants can use the contact page's support route." secondary={{ label: "Contact", href: "/contact/" }} />
    </>
  );
}
