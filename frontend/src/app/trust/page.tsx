import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import { PageHero, SectionHead, CtaBand } from "@/components/Sections";
import { TrustList } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = gate({ title: "Trust", description: "How OderNow approaches access, merchant boundaries, reliable workflows and transparent availability.", alternates: { canonical: "/trust/" } });

export default function Trust() {
  return (
    <>
      <PageHero variant="split" image="/assets/images/owner.webp" imageAlt="A business owner reviewing information at a quiet table" eyebrow="Trust" title="Responsible technology, described honestly." lede="Our principles for access, boundaries, reliability and transparency. Specific security details are shared with merchants during consultation." />
      <section className="section section-paper2" aria-labelledby="tp-h">
        <div className="container split-trust">
          <SectionHead eyebrow="Principles" title={<span id="tp-h">Six commitments in how we build.</span>} />
          <TrustList />
        </div>
      </section>
      <section className="section" aria-labelledby="nc-h">
        <div className="container">
          <SectionHead eyebrow="What we don't claim" title={<span id="nc-h">No borrowed credibility.</span>} />
          <Reveal className="isnot">
            <div>
              <h3 className="h3">You won't find here</h3>
              <ul>
                <li>Security certifications we haven't verified</li>
                <li>Uptime percentages or service-level promises</li>
                <li>Regulatory compliance claims</li>
                <li>Global infrastructure coverage</li>
              </ul>
            </div>
            <div>
              <h3 className="h3">What you can ask us</h3>
              <ul>
                <li>How access and roles are scoped</li>
                <li>How merchant and outlet data are separated</li>
                <li>What is available for your business today</li>
                <li>How support works for your team</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
