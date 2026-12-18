import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import Link from "next/link";
import { PageHero, SectionHead, CtaBand } from "@/components/Sections";
import { Reveal, MaskReveal } from "@/components/Reveal";
import { srcSet } from "@/lib/img";

export const metadata: Metadata = gate({ title: "About", description: "OderNow's mission, vision and hospitality philosophy.", alternates: { canonical: "/about/" } });

export default function About() {
  return (
    <>
      <PageHero variant="overlay" image="/assets/images/service.webp" imageAlt="A waiter serving plated dishes at a warm, candlelit table" eyebrow="About OderNow" title="Hospitality is human. Technology should make serving people easier." lede="We're building a connected platform for the people who feed, host and look after guests, starting in India." />

      <section className="section" aria-labelledby="mv-h">
        <div className="container">
          <SectionHead eyebrow="Why we exist" title={<span id="mv-h">Mission and vision.</span>} />
          <div className="pillars">
            <Reveal className="pillar"><small>Mission</small><h3>Connect guest experiences and business operations in one cohesive platform.</h3><p>So hospitality teams spend less time re-entering orders and chasing information, and more time with guests.</p></Reveal>
            <Reveal className="pillar" delay={0.1}><small>Vision</small><h3>Become a globally respected hospitality technology company.</h3><p>That is an ambition, not a claim. Today we start with businesses in India and grow carefully from there.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="ph-h">
        <div className="container split-2">
          <MaskReveal className="ph-media"><img src="/assets/images/kitchen.webp" srcSet={srcSet("/assets/images/kitchen.webp")} sizes="(min-width: 900px) 45vw, 100vw" alt="A chef plating a dish at the kitchen pass" width={1264} height={848} loading="lazy" /></MaskReveal>
          <div>
            <SectionHead eyebrow="Philosophy" title={<span id="ph-h">An ecosystem, not a QR menu.</span>} />
            <Reveal className="prose">
              <p>Ordering, kitchen coordination, billing, staff and reporting are one story in a real restaurant. We think software should treat them that way.</p>
              <p>We'd rather be precise than impressive. When something is illustrative, planned or available only where configured, we say so.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="focus-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Who we focus on" title={<span id="focus-h">Every kind of hospitality.</span>} lede="Restaurants, cafés, bakeries, quick-service counters, cloud kitchens, food courts, hotels and resorts, and the groups that run several of them." />
          <Reveal><Link className="btn btn-outline btn-lg" href="/solutions/">See solutions by business type</Link></Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
