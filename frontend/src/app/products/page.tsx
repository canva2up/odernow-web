import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import Link from "next/link";
import { products } from "@/content/products";
import { PageHero, SectionHead, CtaBand } from "@/components/Sections";
import { Ecosystem } from "@/components/demos/Ecosystem";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = gate({ title: "Products", description: "The connected OderNow platform: guest ordering, service operations, merchant operations, billing, storefronts, multi-outlet, printing and insights.", alternates: { canonical: "/products/" } });

const tones = ["p-card-wine", "", "", "p-card-dark", "", "", "", "p-card-dark"];

export default function ProductsPage() {
  return (
    <>
      <PageHero variant="type" eyebrow="Products" title="One platform, from the guest's phone to the owner's desk." lede="Eight connected capability areas that share the same orders, menus, outlets and people. Start anywhere; everything connects." >
        <Link className="btn btn-primary btn-lg" href="/getting-started/">Get Started</Link>
        <a className="btn btn-outline btn-lg" href="#all">See all products</a>
      </PageHero>

      <section className="section section-paper2" aria-labelledby="eco2-h">
        <div className="container">
          <SectionHead align="split" eyebrow="The ecosystem" title={<span id="eco2-h">Who uses what, and how it connects.</span>} lede="Select a group to focus the diagram. Every item links to its product page." />
          <Ecosystem />
        </div>
      </section>

      <section id="all" className="section" aria-labelledby="all-h">
        <div className="container">
          <SectionHead eyebrow="All products" title={<span id="all-h">Explore each capability area.</span>} />
          <div className="p-index" data-testid="products-index">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.06} className={`p-card ${tones[i]}`}>
                <Link href={`/products/${p.slug}/`} style={{ display: "contents" }} data-testid={`product-card-${p.slug}`}>
                  <span className="p-num" aria-hidden="true" data-n={`0${i + 1}`} />
                  {i === 0 && <img className="p-card-img" src="/assets/images/hero-guest-640.webp" alt="" width={848} height={1264} loading="lazy" />}
                  <span><small>{p.eyebrow}</small><b>{p.name}</b></span>
                  <span><p>{p.intro}</p><span className="link-arrow" style={{ color: "inherit" }}>Explore <Icon name="arrow" size={16} /></span></span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="legend">
            <b>Availability labels:</b>
            <span><span className="status" data-tone="muted">Confirmed in consultation</span></span>
            <span><span className="status" data-tone="warn">Where configured</span></span>
            <span><span className="status" data-tone="plan">Planned direction</span></span>
            <span><span className="status">Illustrative</span></span>
          </div>
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="future-h">
        <div className="container split-2">
          <SectionHead eyebrow="Looking ahead" title={<span id="future-h">The ecosystem will grow. We'll say so when it does.</span>} />
          <Reveal className="prose">
            <p>Our long-term direction includes richer website building, merchant engagement, deeper analytics, more hotel services, integrations and automation.</p>
            <p>These are directions, not products. They have no names, prices or dates yet, and we won't present them as available until they are.</p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
