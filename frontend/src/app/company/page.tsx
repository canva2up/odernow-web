import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import Link from "next/link";
import { PageHero, SectionHead, CtaBand } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = gate({ title: "Company", description: "An overview of OderNow: what we build, how we work and where we are today.", alternates: { canonical: "/company/" } });

const links = [
  { href: "/about/", t: "About", d: "Mission, vision and hospitality philosophy." },
  { href: "/trust/", t: "Trust", d: "How we approach access, boundaries and honest availability." },
  { href: "/contact/", t: "Contact", d: "Prospect, merchant support and partnership routes." },
];

export default function Company() {
  return (
    <>
      <PageHero variant="type" eyebrow="Company" title="A hospitality technology company, at the beginning." lede="OderNow builds a connected digital commerce and operations platform for hospitality businesses. Here's what we are, and what we are not." />

      <section className="section section-paper2" aria-labelledby="is-h">
        <div className="container">
          <SectionHead eyebrow="In plain terms" title={<span id="is-h">What OderNow is.</span>} />
          <Reveal className="isnot">
            <div>
              <h3 className="h3">We are</h3>
              <ul>
                <li>A connected platform for guest ordering, operations and merchant management</li>
                <li>Focused first on hospitality businesses in India</li>
                <li>Onboarding merchants personally, with assisted setup</li>
                <li>Subscription-based, with pricing on request</li>
              </ul>
            </div>
            <div>
              <h3 className="h3">We are not (yet)</h3>
              <ul>
                <li>A complete POS replacement or hotel PMS</li>
                <li>Open for public self-service sign-up</li>
                <li>Operating outside India today</li>
                <li>A courier or delivery network</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="more-h">
        <div className="container">
          <SectionHead eyebrow="More about us" title={<span id="more-h">Continue reading.</span>} />
          <ul className="related">
            {links.map((l, i) => (
              <li key={l.href}>
                <Link href={l.href} className="related-link"><span className="related-num">0{i + 1}</span><span className="related-text"><b>{l.t}</b><span>{l.d}</span></span><Icon name="arrow" /></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
