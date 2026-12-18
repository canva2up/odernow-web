import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import Link from "next/link";
import { PageHero, SectionHead, CtaBand } from "@/components/Sections";
import { PrinterGuide } from "@/components/Guides";
import { guides } from "@/content/guides";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/Reveal";
import { faqs } from "@/content/faq";
import { products } from "@/content/products";

export const metadata: Metadata = gate({ title: "Resources", description: "Practical guides for QR tables, menus, kitchen tickets, pickup, billing and new outlets, plus product education and printer guidance.", alternates: { canonical: "/resources/" } });

export default function Resources() {
  return (
    <>
      <PageHero variant="stacked" image="/assets/images/cafe.webp" imageAlt="A café counter in morning light" eyebrow="Resources" title="Practical guidance for hospitality teams." lede="How to prepare, how the products work, and what to know about printers. Updated only with verified information." />

      <section id="guides" className="section section-paper2" aria-labelledby="g-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Guides" title={<span id="g-h">Practical guides for your team.</span>} lede="Short, plain guidance for the jobs you'll do in your first weeks. Exact screens and options are confirmed with you during onboarding." />
          <ul className="guide-cards" data-testid="guide-list">
            {guides.map((g, i) => (
              <Reveal as="li" key={g.slug} delay={i * 0.05}><Link href={`/resources/guides/${g.slug}/`} className="guide-card" data-testid={`guide-${g.slug}`}><small>{g.topic} · {g.minutes} min read</small><b>{g.title}</b><span>{g.summary}</span></Link></Reveal>
            ))}
          </ul>
          <p className="fine" style={{ marginTop: "var(--s8)" }}>New to OderNow? <Link className="link-btn" href="/how-it-works/">Follow one order through the platform</Link>.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="edu-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Product education" title={<span id="edu-h">Learn each part of the platform.</span>} lede="Every product page includes a demonstration, a workflow, availability labels and limitations." />
          <ul className="related">
            {products.map((p, i) => (
              <li key={p.slug}><Link href={`/products/${p.slug}/`} className="related-link"><span className="related-num">0{i + 1}</span><span className="related-text"><small>{p.eyebrow}</small><b>{p.name}</b><span>{p.problem.title}</span></span><span aria-hidden="true">→</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="pg-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Printer compatibility guidance" title={<span id="pg-h">Know your printing pathway.</span>} lede="Compatibility depends on printer model, operating system and connection. This is guidance, not a guarantee." />
          <PrinterGuide />
        </div>
      </section>

      <section className="section" aria-labelledby="rf-h">
        <div className="container split-faq">
          <SectionHead eyebrow="FAQ" title={<span id="rf-h">Common questions.</span>} lede="See the full list on the FAQ page." />
          <FaqList items={faqs.slice(0, 5)} testid="resources-faq" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
