import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import { notFound } from "next/navigation";
import { products, getProduct } from "@/content/products";
import { PageHero, SectionHead, Status, CtaBand, RelatedProducts } from "@/components/Sections";
import { Demo } from "@/components/demos/Demo";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/Reveal";
import Link from "next/link";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? gate({ title: p.name, description: p.intro, alternates: { canonical: `/products/${p.slug}/` } }) : {};
}

const variants = ["split", "stacked", "split", "overlay", "split", "stacked", "split", "stacked"] as const;

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const idx = products.indexOf(p);
  const darkDemo = p.demo === "kds";

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lede={p.intro} image={p.image} imageAlt={p.imageAlt} variant={variants[idx]}>
        <Link className="btn btn-primary btn-lg" href="/getting-started/" data-testid="product-get-started">Discuss your requirements</Link>
        <a className="btn btn-outline btn-lg" href="#demo" data-testid="product-see-demo">See the demonstration</a>
      </PageHero>

      <section className="section section-paper2" aria-label="The problem">
        <div className="container problem">
          <Reveal><p className="eyebrow">The problem</p><h2 className="problem-q">{p.problem.title}</h2></Reveal>
          <Reveal delay={0.1}><p>{p.problem.text}</p></Reveal>
        </div>
      </section>

      <section id="demo" className={`section ${darkDemo ? "section-ink" : ""}`} aria-labelledby="demo-h" data-testid="product-demo">
        <div className="container">
          <SectionHead light={darkDemo} align="split" eyebrow="Demonstration" title={<span id="demo-h">Try it, with fictional data.</span>} lede="This interactive interface is an illustrative composition, not a screenshot of the deployed application. Nothing here connects to a real system." />
          <Reveal><Demo id={p.demo} /></Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="flow-h">
        <div className="container">
          <SectionHead eyebrow="How it flows" title={<span id="flow-h">The workflow, step by step.</span>} />
          <ol className="flow">
            {p.workflow.map((w) => <Reveal as="li" key={w.label}><b>{w.label}</b><span>{w.text}</span></Reveal>)}
          </ol>
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="caps-h">
        <div className="container">
          <SectionHead align="split" eyebrow="Capabilities" title={<span id="caps-h">What's included, and how available it is.</span>} lede="Availability labels come from our capability register. Anything marked as confirmed in consultation is discussed with you before you commit." />
          <div className="caps" data-testid="product-capabilities">
            {p.capabilities.map((c) => (
              <Reveal key={c.title} className="cap"><b>{c.title}</b><p>{c.text}</p><Status k={c.key} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="use-h">
        <div className="container">
          <SectionHead eyebrow="Use cases" title={<span id="use-h">Where it fits.</span>} />
          <div className="usecases">
            {p.useCases.map((u) => <Reveal key={u.segment} className="usecase"><small>{u.segment}</small><p>{u.text}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section section-paper2" aria-label="Limitations and related products">
        <div className="container" style={{ display: "grid", gap: "var(--s20)" }}>
          <Reveal className="limits" >
            <div><p className="eyebrow eyebrow-brass">Availability limitations</p><h2>What we want you to know up front.</h2></div>
            <ul data-testid="product-limitations">{p.limitations.map((l) => <li key={l}>{l}</li>)}</ul>
          </Reveal>
          <div>
            <SectionHead eyebrow="Related" title="Works closely with" />
            <RelatedProducts slugs={p.related} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-h">
        <div className="container split-faq">
          <SectionHead eyebrow="Questions" title={<span id="pfaq-h">About {p.name.toLowerCase()}.</span>} />
          <FaqList items={p.faqs} testid="product-faq" />
        </div>
      </section>

      <CtaBand title={`Talk to us about ${p.name.toLowerCase()}.`} text="We'll walk through your workflow and confirm what's available for your business today." />
    </>
  );
}
